// Metadatos y datos estructurados por página. Se generan en el prerender a partir de content.ts,
// así el JSON-LD siempre describe exactamente lo que la página muestra.
import {
  BRAND_STATEMENT,
  HERO_REEL,
  HERBAL_AMBER_STUDIO,
  cocktails,
  expressions,
  faqs,
  herbalPresentations,
  type Cocktail,
  type Page,
} from "./data/content";
import { HERO_IMAGE_SIZES } from "./data/lcp";
import imageMeta from "./data/image-meta.json";

// Dominio canónico: el que Vercel sirve como principal (bagpiper.site redirige a www).
export const SITE = "https://www.bagpiper.site";

/** Fecha de la última actualización real del contenido (lastmod del sitemap). Actualizar al cambiar textos o fotos. */
export const CONTENT_UPDATED = "2026-12-15";

type ImageVariants = { w: number; h: number; webp: { src: string; w: number }[] };
const IMAGES = imageMeta.images as Record<string, ImageVariants>;
const RECIPE_IMAGES = imageMeta.recipes as Record<string, { src: string; w: number; h: number }[]>;

type PageMeta = {
  path: string;
  title: string;
  description: string;
  ogTitle: string;
  ogImage: { src: string; w: number; h: number };
  ogImageAlt: string;
  /** Ruta de migas después de "Inicio" (la última es la página actual). */
  trail: { name: string; path: string }[];
  /** Imagen LCP a precargar: JPG (póster del video) o foto con variantes WebP. */
  preload?: { src: string; sizes?: string };
};

const OG = (src: string, w = 1200, h = 630) => ({ src, w, h });

const STATIC_PAGES: Record<Exclude<Page, "cocktail">, PageMeta> = {
  home: {
    path: "/",
    title: "Bagpiper | Bagpiper Herbal & Bagpiper Gin | Sitio Oficial",
    description:
      "Bagpiper sitio oficial: Bagpiper Herbal Liqueur (licor herbal 35%) y Bagpiper Gin London Dry Classic (40%). Lamoille, Nevada. Fotos, ficha y cócteles.",
    ogTitle: "Bagpiper — Bagpiper Herbal Liqueur & Bagpiper Gin",
    ogImage: OG("/images/bagpiper-og.jpg"),
    ogImageAlt: "Bagpiper Herbal y Bagpiper Gin — botellas oficiales Bagpiper",
    trail: [],
    preload: { src: "/images/bagpiper-hero-poster.jpg" },
  },
  herbal: {
    path: "/herbal",
    title: "Bagpiper Herbal | Bagpiper Herbal Liqueur | Licor Herbal Oficial",
    description:
      "Bagpiper Herbal Liqueur: licor herbal oficial de Bagpiper. Hierbas, raíces y especias. 35% vol., 750 ml, Dark Green y Amber. Serve cold. Lamoille, Nevada.",
    ogTitle: "Bagpiper Herbal Liqueur — Licor herbal oficial",
    ogImage: OG("/images/bagpiper-herbal-og.jpg"),
    ogImageAlt: "Bagpiper Herbal Liqueur Amber — botella oficial Bagpiper Herbal 750 ml Serve Cold",
    trail: [{ name: "Bagpiper Herbal Liqueur", path: "/herbal" }],
    // Misma imagen que el hero de /herbal (presentación por defecto).
    preload: { src: herbalPresentations[0].image, sizes: HERO_IMAGE_SIZES.herbal },
  },
  gin: {
    path: "/gin",
    title: "Bagpiper Gin | Bagpiper London Dry Gin Classic | Sitio Oficial",
    description:
      "Bagpiper Gin (London Dry Gin Classic): vapour infused, 100% grano, 40% vol., 750 ml. Seco y cítrico. Bagpiper Gin Classic de Lamoille, Nevada.",
    ogTitle: "Bagpiper Gin — London Dry Gin Classic",
    ogImage: OG("/images/bagpiper-gin-classic-og.jpg"),
    ogImageAlt: "Bagpiper Gin — Bagpiper London Dry Gin Classic con gin tonic",
    trail: [{ name: "Bagpiper Gin", path: "/gin" }],
    preload: { src: "/images/bagpiper-gin-classic-london-dry.jpg", sizes: HERO_IMAGE_SIZES.gin },
  },
  cocteles: {
    path: "/cocteles",
    title: "Cócteles Bagpiper | Bagpiper Herbal & Bagpiper Gin Tonic",
    description:
      "Recetas oficiales Bagpiper: cócteles con Bagpiper Herbal Liqueur y gin tonic con Bagpiper Gin Classic. Ingredientes, medidas y pasos.",
    ogTitle: "Cócteles Bagpiper — Herbal y Gin Tonic",
    ogImage: OG(RECIPE_IMAGES["piper-classic-tonic"][0].src, RECIPE_IMAGES["piper-classic-tonic"][0].w, RECIPE_IMAGES["piper-classic-tonic"][0].h),
    ogImageAlt: "Bagpiper Gin tonic — Piper Classic Tonic con Bagpiper London Dry Gin",
    trail: [{ name: "Cócteles", path: "/cocteles" }],
    preload: { src: cocktails[0].image, sizes: HERO_IMAGE_SIZES.cocteles },
  },
};

// Nombre corto de la botella para títulos de receta ("Receta con Bagpiper Gin Classic").
const SHORT_EXPRESSION: Record<string, string> = {
  herbal: "Bagpiper Herbal",
  classic: "Bagpiper Gin Classic",
};

const cocktailMeta = (c: Cocktail): PageMeta => {
  const [wide] = RECIPE_IMAGES[c.id];
  return {
    path: `/cocteles/${c.id}`,
    title: `${c.name} — Receta con ${SHORT_EXPRESSION[c.expressionId]}`,
    description: `Receta de ${c.name} con ${c.expression}: ${c.tagline.charAt(0).toLowerCase()}${c.tagline.slice(1)} Ingredientes y pasos en ${c.minutes} min.`,
    ogTitle: `${c.name} · Cóctel con ${c.expression}`,
    ogImage: OG(wide.src, wide.w, wide.h),
    ogImageAlt: c.imageAlt,
    trail: [
      { name: "Cócteles", path: "/cocteles" },
      { name: c.name, path: `/cocteles/${c.id}` },
    ],
    preload: { src: c.image, sizes: HERO_IMAGE_SIZES.cocktail },
  };
};

export const pageMeta = (page: Page, cocktailId?: string): PageMeta => {
  if (page !== "cocktail") return STATIC_PAGES[page];
  const c = cocktails.find((x) => x.id === cocktailId);
  if (!c) throw new Error(`Receta desconocida: ${cocktailId}`);
  return cocktailMeta(c);
};

/** Rutas de todas las recetas, para el prerender y el sitemap. */
export const cocktailIds = cocktails.map((c) => c.id);

const abs = (path: string) => `${SITE}${path}`;
const urlOf = (path: string) => (path === "/" ? `${SITE}/` : abs(path));

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const ORG_ID = `${SITE}/#organization`;
const BRAND_ID = `${SITE}/#brand`;
const WEBSITE_ID = `${SITE}/#website`;

// Créditos que Google Imágenes muestra en el panel de la imagen.
const imageCredits = {
  creator: { "@id": ORG_ID },
  creditText: "Bagpiper",
  copyrightNotice: "© Bagpiper · Smith & Johnson & Co.",
};

const imageObject = (src: string, caption: string, id?: string, fallbackSize?: { w: number; h: number }) => {
  const size = IMAGES[src] ?? fallbackSize;
  return {
    "@type": "ImageObject",
    ...(id ? { "@id": id } : {}),
    url: abs(src),
    contentUrl: abs(src),
    name: caption,
    caption,
    ...(size ? { width: size.w, height: size.h } : {}),
    encodingFormat: src.endsWith(".png") ? "image/png" : "image/jpeg",
    ...imageCredits,
  };
};

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Bagpiper",
  legalName: "Smith & Johnson & Co.",
  alternateName: [
    "Bagpiper Gin",
    "Bagpiper Herbal",
    "Bagpiper Herbal Liqueur",
    "Bagpiper Gin Classic",
    "Bagpiper London Dry Gin",
    "Bagpiper London Dry Gin Classic",
    "The Dark Piper",
    "bagpiper.site",
  ],
  url: `${SITE}/`,
  logo: { "@type": "ImageObject", "@id": `${SITE}/#logo`, url: abs("/images/bagpiper-logo.png"), width: 512, height: 512, name: "Bagpiper logo", caption: "Bagpiper" },
  image: { "@id": `${SITE}/#logo` },
  description: `${BRAND_STATEMENT} Bagpiper Herbal Liqueur y Bagpiper Gin Classic. Fundada en 2018 por Smith & Johnson & Co.`,
  foundingDate: "2018",
  foundingLocation: {
    "@type": "Place",
    name: "Lamoille, Nevada, United States",
    address: { "@type": "PostalAddress", addressLocality: "Lamoille", addressRegion: "NV", addressCountry: "US" },
  },
  brand: { "@id": BRAND_ID },
};

const brand = {
  "@type": "Brand",
  "@id": BRAND_ID,
  name: "Bagpiper",
  alternateName: ["Bagpiper Herbal", "Bagpiper Gin", "Bagpiper Herbal Liqueur", "Bagpiper Gin Classic"],
  slogan: "Bagpiper Herbal Liqueur y Bagpiper Gin Classic",
  logo: { "@id": `${SITE}/#logo` },
  url: `${SITE}/`,
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: "Bagpiper",
  alternateName: ["Bagpiper Sitio Oficial", "bagpiper.site", "www.bagpiper.site", "Bagpiper Herbal", "Bagpiper Gin"],
  inLanguage: "es",
  publisher: { "@id": ORG_ID },
};

/** Imágenes canónicas por página para el sitemap de Google Imágenes (además de las del HTML). */
const pageImageSeed = (page: Page, cocktailId?: string): string[] => {
  if (page === "home") {
    return [
      "/images/bagpiper-og.jpg",
      "/images/bagpiper-herbal-packshot.jpg",
      "/images/bagpiper-herbal-amber.jpg",
      HERBAL_AMBER_STUDIO.src,
      "/images/bagpiper-herbal-og.jpg",
      "/images/bagpiper-gin-classic-london-dry.jpg",
      "/images/bagpiper-gin-classic-og.jpg",
      "/images/bagpiper-gin-classic-bar.jpg",
      "/images/bagpiper-gin-classic-gin-tonic.jpg",
      "/images/bagpiper-gin-classic-limon.jpg",
      "/images/bagpiper-herbal-ritual.jpg",
      "/images/bagpiper-herbal-tonic.jpg",
      "/images/bagpiper-hero-poster.jpg",
    ];
  }
  if (page === "herbal") {
    return [
      "/images/bagpiper-herbal-og.jpg",
      ...herbalPresentations.map((p) => p.image),
      HERBAL_AMBER_STUDIO.src,
      "/images/bagpiper-herbal-vertical.jpg",
      "/images/bagpiper-herbal-party.jpg",
      "/images/bagpiper-herbal-lasers.jpg",
      "/images/bagpiper-herbal-bar.jpg",
      "/images/bagpiper-herbal-ritual.jpg",
      "/images/bagpiper-herbal-tonic.jpg",
    ];
  }
  if (page === "gin") {
    const gin = expressions.find((e) => e.id === "classic")!;
    return [
      "/images/bagpiper-gin-classic-og.jpg",
      gin.image,
      ...(gin.gallery?.map((g) => g.src) ?? []),
    ];
  }
  if (page === "cocteles") {
    return cocktails.map((c) => c.image);
  }
  if (page === "cocktail" && cocktailId) {
    return [cocktails.find((c) => c.id === cocktailId)!.image, ...RECIPE_IMAGES[cocktailId].map((r) => r.src)];
  }
  return [];
};

const PAGE_KEYWORDS: Record<Exclude<Page, "cocktail">, string> = {
  home: "Bagpiper, Bagpiper Herbal, Bagpiper Gin, Bagpiper Herbal Liqueur, Bagpiper London Dry Gin, Bagpiper Gin Classic, licor herbal, gin tonic, sitio oficial",
  herbal:
    "Bagpiper Herbal, Bagpiper Herbal Liqueur, Bagpiper Amber, Bagpiper Dark Green, licor herbal Bagpiper, botella Bagpiper Herbal, serve cold, original recipe, 35% vol",
  gin: "Bagpiper Gin, Bagpiper London Dry Gin, Bagpiper Gin Classic, London Dry Gin Classic, gin tonic Bagpiper, vapour infused",
  cocteles: "cócteles Bagpiper, Bagpiper Herbal Orange, Dark Piper Tonic, Piper Classic Tonic, gin tonic Bagpiper, recetas Bagpiper",
};

const EXPRESSION_NAMES: Record<string, string> = {
  herbal: "Bagpiper Herbal Liqueur",
  classic: "Bagpiper Gin Classic",
};

const expressionThing = (id: string) => {
  const e = expressions.find((x) => x.id === id)!;
  const url = urlOf(e.family === "herbal" ? "/herbal" : "/gin");
  return {
    "@type": "Thing",
    "@id": `${url}#${e.id}`,
    name: EXPRESSION_NAMES[e.id],
    description: e.description,
    // Herbal: Dark Green + Amber (blanco y estudio gris). Gin: packshot + galería.
    image:
      e.id === "herbal"
        ? [
            ...herbalPresentations.map((p) => imageObject(p.image, p.imageAlt)),
            ...(e.gallery ?? [])
              .filter((g) => !herbalPresentations.some((p) => p.image === g.src))
              .map((g) => imageObject(g.src, g.alt)),
          ]
        : [imageObject(e.image, e.imageAlt), ...(e.gallery ?? []).map((g) => imageObject(g.src, g.alt))],
    url,
    brand: { "@id": BRAND_ID },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Graduación alcohólica", value: e.abv },
      { "@type": "PropertyValue", name: "Volumen", value: e.volume },
      { "@type": "PropertyValue", name: "Servicio", value: e.serve },
    ],
  };
};

const recipe = (c: Cocktail) => {
  const url = urlOf(`/cocteles/${c.id}`);
  return {
    "@type": "Recipe",
    "@id": `${url}#recipe`,
    name: c.name,
    description: c.intro,
    // Google recomienda la foto en 16:9, 4:3 y 1:1 para los resultados enriquecidos de receta.
    image: RECIPE_IMAGES[c.id].map((img) => abs(img.src)),
    author: { "@id": ORG_ID },
    datePublished: "2026-10-31",
    recipeCategory: "Cóctel",
    recipeCuisine: "Coctelería",
    keywords: `Bagpiper, ${c.expression}, ${c.name}, cóctel, ${c.expressionId === "herbal" ? "licor herbal" : "gin tonic"}`,
    recipeYield: "1 trago",
    prepTime: `PT${c.minutes}M`,
    totalTime: `PT${c.minutes}M`,
    recipeIngredient: c.ingredients,
    recipeInstructions: [
      ...c.steps.map((text, i) => ({ "@type": "HowToStep", position: i + 1, text, url: `${url}#receta` })),
    ],
    tool: [{ "@type": "HowToTool", name: c.glass }],
    isPartOf: { "@id": `${urlOf("/cocteles")}#recetas` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
};

const faqPage = (page: Page, url: string) => {
  const items = faqs.filter((f) => f.pages.includes(page));
  if (!items.length) return null;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
};

const breadcrumbList = (meta: PageMeta, url: string) =>
  meta.trail.length
    ? {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE}/` },
          ...meta.trail.map((step, i) => ({ "@type": "ListItem", position: i + 2, name: step.name, item: urlOf(step.path) })),
        ],
      }
    : null;

const webPage = (meta: PageMeta, url: string, type: string, extra: Record<string, unknown> = {}) => ({
  "@type": type,
  "@id": `${url}#webpage`,
  url,
  name: meta.title,
  description: meta.description,
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "es",
  primaryImageOfPage: { "@id": `${url}#primaryimage` },
  ...(meta.trail.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
  ...extra,
});

export function buildJsonLd(page: Page, cocktailId?: string) {
  const meta = pageMeta(page, cocktailId);
  const url = urlOf(meta.path);
  const primaryImage = {
    ...imageObject(meta.ogImage.src, meta.ogImageAlt, `${url}#primaryimage`, meta.ogImage),
    representativeOfPage: true,
  };
  const graph: (Record<string, unknown> | null)[] = [organization, brand, website, primaryImage, breadcrumbList(meta, url)];

  if (page === "home") {
    const herbal = expressions.find((e) => e.id === "herbal")!;
    const gin = expressions.find((e) => e.id === "classic")!;
    graph.push(
      webPage(meta, url, "WebPage", { about: { "@id": BRAND_ID } }),
      {
        "@type": "ItemList",
        "@id": `${SITE}/#expresiones`,
        name: "Bagpiper Herbal y Bagpiper Gin",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bagpiper Herbal Liqueur", url: urlOf("/herbal"), image: abs(herbal.image) },
          { "@type": "ListItem", position: 2, name: "Bagpiper Gin Classic", url: urlOf("/gin"), image: abs(gin.image) },
          { "@type": "ListItem", position: 3, name: "Cócteles Bagpiper", url: urlOf("/cocteles") },
        ],
      },
      {
        "@type": "ImageGallery",
        "@id": `${SITE}/#galeria-productos`,
        name: "Bagpiper Herbal y Bagpiper Gin — fotos oficiales",
        description: "Packshots y fotos de producto de Bagpiper Herbal Liqueur y Bagpiper London Dry Gin Classic.",
        associatedMedia: [
          imageObject(herbalPresentations[0].image, herbalPresentations[0].imageAlt, `${SITE}/#img-herbal-dark-green`),
          imageObject(herbalPresentations[1].image, herbalPresentations[1].imageAlt, `${SITE}/#img-herbal-amber`),
          imageObject(HERBAL_AMBER_STUDIO.src, HERBAL_AMBER_STUDIO.alt, `${SITE}/#img-herbal-amber-studio`),
          imageObject(gin.image, gin.imageAlt, `${SITE}/#img-gin-classic`),
          ...(gin.gallery ?? []).map((g, i) => imageObject(g.src, g.alt, `${SITE}/#img-gin-gallery-${i}`)),
          imageObject(
            "/images/bagpiper-herbal-og.jpg",
            "Bagpiper Herbal Liqueur Amber — foto oficial Open Graph",
            `${SITE}/#img-herbal-og`
          ),
          imageObject("/images/bagpiper-gin-classic-og.jpg", "Bagpiper Gin Classic — foto oficial Open Graph", `${SITE}/#img-gin-og`),
        ],
      },
      {
        "@type": "VideoObject",
        "@id": `${SITE}/#reel`,
        name: "Bagpiper — Bagpiper Herbal & Bagpiper Gin Classic",
        description:
          "Reel oficial de Bagpiper: Bagpiper Herbal Liqueur y Bagpiper Gin London Dry Classic. Lamoille, Nevada.",
        thumbnailUrl: abs(HERO_REEL.poster),
        contentUrl: abs(HERO_REEL.src),
        uploadDate: "2026-12-15",
        duration: `PT${HERO_REEL.seconds}S`,
        publisher: { "@id": ORG_ID },
      }
    );
  } else if (page === "herbal" || page === "gin") {
    const ids = expressions.filter((e) => e.family === page).map((e) => e.id);
    const galleryMedia =
      page === "herbal"
        ? [
            ...herbalPresentations.map((p, i) => imageObject(p.image, p.imageAlt, `${url}#img-pack-${i}`)),
            imageObject(HERBAL_AMBER_STUDIO.src, HERBAL_AMBER_STUDIO.alt, `${url}#img-amber-studio`),
            imageObject(
              "/images/bagpiper-herbal-og.jpg",
              "Bagpiper Herbal Liqueur Amber — foto oficial Bagpiper Herbal",
              `${url}#img-og`
            ),
            imageObject("/images/bagpiper-herbal-vertical.jpg", "Bagpiper Herbal Dark Green — botella verde 750 ml", `${url}#img-vertical`),
            imageObject("/images/bagpiper-herbal-party.jpg", "Bagpiper Herbal Liqueur — fiesta con trago de naranja", `${url}#img-party`),
            imageObject("/images/bagpiper-herbal-lasers.jpg", "Bagpiper Herbal — botella bajo luces láser", `${url}#img-lasers`),
            imageObject("/images/bagpiper-herbal-bar.jpg", "Bagpiper Herbal Liqueur sobre barra de discoteca", `${url}#img-bar`),
            imageObject("/images/bagpiper-herbal-ritual.jpg", "Bagpiper Herbal Orange — trago corto con naranja", `${url}#img-ritual`),
            imageObject("/images/bagpiper-herbal-tonic.jpg", "Bagpiper Herbal — Dark Piper Tonic", `${url}#img-tonic`),
          ]
        : (() => {
            const gin = expressions.find((e) => e.id === "classic")!;
            return [
              imageObject(gin.image, gin.imageAlt, `${url}#img-pack`),
              imageObject("/images/bagpiper-gin-classic-og.jpg", "Bagpiper Gin Classic — foto oficial Open Graph", `${url}#img-og`),
              ...(gin.gallery ?? []).map((g, i) => imageObject(g.src, g.alt, `${url}#img-gallery-${i}`)),
            ];
          })();
    graph.push(
      webPage(meta, url, "WebPage", { about: ids.map((id) => ({ "@id": `${url}#${id}` })) }),
      ...ids.map(expressionThing),
      {
        "@type": "ImageGallery",
        "@id": `${url}#galeria`,
        name: page === "herbal" ? "Bagpiper Herbal — fotos oficiales" : "Bagpiper Gin — fotos oficiales",
        description:
          page === "herbal"
            ? "Packshots y fotos de Bagpiper Herbal Liqueur (Dark Green y Amber)."
            : "Packshots y fotos de Bagpiper Gin / Bagpiper London Dry Gin Classic.",
        associatedMedia: galleryMedia,
      }
    );
  } else if (page === "cocteles") {
    // Página resumen: lista de recetas con URL propia (patrón de carrusel de recetas de Google).
    graph.push(webPage(meta, url, "CollectionPage", { mainEntity: { "@id": `${url}#recetas` } }), {
      "@type": "ItemList",
      "@id": `${url}#recetas`,
      name: "Cócteles con Bagpiper",
      itemListElement: cocktails.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: urlOf(`/cocteles/${c.id}`) })),
    });
  } else {
    const c = cocktails.find((x) => x.id === cocktailId)!;
    graph.push(webPage(meta, url, "WebPage", { mainEntity: { "@id": `${url}#recipe` } }), recipe(c));
  }

  graph.push(faqPage(page, url));
  return { "@context": "https://schema.org", "@graph": graph.filter(Boolean) };
}

/**
 * sitemap.xml con todas las páginas y sus imágenes de producto.
 * Combina: OG + semillas canónicas (packshots) + imgs del HTML prerenderizado.
 * Google Imágenes indexa <image:loc>; el alt del <img> y el ImageObject del JSON-LD dan el contexto.
 */
export function renderSitemap(entries: { page: Page; cocktailId?: string; html: string }[]) {
  const urls = entries.map(({ page, cocktailId, html }) => {
    const meta = pageMeta(page, cocktailId);
    // Semillas canónicas primero. En recetas no se mezclan fotos de chrome compartido (footer/crosslinks).
    const images = new Set<string>([meta.ogImage.src, ...pageImageSeed(page, cocktailId)]);
    if (page !== "cocktail") {
      for (const [, src] of html.matchAll(/<img[^>]+src="(\/images\/[^"]+\.(?:jpg|png))"/g)) {
        if (page === "herbal" && !/herbal|recetas\//.test(src)) continue;
        if (page === "gin" && !/gin-classic|recetas\//.test(src)) continue;
        images.add(src);
      }
    }

    const video =
      page === "home"
        ? `
    <video:video>
      <video:thumbnail_loc>${abs(HERO_REEL.poster)}</video:thumbnail_loc>
      <video:title>Bagpiper — Bagpiper Herbal &amp; Bagpiper Gin Classic</video:title>
      <video:description>Reel oficial de Bagpiper: Bagpiper Herbal Liqueur y Bagpiper Gin London Dry Classic. Lamoille, Nevada.</video:description>
      <video:content_loc>${abs(HERO_REEL.src)}</video:content_loc>
      <video:duration>${HERO_REEL.seconds}</video:duration>
      <video:family_friendly>no</video:family_friendly>
    </video:video>`
        : "";

    return `  <url>
    <loc>${urlOf(meta.path)}</loc>
    <lastmod>${CONTENT_UPDATED}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === "home" ? "1.0" : page === "cocktail" ? "0.7" : "0.9"}</priority>
${[...images].map((src) => `    <image:image><image:loc>${abs(src)}</image:loc></image:image>`).join("\n")}${video}
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join("\n")}
</urlset>
`;
}

const preloadTag = (preload: PageMeta["preload"]) => {
  if (!preload) return "";
  const variants = IMAGES[preload.src]?.webp;
  if (variants && preload.sizes) {
    const srcset = variants.map((v) => `${v.src} ${v.w}w`).join(", ");
    return `<link rel="preload" as="image" type="image/webp" imagesrcset="${srcset}" imagesizes="${escapeAttr(preload.sizes)}" fetchpriority="high" />`;
  }
  return `<link rel="preload" as="image" href="${preload.src}" fetchpriority="high" />`;
};

/** Bloque de <head> específico de cada página (reemplaza el marcador seo del template). */
export function renderHead(page: Page, cocktailId?: string) {
  const meta = pageMeta(page, cocktailId);
  const url = urlOf(meta.path);
  const image = abs(meta.ogImage.src);
  const json = JSON.stringify(buildJsonLd(page, cocktailId)).replace(/</g, "\\u003c");
  const keywords =
    page === "cocktail"
      ? (() => {
          const c = cocktails.find((x) => x.id === cocktailId)!;
          return `Bagpiper, ${c.expression}, ${c.name}, cóctel Bagpiper, Bagpiper Herbal, Bagpiper Gin`;
        })()
      : PAGE_KEYWORDS[page];

  return [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="keywords" content="${escapeAttr(keywords)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="es" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    preloadTag(meta.preload),
    `<meta property="og:type" content="${page === "cocktail" ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Bagpiper" />`,
    `<meta property="og:locale" content="es_PE" />`,
    `<meta property="og:locale:alternate" content="es_ES" />`,
    `<meta property="og:locale:alternate" content="es_MX" />`,
    `<meta property="og:locale:alternate" content="es_AR" />`,
    `<meta property="og:title" content="${escapeAttr(meta.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:secure_url" content="${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="${meta.ogImage.w}" />`,
    `<meta property="og:image:height" content="${meta.ogImage.h}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}
