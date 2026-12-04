const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");

const {
  handleProjectPageRequest,
  listProjectPages,
  projectImages,
  projectSlug,
  renderProjectPage,
  verifiedCredits
} = require("../lib/project-pages");
const { generateSitemap, publishableFieldNotesIssues } = require("../lib/seo");
const { sanitizePublicSiteData } = require("../lib/admin-store");

const siteData = JSON.parse(fs.readFileSync("data/site.json", "utf8"));
const newsletterIndex = JSON.parse(fs.readFileSync("newsletter/data/issues/index.json", "utf8"));

const response = () => ({
  body: undefined,
  headers: {},
  statusCode: 0,
  setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
  end(value) { this.body = value; }
});

test("every already-public album has one unique, server-rendered project URL", () => {
  const projects = listProjectPages(siteData);
  const slugs = projects.map(projectSlug);

  assert.equal(projects.length, siteData.albums.length);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const album of projects) {
    const slug = projectSlug(album);
    const html = renderProjectPage(siteData, slug);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.davidesolla\\.com/work/${slug}">`));
    assert.match(html, /data-analytics="enabled"/);
    assert.match(html, /privacy-consent\.js\?v=20261112-attribution/);
    assert.match(html, /google-tag\.js\?v=3/);
    const enquiryUrl = album.servicePath ? `/?service=${album.servicePath.split("/").pop()}#contact` : "/#contact";
    assert.ok(html.includes(`href="${enquiryUrl}">Start an enquiry</a>`));
    assert.ok(html.includes(`href="${enquiryUrl}">Enquire</a>`));
    assert.doesNotMatch(html, /utm_source=website/);
    assert.match(html, /<meta name="robots" content="index, follow, max-image-preview:large">/);
    assert.match(html, /<script type="application\/ld\+json">/);
  }
});

test("project structured data uses visible images and truthful creator metadata", () => {
  const html = renderProjectPage(siteData, "cosmic");
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match);
  const structured = JSON.parse(match[1]);
  const gallery = structured["@graph"].find((item) => item["@type"] === "ImageGallery");

  assert.equal(gallery.url, "https://www.davidesolla.com/work/cosmic");
  assert.equal(gallery.creator.name, "Davide Solla");
  assert.equal(gallery.copyrightNotice, "© Davide Solla");
  assert.equal(gallery.image.length, 7);
  assert.ok(gallery.image.every((image) => image.contentUrl.startsWith("https://www.davidesolla.com/assets/images/")));
  assert.ok(gallery.image.every((image) => image.creator.name === "Davide Solla"));
  assert.ok(gallery.image.every((image) => image.width > 0 && image.height > 0));
  assert.ok(gallery.image.every((image) => image.license === "https://www.davidesolla.com/image-licensing"));
  assert.match(html, /<img[^>]+width="\d+" height="\d+"/);
});

test("Dreamland and Kihaya Blues preserve their authored covers, image order, and indexable SEO", () => {
  const expected = {
    dreamland: {
      cover: "assets/images/uploads/2026-08-31/dreamland-2-2a42749a.jpg",
      first: "assets/images/uploads/2026-08-31/dreamland-1-799451ec.jpg",
      count: 9,
      location: "Portugal"
    },
    "kihaya-blues": {
      cover: "assets/images/uploads/2026-08-29/khiazy-jazz-editoria-7-c40fc4b3.jpg",
      first: "assets/images/uploads/2026-08-29/khiazy-jazz-editoria-1-b91dfd12.jpg",
      count: 14,
      location: "London"
    }
  };

  for (const [slug, details] of Object.entries(expected)) {
    const album = siteData.albums.find((item) => item.id === slug);
    assert.ok(album, `${slug} must remain in public site data`);
    assert.equal(album.covers[0].src, details.cover);
    assert.equal(album.images[0].src, details.first);
    assert.equal(album.images.length, details.count);
    assert.deepEqual(projectImages(album).map((image) => image.src), album.images.map((image) => image.src));
    assert.ok(album.images.every((image) => fs.existsSync(image.src)), `${slug} must not reference missing images`);

    const html = renderProjectPage(siteData, slug);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.davidesolla\\.com/work/${slug}">`));
    assert.match(html, /<meta name="robots" content="index, follow, max-image-preview:large">/);
    assert.match(html, new RegExp(`<dt>Location</dt><dd>${details.location}</dd>`));
    assert.ok(html.indexOf(details.first) < html.indexOf(details.cover), `${slug} must render its authored first frame before its cover image`);

    const structured = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const gallery = structured["@graph"].find((item) => item["@type"] === "ImageGallery");
    assert.equal(gallery.image.length, details.count);
    assert.ok(gallery.image.every((image) => image.width > 0 && image.height > 0));
  }
});

test("Of Earth and Ether publishes as a complete fine-art story", () => {
  const album = siteData.albums.find((item) => item.id === "of-earth-and-ether");
  assert.ok(album);
  assert.equal(album.section, "fine-art");
  assert.equal(album.images.length, 12);
  assert.deepEqual(album.covers.map((cover) => cover.src), [
    "assets/images/uploads/2026-11-22/of-earth-and-ether-05.jpg",
    "assets/images/uploads/2026-11-22/of-earth-and-ether-01.jpg"
  ]);
  assert.ok(album.images.every((image) => fs.existsSync(image.src)));

  const html = renderProjectPage(siteData, "of-earth-and-ether");
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.davidesolla\.com\/work\/of-earth-and-ether">/);
  assert.match(html, /A fine-art portrait series shaped by ivory and rose silk/);
  assert.equal((html.match(/class="project-frame/g) || []).length, 12);
});

test("uploaded gallery leads use complete responsive variants and other uploads fall back to originals", () => {
  const html = renderProjectPage(siteData, "dreamland");
  assert.match(html, /<link rel="preload" as="image" href="\/assets\/images\/responsive\/dreamland-1-799451ec-1200\.avif"/);
  assert.match(html, /<source type="image\/avif" srcset="\/assets\/images\/responsive\/dreamland-1-799451ec-720\.avif 720w/);
  assert.match(html, /<img src="\/assets\/images\/uploads\/2026-08-31\/dreamland-3-209c5ba6\.jpg"[^>]+loading="lazy"/);
  assert.doesNotMatch(html, /responsive\/dreamland-3-209c5ba6-/);
});

test("project pages omit location metadata when the public source has no evidence", () => {
  const html = renderProjectPage(siteData, "inna");
  assert.doesNotMatch(html, /<dt>Location<\/dt>/);
});

test("collaborator credits fail closed until Davide records a completed review", () => {
  const album = {
    ...siteData.albums[0],
    credits: [{ role: "Styling", name: "Verified Stylist" }]
  };
  assert.deepEqual(verifiedCredits(album), [{ role: "Photography", name: "Davide Solla" }]);

  const reviewed = {
    ...album,
    creditReview: {
      status: "verified",
      reviewedBy: "Davide Solla",
      reviewedAt: "2026-07-14T12:00:00.000Z"
    }
  };
  assert.deepEqual(verifiedCredits(reviewed), [
    { role: "Photography", name: "Davide Solla" },
    { role: "Styling", name: "Verified Stylist" }
  ]);
});

test("draft collaborator credits stay out of the public content document", () => {
  const draft = structuredClone(siteData);
  draft.albums[0].credits = [{ role: "Styling", name: "Draft Stylist" }];
  draft.albums[0].creditReview = { status: "pending" };
  draft.clients = [{ email: "private@example.com" }];

  const hidden = sanitizePublicSiteData(draft);
  assert.equal(hidden.albums[0].credits, undefined);
  assert.equal(hidden.albums[0].creditReview, undefined);
  assert.equal(hidden.clients, undefined);

  draft.albums[0].creditReview = {
    status: "verified",
    reviewedBy: "Davide Solla",
    reviewedAt: "2026-07-14T12:00:00.000Z"
  };
  const published = sanitizePublicSiteData(draft);
  assert.deepEqual(published.albums[0].credits, [
    { role: "Styling", name: "Draft Stylist" }
  ]);
  assert.equal(published.albums[0].creditReview.status, "verified");
});

test("verified credits follow the album id rather than its array position", () => {
  const draft = structuredClone(siteData);
  const firstId = draft.albums[0].id;
  draft.albums[0].credits = [{ role: "Styling", name: "Verified Stylist" }];
  draft.albums[0].creditReview = {
    status: "verified",
    reviewedBy: "Davide Solla",
    reviewedAt: "2026-07-14T12:00:00.000Z"
  };
  draft.albums.reverse();

  const published = sanitizePublicSiteData(draft);
  const credited = published.albums.find((album) => album.id === firstId);
  const unrelated = published.albums.find((album) => album.id !== firstId);
  assert.deepEqual(credited.credits, [{ role: "Styling", name: "Verified Stylist" }]);
  assert.equal(unrelated.credits, undefined);
});

test("untrusted project text is escaped in HTML and JSON-LD", () => {
  const hostile = structuredClone(siteData);
  const roxanaIndex = hostile.albums.findIndex((album) => album.id === "roxana");
  hostile.albums[roxanaIndex] = {
    ...hostile.albums[roxanaIndex],
    title: "Roxana <script>alert(1)</script>",
    description: "A story & <img src=x onerror=alert(1)>"
  };
  const html = renderProjectPage(hostile, "roxana");

  assert.doesNotMatch(html, /<script>alert\(1\)<\/script>/);
  assert.doesNotMatch(html, /<img src=x onerror/);
  assert.match(html, /Roxana &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /\\u003cscript\\u003ealert\(1\)\\u003c\/script\\u003e/);
});

test("the clean work route is indexable while the API alias is not", () => {
  const clean = response();
  handleProjectPageRequest({ method: "GET", url: "/work/cosmic", headers: {} }, clean);
  assert.equal(clean.statusCode, 200);
  assert.equal(clean.headers["x-robots-tag"], undefined);
  assert.match(clean.headers["content-security-policy"], /default-src 'self'/);
  assert.match(clean.headers["cache-control"], /s-maxage=3600/);
  assert.match(clean.body, /Cosmic Girl/);

  const alias = response();
  handleProjectPageRequest({ method: "GET", url: "/api/project?slug=cosmic", headers: {} }, alias);
  assert.equal(alias.statusCode, 200);
  assert.equal(alias.headers["x-robots-tag"], "noindex, nofollow");

  const rewritten = response();
  handleProjectPageRequest({ method: "GET", url: "/api/project?slug=cosmic&public=1", headers: {} }, rewritten);
  assert.equal(rewritten.statusCode, 200);
  assert.equal(rewritten.headers["x-robots-tag"], undefined);
});

test("unknown project slugs return a noindex 404 and HEAD returns no body", () => {
  const missing = response();
  handleProjectPageRequest({ method: "GET", url: "/work/not-a-project", headers: {} }, missing);
  assert.equal(missing.statusCode, 404);
  assert.equal(missing.headers["x-robots-tag"], "noindex, nofollow");
  assert.match(missing.body, /That project is not available/);

  const head = response();
  handleProjectPageRequest({ method: "HEAD", url: "/work/cosmic", headers: {} }, head);
  assert.equal(head.statusCode, 200);
  assert.equal(head.body, undefined);

  const trailing = response();
  handleProjectPageRequest({ method: "GET", url: "/work/cosmic/", headers: {} }, trailing);
  assert.equal(trailing.statusCode, 308);
  assert.equal(trailing.headers.location, "/work/cosmic");
});

test("the image sitemap names every stable project and its owned images", () => {
  const newsletterIssues = publishableFieldNotesIssues(newsletterIndex.issues);
  const sitemap = generateSitemap(siteData, {
    lastmod: "2026-07-14T00:00:00.000Z",
    newsletterIssues
  });
  for (const album of listProjectPages(siteData)) {
    assert.match(
      sitemap,
      new RegExp(`<loc>https://www\\.davidesolla\\.com/work/${projectSlug(album)}</loc>\\n    <lastmod>2026-07-14</lastmod>`)
    );
  }
  for (const issue of newsletterIssues) {
    assert.match(sitemap, new RegExp(`<loc>https://www\\.davidesolla\\.com/field-notes/${issue.issueId}</loc>`));
  }
  assert.doesNotMatch(sitemap, /field-notes\.html|field-notes\?issue=/);
  assert.match(sitemap, /<image:loc>https:\/\/www\.davidesolla\.com\/assets\/images\/cosmic-01\.jpg<\/image:loc>/);
  assert.match(
    sitemap,
    /<loc>https:\/\/www\.davidesolla\.com\/<\/loc>\n    <lastmod>2026-07-14<\/lastmod>/
  );
  for (const issue of newsletterIssues) {
    const issueLastmod = new Date(issue.updatedAt || issue.publishedAt).toISOString().slice(0, 10);
    assert.match(
      sitemap,
      new RegExp(`<loc>https://www\\.davidesolla\\.com/field-notes/${issue.issueId}</loc>\\n    <lastmod>${issueLastmod}</lastmod>`)
    );
  }
});

test("homepage portfolio tiles expose stable links without removing the modal experience", () => {
  const homepage = fs.readFileSync("index.html", "utf8");
  const browserScript = fs.readFileSync("script.js", "utf8");
  for (const album of listProjectPages(siteData)) {
    assert.match(
      homepage,
      new RegExp(`href="/work/${projectSlug(album)}"[^>]+data-gallery="${album.id}"`)
    );
  }
  assert.match(homepage, /<script id="site-data" type="application\/json">/);
  assert.match(browserScript, /renderPortfolio\(embeddedSiteData, \{ replaceMarkup: false \}\)/);
  assert.doesNotMatch(browserScript, /data\/site\.json\?v=\$\{Date\.now\(\)\}/);
  assert.match(homepage, /data-gallery-project-page href="\/#work"/);
  assert.match(browserScript, /button\.href = `\/work\/\$\{encodeURIComponent\(item\.projectSlug\)\}`/);
  assert.match(browserScript, /galleryProjectPageLink\.hidden = !slug/);
});

test("the canonical-host redirect preserves every nested path", () => {
  const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  const canonicalRedirect = config.routes.find((route) => route.has?.some((condition) => (
    condition.type === "host" && condition.value === "davidesolla.com"
  )));

  assert.equal(config.routes[0], canonicalRedirect);
  assert.equal(canonicalRedirect.src, "/(.*)");
  assert.equal(canonicalRedirect.headers.Location, "https://www.davidesolla.com/$1");
  assert.equal(canonicalRedirect.status, 308);
});

test("Field Notes routing preserves legacy issues and never serves protected source bodies", () => {
  const config = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  const serverSource = fs.readFileSync("server.js", "utf8");
  const fieldNotesBrowserSource = fs.readFileSync("field-notes.js", "utf8");
  const safeNotFound = fs.readFileSync("404.html", "utf8");
  const legacyRoute = config.routes.find((route) => route.src === "/field-notes\\.html");
  const archiveRoute = config.routes.find((route) => route.src === "/field-notes");
  const rootSlashRoute = config.routes.find((route) => route.src === "/field-notes/");
  const denyRoute = config.routes.find((route) => route.dest === "/404.html" && route.status === 404);
  const apiHeaderRoute = config.routes.find((route) => route.src === "/api/(.*)" && route.continue === true);
  const publicDataRoutes = config.routes.filter((route) => (
    route !== denyRoute && String(route.src).includes("newsletter/data")
  ));

  assert.equal(config.redirects.some((route) => route.source === "/field-notes.html"), false);
  assert.equal(legacyRoute.dest, "/api/field-notes?legacy=1");
  assert.equal(archiveRoute.dest, "/api/field-notes?public=1");
  assert.equal(rootSlashRoute.status, 308);
  assert.equal(rootSlashRoute.headers.Location, "/field-notes");
  assert.match(denyRoute.src, /newsletter\/\(\?:lib/);
  assert.match(denyRoute.src, /data\/\(\?:issues\|sources\)/);
  assert.equal(denyRoute.headers["X-Robots-Tag"], "noindex, nofollow");
  assert.equal(apiHeaderRoute.headers["X-Robots-Tag"], "noindex, nofollow");
  assert.deepEqual(publicDataRoutes, []);
  assert.match(serverSource, /pathname === "\/field-notes\/"/);
  assert.doesNotMatch(serverSource, /startsWith\("newsletter\/data\/"\)/);
  assert.doesNotMatch(fieldNotesBrowserSource, /newsletter\/data|fetch\(/);
  assert.match(safeNotFound, /That page is not available/);
  assert.doesNotMatch(safeNotFound, /const Busboy|writeGithubFiles|NEWSLETTER_TOKEN_SECRET/);
});
