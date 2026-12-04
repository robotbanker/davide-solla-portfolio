const { setSecurityHeaders } = require("./security");

const siteUrl = "https://www.davidesolla.com";
const siteName = "Davide Solla Studios";
const instagramUrl = "https://www.instagram.com/davide.studios/";

const rawServicePageDefinitions = [
  {
    slug: "fashion-photographer-london",
    shortName: "Fashion photography",
    title: "Fashion Photographer London | Davide Solla Studios",
    description: "Commission cinematic fashion photography in London for editorials, independent labels, designers and creative teams, shaped in studio or on location.",
    h1: "Fashion photographer London",
    enquiryLabel: "Campaign or lookbook enquiry",
    serviceType: "Fashion photography",
    lead: "Campaigns and lookbooks for designers and independent labels, in studio or on location.",
    sectionTitle: "Planning the shoot and the quote.",
    paragraphs: [
      "Tell me about the collection and where the photographs will appear. A lookbook might need a consistent view of each garment. An editorial can follow a gesture, a colour or a change of light through the story.",
      "I quote each shoot individually. The location, shoot days and team shape the production cost. The number of finished images, the formats you need and where and for how long you’ll use them shape the rest of the quote."
    ],
    details: [
      ["Focus", "Editorials, campaigns and lookbooks"],
      ["Location", "London studio or location"],
      ["Approach", "Concept-led direction, controlled light and cinematic colour"]
    ],
    projects: [
      { slug: "cosmic", title: "Cosmic Girl", context: "Studio fashion editorial" },
      {
        slug: "dark-baroque", title: "Dark Baroque", context: "Satin and silhouette",
        image: {
          src: "assets/images/dark-baroque-02.jpg",
          alt: "A long blue satin skirt beside a chaise in Dark Baroque",
          width: 2048, height: 1365
        }
      }
    ],
    relatedServices: ["beauty-photographer-london", "model-portfolio-photographer-london"],
    ctaTitle: "Planning a fashion editorial or campaign in London?",
    ctaCopy: "Share the intended use, timing, location and visual direction. Davide will respond personally and shape the next conversation around the brief.",
    hero: {
      src: "assets/images/cosmic-02.jpg",
      alt: "Cinematic fashion portrait with blue and red studio lighting",
      width: 2048,
      height: 1445,
      projectSlug: "cosmic"
    }
  },
  {
    slug: "model-portfolio-photographer-london",
    shortName: "Model portfolios",
    title: "Model Portfolio Photographer London | Davide Solla",
    description: "London model portfolio test shoots for new and working models. Explore editorial and studio portraits, then enquire about a session shaped around your book.",
    h1: "Model portfolio photographer London",
    serviceType: "Model portfolio photography",
    lead: "A styled model test is a directed shoot for your book, using wardrobe and light to show your movement and expression.",
    sectionTitle: "A model portfolio session built around your next casting or book update.",
    paragraphs: [
      "Bring your current book if you have one, and any requirements from your agency. We can plan around a gap in your portfolio or the kind of casting you want to be seen for.",
      "Visual references, wardrobe and the setting, whether a studio or an agreed London location, are chosen to support that aim. Direction around posture, gesture and expression allows distinct looks without losing the person behind them.",
      "The Julia series pairs restrained winter styling with direct expression; Inna moves from dark clothing to a white shirt under striped studio light. These stories show how changes in styling and light can create variety while keeping the portraits coherent."
    ],
    details: [
      ["Focus", "Range, expression, posture and editorial versatility"],
      ["Location", "London studio or location"],
      ["Best suited to", "New portfolio tests and considered book updates"]
    ],
    projects: [
      { slug: "julia", title: "Julia", context: "Quiet fashion portrait series" },
      { slug: "inna", title: "Inna", context: "Studio portrait study" }
    ],
    relatedServices: ["fashion-photographer-london", "beauty-photographer-london"],
    ctaTitle: "Ready to plan a model portfolio test in London?",
    ctaCopy: "Share your current book, the work you want to pursue, preferred timing and any agency or casting requirements that should guide the shoot.",
    hero: {
      src: "assets/images/julia-01.jpg",
      alt: "Editorial model portrait with restrained winter styling",
      width: 1536,
      height: 2048,
      projectSlug: "julia"
    }
  },
  {
    slug: "beauty-photographer-london",
    shortName: "Beauty photography",
    title: "Beauty Photographer London | Davide Solla Studios",
    description: "London beauty photography for editorials, creative campaigns and portraits. Explore selected work, then enquire about a studio or agreed-location shoot.",
    h1: "Beauty photographer London",
    serviceType: "Beauty photography",
    lead: "Beauty portraits for editorials and campaigns. In this close-up of Roxana, violet light picks out skin, makeup and the rim of her glasses.",
    sectionTitle: "Skin, colour and the beauty brief.",
    paragraphs: [
      "For a campaign, tell me which makeup or hair detail needs to read across the finished portraits and where the images will run. For an editorial, we can build the light around a colour, a texture or a change in expression.",
      "A shoot can be planned in a London studio or at an agreed interior location. The direction can move between clean close-ups and a more cinematic portrait, with visual references and any wider creative team discussed before the session.",
      "In Roxana, violet light catches the glasses and the white collar framing her face. In Cosmic Girl, silver nails draw the eye back to the gaze."
    ],
    details: [
      ["Focus", "Beauty editorials, press portraits and creative profiles"],
      ["Location", "London studio or suitable interior location"],
      ["Approach", "Controlled light, refined colour and close visual direction"]
    ],
    projects: [
      { slug: "roxana", title: "Roxana", context: "London beauty editorial" },
      { slug: "cosmic", title: "Cosmic Girl", context: "Colour-led beauty and fashion story" }
    ],
    relatedServices: ["artist-portrait-photographer-london", "fashion-photographer-london"],
    ctaTitle: "Developing a beauty story or portrait brief?",
    ctaCopy: "Share whether the images are for an editorial, campaign or creative profile, where they will be used, your timing and any visual references or collaborators.",
    hero: {
      src: "assets/images/cover-series/roxana-phone-02.webp",
      alt: "Roxana in glasses and a white collar under violet light",
      width: 1000,
      height: 1250,
      projectSlug: "roxana"
    }
  },
  {
    slug: "artist-portrait-photographer-london",
    shortName: "Artist portraits",
    title: "Artist Portrait Photographer London | Davide Solla",
    description: "Book an artist portrait shoot in London for musicians, performers and creatives who need atmospheric editorial, press or profile imagery.",
    h1: "Artist portrait photographer London",
    serviceType: "Artist portrait photography",
    lead: "Portraits for press kits, profiles and release artwork. Pictured here is Kyazi Lugangira of Kihaya Blues.",
    sectionTitle: "Portraits that hold both public identity and individual presence.",
    paragraphs: [
      "A portrait for a press kit has to introduce you at a glance. Release artwork can take its cue from the music. Tell me where the images will appear so we can plan the framing and leave space for type if you need it.",
      "Location, wardrobe, objects and light are chosen for their connection to the artist and the brief. Direction can move from composed portraiture to quieter, more observational frames within the same visual story."
    ],
    details: [
      ["Focus", "Musician, performer and creative-practitioner portraits"],
      ["Use", "Editorial, press, profile and release imagery"],
      ["Location", "London studio or location"]
    ],
    projects: [
      { slug: "kihaya-blues", title: "Kihaya Blues", context: "Musician portrait series" },
      { slug: "harvey", title: "Harvey", context: "Low-key studio portrait study" }
    ],
    relatedServices: ["beauty-photographer-london", "fine-art-portrait-commissions"],
    ctaTitle: "Need portraits for an upcoming release, profile or creative project?",
    ctaCopy: "Share the context, where the images will appear, your timing and the visual territory you want the portraits to occupy.",
    hero: {
      src: "assets/images/uploads/2026-08-29/khiazy-jazz-editoria-7-c40fc4b3.jpg",
      alt: "Kyazi Lugangira looking down over a white electric guitar in blue studio light",
      width: 1365,
      height: 2048,
      projectSlug: "kihaya-blues"
    }
  },
  {
    slug: "fine-art-portrait-commissions",
    shortName: "Fine-art commissions",
    title: "Fine-Art Portrait Commissions London | Davide Solla",
    description: "Enquire about selected fine-art portrait commissions in London: atmospheric, print-led studies shaped through light, symbolism and a collaborative brief.",
    h1: "Fine-art portrait commissions",
    enquiryLabel: "Commission a new portrait",
    serviceType: "Fine-art portrait commissions",
    lead: "Commission a new portrait around a person, a memory or a symbol.",
    sectionTitle: "A slower portrait process built around atmosphere, symbolism and form.",
    paragraphs: [
      "These commissions begin with the reason for making the portrait and the emotional or visual territory it should explore. References may come from painting, cinema, material, gesture or a personal symbol rather than from a standard portrait format.",
      "The process is selective because each study needs a clear shared intention. Scale, setting, styling direction and the possibility of a finished print are discussed as part of the brief."
    ],
    details: [
      ["Focus", "Atmospheric, symbolic and print-led portrait studies"],
      ["Location", "London studio or considered location"],
      ["Format", "Selected personal commissions and creative collaborations"]
    ],
    projects: [
      { slug: "kintsugi", title: "Kintsugi", context: "Portrait studies in repair and transformation" },
      { slug: "petals", title: "Petals", context: "Fine-art portrait in silk and rose petals" }
    ],
    relatedServices: ["artist-portrait-photographer-london", "beauty-photographer-london"],
    ctaTitle: "Have an idea for a fine-art portrait?",
    ctaCopy: "Describe the person, the reason for the portrait and the atmosphere or symbolic starting point you want to explore together.",
    hero: {
      src: "assets/images/fine-art-01.jpg",
      alt: "Fine-art portrait with sculptural styling and transformation theme",
      width: 1352,
      height: 2048,
      projectSlug: "kintsugi"
    }
  }
];

const servicePageDefinitions = Object.freeze(rawServicePageDefinitions.map((definition) => Object.freeze({
  ...definition,
  canonical: `${siteUrl}/services/${definition.slug}`,
  path: `/services/${definition.slug}`
})));

const servicePagesBySlug = new Map(servicePageDefinitions.map((definition) => [definition.slug, definition]));

const escapeHtml = (value = "") => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const safeJson = (value) => JSON.stringify(value)
  .replace(/</g, "\\u003c")
  .replace(/>/g, "\\u003e")
  .replace(/&/g, "\\u0026");

const servicePageSlug = (value = "") => {
  const candidate = typeof value === "object" ? value?.slug : value;
  const slug = String(candidate || "").trim().toLowerCase();
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : "";
};

const getServicePage = (slug) => servicePagesBySlug.get(servicePageSlug(slug)) || null;

const listServicePages = () => servicePageDefinitions;

const imageBaseName = (src) => {
  const fileName = String(src).slice(String(src).lastIndexOf("/") + 1);
  return fileName.slice(0, fileName.lastIndexOf("."));
};

const responsiveImageUrl = (image, width, extension) => `/assets/images/responsive/${imageBaseName(image.src)}-${width}.${extension}`;

const absoluteUrl = (value = "") => new URL(String(value).replace(/^\/+/, ""), `${siteUrl}/`).href;

const structuredDataForService = (page) => {
  const imageUrl = absoluteUrl(page.hero.src);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: siteName,
        inLanguage: "en-GB",
        publisher: { "@id": `${siteUrl}/#organization` }
      },
      {
        "@type": "WebPage",
        "@id": `${page.canonical}#webpage`,
        url: page.canonical,
        name: page.title,
        description: page.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${page.canonical}#service` },
        breadcrumb: { "@id": `${page.canonical}#breadcrumb` },
        primaryImageOfPage: { "@id": `${page.canonical}#primary-image` },
        publisher: { "@id": `${siteUrl}/#organization` },
        creator: { "@id": `${siteUrl}/#person` }
      },
      {
        "@type": "Service",
        "@id": `${page.canonical}#service`,
        url: page.canonical,
        name: page.h1,
        serviceType: page.serviceType,
        description: page.description,
        provider: { "@id": `${siteUrl}/#organization` },
        image: { "@id": `${page.canonical}#primary-image` },
        mainEntityOfPage: { "@id": `${page.canonical}#webpage` },
        areaServed: [
          { "@type": "City", name: "London" },
          { "@type": "Country", name: "United Kingdom" }
        ]
      },
      {
        "@type": "ImageObject",
        "@id": `${page.canonical}#primary-image`,
        url: imageUrl,
        contentUrl: imageUrl,
        width: page.hero.width,
        height: page.hero.height,
        caption: page.hero.alt,
        creator: { "@id": `${siteUrl}/#person` },
        creditText: "Davide Solla",
        copyrightNotice: "© Davide Solla",
        license: `${siteUrl}/image-licensing`,
        acquireLicensePage: `${siteUrl}/#contact`
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${page.canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Photography services", item: `${siteUrl}/#services` },
          { "@type": "ListItem", position: 3, name: page.shortName, item: page.canonical }
        ]
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: `${siteUrl}/`,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/assets/images/favicon.png`,
          width: 180,
          height: 180
        },
        founder: { "@id": `${siteUrl}/#person` },
        sameAs: [instagramUrl],
        areaServed: { "@type": "City", name: "London" }
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Davide Solla",
        jobTitle: "Fashion and Editorial Photographer",
        description: "Naples-born, London-based photographer specialising in cinematic fashion editorials, beauty portraits, model portfolios and fine-art portrait studies.",
        url: `${siteUrl}/`,
        image: `${siteUrl}/assets/images/about-portrait.jpg`,
        sameAs: [instagramUrl],
        homeLocation: { "@type": "City", name: "London" },
        knowsAbout: [
          "fashion photography",
          "editorial photography",
          "beauty photography",
          "model portfolio photography",
          "artist portrait photography",
          "fine-art portraiture"
        ]
      }
    ]
  };
};

const pictureSizes = "(max-width: 760px) 100vw, 50vw";

const renderPicture = (image, featured = false) => {
  const loading = featured ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const attributes = `alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" decoding="async" ${loading}`;
  if (image.src.endsWith(".webp")) return `<img src="/${escapeHtml(image.src)}" ${attributes}>`;
  const srcset = (format) => [720, 1200].map((width) => `${responsiveImageUrl(image, width, format)} ${width}w`).join(", ");
  return `<picture>
              <source type="image/avif" srcset="${srcset("avif")}" sizes="${pictureSizes}">
              <source type="image/webp" srcset="${srcset("webp")}" sizes="${pictureSizes}">
              <img src="/${escapeHtml(image.src)}" srcset="${srcset("jpg")}" sizes="${pictureSizes}" ${attributes}>
            </picture>`;
};

const renderDetails = (details) => details.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("");

const renderProjects = (projects) => projects.map((project) => `<div>
            <dt>${escapeHtml(project.context)}</dt>
            <dd>
              <a class="text-link text-link-light" href="/work/${escapeHtml(project.slug)}">${escapeHtml(project.title)}</a>
              ${project.image ? `<figure class="project-frame">${renderPicture(project.image)}</figure>` : ""}
            </dd>
          </div>`).join("");

const renderRelatedServices = (page) => page.relatedServices.map((slug) => {
  const related = getServicePage(slug);
  if (!related) return "";
  return `<a href="${escapeHtml(related.path)}"><span>Related service</span><strong>${escapeHtml(related.shortName)}</strong></a>`;
}).join("");

const renderServicePage = (requestedSlug) => {
  const page = getServicePage(requestedSlug);
  if (!page) return null;

  const imageUrl = absoluteUrl(page.hero.src);
  const preload = page.hero.src.endsWith(".webp")
    ? `<link rel="preload" as="image" href="/${escapeHtml(page.hero.src)}" type="image/webp" fetchpriority="high">`
    : `<link rel="preload" as="image" href="${responsiveImageUrl(page.hero, 1200, "avif")}" imagesrcset="${responsiveImageUrl(page.hero, 720, "avif")} 720w, ${responsiveImageUrl(page.hero, 1200, "avif")} 1200w" imagesizes="${pictureSizes}" type="image/avif" fetchpriority="high">`;
  const structuredData = structuredDataForService(page);
  const serviceQuery = `/?service=${encodeURIComponent(page.slug)}`;
  const serviceEnquiryUrl = `${serviceQuery}#contact`;
  const isFashion = page.slug === "fashion-photographer-london";
  const isFineArt = page.slug === "fine-art-portrait-commissions";
  const enquiryUrl = isFashion ? `${serviceQuery}&amp;brief=campaign#contact` : serviceEnquiryUrl;

  return `<!doctype html>
<html lang="en-GB" data-analytics="enabled">
  <head>
    <script src="/privacy-consent.js?v=20261112-attribution&amp;focus=1" defer></script>
    <script src="/google-tag.js?v=3" defer></script>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}">
    <meta name="author" content="Davide Solla">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <link rel="canonical" href="${page.canonical}">
    ${preload}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${siteName}">
    <meta property="og:url" content="${page.canonical}">
    <meta property="og:title" content="${escapeHtml(page.title)}">
    <meta property="og:description" content="${escapeHtml(page.description)}">
    <meta property="og:image" content="${imageUrl}">
    <meta property="og:image:alt" content="${escapeHtml(page.hero.alt)}">
    <meta property="og:image:width" content="${page.hero.width}">
    <meta property="og:image:height" content="${page.hero.height}">
    <meta property="og:image:type" content="${page.hero.src.endsWith(".webp") ? "image/webp" : "image/jpeg"}">
    <meta property="og:locale" content="en_GB">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(page.title)}">
    <meta name="twitter:description" content="${escapeHtml(page.description)}">
    <meta name="twitter:image" content="${imageUrl}">
    <meta name="twitter:image:alt" content="${escapeHtml(page.hero.alt)}">
    <link rel="icon" type="image/png" href="/assets/images/favicon.png">
    <link rel="apple-touch-icon" href="/assets/images/favicon.png">
    <meta name="theme-color" content="#080807">
    <link rel="stylesheet" href="/styles.css?v=20261204-service-enquiry">
    <link rel="stylesheet" href="/project-page.css?v=20261204-service-enquiry">
    <script type="application/ld+json">${safeJson(structuredData)}</script>
  </head>
  <body class="project-page service-page">
    <header class="project-site-header">
      <a class="project-wordmark" href="/" aria-label="Davide Solla Studios home"><strong>Davide Solla</strong><span>Studios</span></a>
      <nav aria-label="Service navigation"><a href="/#services">Services</a><a href="/#work">Selected work</a><a href="${enquiryUrl}">Enquire</a></nav>
    </header>
    <main>
      <article>
        <header class="project-intro">
          <nav class="project-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/#services">Photography services</a><span aria-hidden="true">/</span><span>${escapeHtml(page.shortName)}</span></nav>
          <div class="project-intro-grid service-hero">
            <div>
              <h1>${escapeHtml(page.h1)}</h1>
              <p class="project-description">${escapeHtml(page.lead)}
                ${isFashion ? `<a href="${serviceEnquiryUrl}">Planning a fashion editorial?</a>` : ""}
                ${isFineArt ? `<a href="${serviceQuery}&amp;brief=print#contact">Enquire about an existing print</a>.` : ""}
              </p>
              <div class="hero-actions">
                <a class="hero-primary" href="${enquiryUrl}">Discuss your shoot</a>
                <a class="text-link" href="#relevant-work">See relevant work</a>
              </div>
            </div>
            <figure class="project-frame"><a href="/work/${escapeHtml(page.hero.projectSlug)}" aria-label="View the related ${escapeHtml(page.shortName)} project">${renderPicture(page.hero, true)}</a></figure>
          </div>
        </header>
        <div data-service-privacy></div>

        <section class="project-credits" aria-labelledby="service-approach-title">
          <div><p class="section-kicker">The approach</p><h2 id="service-approach-title">${escapeHtml(page.sectionTitle)}</h2></div>
          <div>${page.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}<dl class="project-meta">${renderDetails(page.details)}</dl></div>
        </section>

        <section class="project-credits" id="relevant-work" aria-labelledby="service-work-title">
          <div><p class="section-kicker">Relevant work</p><h2 id="service-work-title">Selected stories connected to this service.</h2></div>
          <dl>${renderProjects(page.projects)}</dl>
        </section>

        <aside class="project-cta" aria-labelledby="service-cta-title">
          <p class="section-kicker">Start a conversation</p>
          <h2 id="service-cta-title">${escapeHtml(page.ctaTitle)}</h2>
          <p>${escapeHtml(page.ctaCopy)}</p>
          <div class="hero-actions">
            <a class="hero-primary" href="${enquiryUrl}">${escapeHtml(page.enquiryLabel || "Discuss the brief")}</a>
            ${isFashion ? `<a class="text-link" href="${serviceEnquiryUrl}">Fashion editorial enquiry</a>` : ""}
            ${isFineArt ? '<a class="text-link" href="/#fine-art">Browse the fine-art collection</a>' : ""}
          </div>
        </aside>

        <nav class="project-sequence" aria-label="Related photography services">${renderRelatedServices(page)}</nav>
      </article>
    </main>
    <footer class="project-footer">
      <p>© ${new Date().getUTCFullYear()} Davide Solla Studios · London</p>
      <nav aria-label="Footer"><a href="/privacy">Privacy</a><button type="button" data-privacy-settings>Privacy settings</button><a href="${instagramUrl}" target="_blank" rel="noopener noreferrer">Instagram</a></nav>
    </footer>
  </body>
</html>`;
};

const notFoundPage = () => `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Service not found | ${siteName}</title><link rel="stylesheet" href="/styles.css?v=20261004-image-layout-v2"><link rel="stylesheet" href="/project-page.css?v=20260905-c4de5b0d68"></head><body class="project-page project-not-found"><main><p class="section-kicker">Photography services</p><h1>That service page is not available.</h1><p>The address may be incorrect or the service may have moved.</p><a class="hero-primary" href="/#services">View photography services</a></main></body></html>`;

const endResponse = (req, res, body = "") => res.end(req.method === "HEAD" ? undefined : body);

const handleServicePageRequest = (req, res) => {
  setSecurityHeaders(res);
  res.setHeader("content-type", "text/html; charset=utf-8");
  const requestUrl = new URL(req.url, siteUrl);

  if (!["GET", "HEAD"].includes(req.method)) {
    res.setHeader("allow", "GET, HEAD");
    res.setHeader("cache-control", "no-store");
    res.setHeader("x-robots-tag", "noindex, nofollow");
    res.statusCode = 405;
    endResponse(req, res, "Method not allowed");
    return;
  }

  const trailingMatch = requestUrl.pathname.match(/^\/services\/([a-z0-9]+(?:-[a-z0-9]+)*)\/$/);
  if (trailingMatch && getServicePage(trailingMatch[1])) {
    res.statusCode = 308;
    res.setHeader("location", `/services/${trailingMatch[1]}`);
    res.setHeader("cache-control", "no-store");
    endResponse(req, res);
    return;
  }

  const cleanRouteMatch = requestUrl.pathname.match(/^\/services\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  const routeSlug = cleanRouteMatch?.[1] || requestUrl.searchParams.get("slug") || "";
  const page = renderServicePage(routeSlug);
  const rewrittenPublicRoute = requestUrl.pathname === "/api/service"
    && requestUrl.searchParams.get("public") === "1";
  const publicRoute = Boolean(cleanRouteMatch) || rewrittenPublicRoute;

  if (!page) {
    res.statusCode = 404;
    res.setHeader("cache-control", "no-store");
    res.setHeader("x-robots-tag", "noindex, nofollow");
    endResponse(req, res, notFoundPage());
    return;
  }

  res.statusCode = 200;
  if (publicRoute) {
    res.setHeader("cache-control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  } else {
    res.setHeader("cache-control", "no-store");
    res.setHeader("x-robots-tag", "noindex, nofollow");
  }
  endResponse(req, res, page);
};

module.exports = {
  getServicePage,
  handleServicePageRequest,
  listServicePages,
  renderServicePage,
  servicePageDefinitions,
  servicePageSlug,
  structuredDataForService
};
