export const BRAND_STATEMENT =
  "Bagpiper es una línea de licores herbales y gines de alta calidad desarrollada en Estados Unidos — Lamoille, Nevada.";

// Reel del hero de la portada. /images/* se sirve como immutable: un video nuevo necesita un nombre nuevo.
export const HERO_REEL = {
  src: "/images/bagpiper-reel-herbal-gin-classic.mp4",
  poster: "/images/bagpiper-hero-poster.jpg",
  seconds: 14,
};

export const navLinks = [
  // Rutas absolutas: el menú funciona igual desde la portada y desde /herbal o /gin.
  { label: "Expresiones", href: "/#elige" },
  { label: "Herbal", href: "/herbal" },
  { label: "Gin", href: "/gin" },
  { label: "Colección", href: "/#expresiones" },
  { label: "Cócteles", href: "/cocteles" },
  { label: "Historia", href: "/#historia" },
  { label: "Galería", href: "/#mundo" },
  { label: "FAQ", href: "/#faq" },
];

export const stats = [
  {
    value: "2018",
    title: "Origen en USA",
    text: "Smith & Johnson & Co. desarrolla la fórmula y el concepto comercial de Bagpiper en Lamoille, Nevada.",
  },
  {
    value: "2024",
    title: "Reactivación",
    text: "Bagpiper retoma operaciones y abre una nueva etapa de expansión internacional.",
  },
];

export const marqueeItems = [
  "Dos Expresiones",
  "Herbal Liqueur",
  "London Dry Gin",
  "Lamoille, Nevada",
  "The Dark Piper",
  "Classic Gin",
  "Smith & Johnson",
  "Vapour Infused",
  "Serve Cold",
];

export const timeline = [
  {
    year: "2018",
    title: "Desarrollo de la marca",
    text: "Smith & Johnson & Co. desarrolla en Lamoille, Nevada, la fórmula y el concepto comercial de Bagpiper: una marca de destilados botánicos construida sobre hierbas, raíces, especias y enebro. La marca se registra y se desarrolla inicialmente para el mercado estadounidense.",
  },
  {
    year: "2019–2023",
    title: "Etapa de transición",
    text: "Los derechos comerciales y las operaciones de Bagpiper pasan por diferentes compañías del sector de bebidas espirituosas. La marca mantiene sus fórmulas e identidad original, aunque sus operaciones comerciales se reducen progresivamente.",
  },
  {
    year: "2024",
    title: "Reactivación",
    text: "Bagpiper retoma operaciones bajo una nueva estructura empresarial, con el objetivo de recuperar la marca y desarrollar nuevamente su presencia comercial. La nueva etapa se concentra en la modernización de la presentación, el fortalecimiento de la distribución y la expansión hacia mercados internacionales.",
  },
  {
    year: "2024 —",
    title: "Dos expresiones",
    text: "Bagpiper se consolida en dos expresiones —Herbal Liqueur y London Dry Gin— y trabaja con importadores y distribuidores de bebidas espirituosas en Latinoamérica, tanto para consumo directo como para coctelería.",
  },
];

export const darkPiperSymbols = [
  {
    name: "El gaitero",
    role: "El origen de la leyenda",
    text: "La figura que conoce las plantas del bosque y da forma a cada receta.",
  },
  {
    name: "La gaita",
    role: "Identidad y nombre",
    text: "El instrumento que nombra a Bagpiper y sostiene su símbolo.",
  },
  {
    name: "El bosque",
    role: "Naturaleza y botánicos",
    text: "El territorio de donde nacen las hierbas del licor y el enebro del gin.",
  },
  {
    name: "Los vegetales",
    role: "Ingredientes de la fórmula",
    text: "Hierbas, raíces, especias, flores, frutos y bayas recolectadas.",
  },
  {
    name: "La figura oscura",
    role: "El secreto de la receta",
    text: "El misterio que protege cada mezcla y define al Dark Piper.",
  },
];

export const botanicals = [
  "Hierbas",
  "Raíces",
  "Especias",
  "Flores",
  "Anís estrellado",
  "Brezo",
  "Enebro",
  "Cítricos",
  "Piel de limón",
];

export const regions = [
  { name: "Hierbas & raíces", role: "Licor herbal · cuerpo y profundidad" },
  { name: "Especias & flores", role: "Licor herbal · carácter y matices" },
  { name: "Enebro", role: "Gin Classic · columna London Dry" },
  { name: "Cítricos", role: "Gin Classic · frescura y final seco" },
];

export type HerbalPresentation = {
  id: "dark-green" | "amber";
  name: string;
  /** Rasgo visual corto para chips y botones. */
  look: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

// Las dos botellas de Bagpiper Herbal Liqueur: misma receta, 35% vol. y 750 ml.
// La primera es la presentación por defecto (hero de /herbal, tarjeta de colección y ficha).
export const herbalPresentations: HerbalPresentation[] = [
  {
    id: "dark-green",
    name: "Dark Green",
    look: "Botella verde profundo",
    description:
      "Botella verde profundo con tapa negra, la etiqueta vintage de Smith & Johnson y la contraetiqueta A Secret Blend of Fine Botanicals.",
    image: "/images/bagpiper-herbal-packshot.jpg",
    imageAlt: "Bagpiper Herbal — Bagpiper Herbal Liqueur Dark Green, botella verde 750 ml, licor herbal 35% vol.",
    imageWidth: 800,
    imageHeight: 1200,
  },
  {
    id: "amber",
    name: "Amber",
    look: "Vidrio transparente y corcho",
    description:
      "Vidrio transparente que deja ver el color oscuro del licor, tapón de corcho natural y la misma etiqueta vintage de Smith & Johnson Master Liquormakers.",
    // Packshot estudio fondo blanco — URL canónica para Google Imágenes (Bagpiper Herbal Amber).
    image: "/images/bagpiper-herbal-amber.jpg",
    imageAlt:
      "Bagpiper Herbal Amber — Bagpiper Herbal Liqueur, botella transparente 750 ml, licor herbal 35% vol., Serve Cold",
    imageWidth: 690,
    imageHeight: 1024,
  },
];

/** Packshot Amber fondo estudio (gris): segunda URL indexable para Bagpiper Herbal. */
export const HERBAL_AMBER_STUDIO = {
  src: "/images/bagpiper-herbal-amber-studio.jpg",
  alt: "Bagpiper Herbal Liqueur Amber — packshot estudio, botella de licor herbal Bagpiper 750 ml 35% vol.",
  width: 683,
  height: 1024,
} as const;

export type Expression = {
  id: string;
  family: "herbal" | "gin";
  familyLabel: string;
  tag: string;
  name: string;
  short: string;
  line: string;
  description: string;
  notes: string[];
  abv: string;
  volume: string;
  serve: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  studio?: boolean;
  /** Fotos adicionales de la botella que se publican en su schema (Google Imágenes). */
  gallery?: { src: string; alt: string }[];
};

export const expressions: Expression[] = [
  {
    id: "herbal",
    family: "herbal",
    familyLabel: "Licor herbal",
    tag: "Expresión Herbal",
    name: "Herbal Liqueur",
    short: "Original Recipe",
    line: "Crafted with selected herbs & botanicals",
    description:
      "La receta original de la casa: un licor herbal de hierbas, raíces, especias y botánicos, oscuro y envolvente. Dos presentaciones: Dark Green, en botella verde profundo, y Amber, en vidrio transparente con tapón de corcho. Se sirve muy frío.",
    notes: ["Hierbas", "Raíces", "Especias", "Botánicos"],
    abv: "35% VOL.",
    volume: "750 ML",
    serve: "Serve Cold",
    // La ficha y la tarjeta de colección muestran la presentación por defecto (Dark Green).
    image: herbalPresentations[0].image,
    imageAlt: herbalPresentations[0].imageAlt,
    imageWidth: herbalPresentations[0].imageWidth,
    imageHeight: herbalPresentations[0].imageHeight,
    studio: true,
    gallery: [
      {
        src: herbalPresentations[1].image,
        alt: herbalPresentations[1].imageAlt,
      },
      {
        src: HERBAL_AMBER_STUDIO.src,
        alt: HERBAL_AMBER_STUDIO.alt,
      },
    ],
  },
  {
    id: "classic",
    family: "gin",
    familyLabel: "Gin",
    tag: "Expresión Gin",
    name: "London Dry Gin",
    short: "Classic Gin",
    line: "Vapour infused · Distilled from 100% grain spirit",
    description:
      "Un London Dry de perfil seco y limpio, con el enebro al frente y un final cítrico. Infusionado al vapor y destilado a partir de 100% grano. La base perfecta para un gin tonic clásico.",
    notes: ["Enebro", "Cítricos", "Seco", "Vapour Infused"],
    abv: "40% VOL.",
    volume: "750 ML",
    serve: "Gin & Tonic",
    image: "/images/bagpiper-gin-classic-london-dry.jpg",
    imageAlt: "Bagpiper Gin — Bagpiper London Dry Gin Classic, botella 750 ml 40% vol. con gin tonic en copa balón",
    imageWidth: 654,
    imageHeight: 1086,
    gallery: [
      {
        src: "/images/bagpiper-gin-classic-gin-tonic.jpg",
        alt: "Bagpiper Gin Classic — botella de Bagpiper London Dry Gin 750 ml con copa balón e hielo",
      },
      { src: "/images/bagpiper-gin-classic-bar.jpg", alt: "Bagpiper Gin — Bagpiper London Dry Gin Classic con gin tonic en barra de bar" },
      { src: "/images/bagpiper-gin-classic-limon.jpg", alt: "Bagpiper Gin tonic — Bagpiper London Dry Gin Classic con piel de limón en copa balón" },
    ],
  },
];

export const ginHighlights = [
  { label: "Estilo", value: "London Dry" },
  { label: "Proceso", value: "Vapour Infused" },
  { label: "Base", value: "100% Grano" },
  { label: "Graduación", value: "40% Vol." },
];

export const herbalHighlights = [
  { label: "Categoría", value: "Licor Herbal" },
  { label: "Fórmula", value: "Receta Original" },
  { label: "Base", value: "Hierbas & Raíces" },
  { label: "Graduación", value: "35% Vol." },
];

export type Cocktail = {
  /** También es el slug de su página: /cocteles/<id> */
  id: string;
  expressionId: string;
  expression: string;
  name: string;
  tagline: string;
  /** Párrafo de introducción de la página de la receta. */
  intro: string;
  /** Consejo de la casa que cierra la receta. */
  tip: string;
  minutes: number;
  glass: string;
  ingredients: string[];
  steps: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imagePosition?: string;
};

export const cocktails: Cocktail[] = [
  {
    id: "herbal-orange",
    expressionId: "herbal",
    expression: "Bagpiper Herbal Liqueur",
    name: "Herbal Orange",
    tagline: "El ritual de la casa: frío, herbal y cítrico.",
    intro:
      "Herbal Orange es la forma más directa de tomar el herbal Bagpiper: Bagpiper Herbal Liqueur muy frío, sobre hielo, con el aceite de la piel de naranja. Las hierbas y especias de la receta original se abren sin perder intensidad.",
    tip: "Guarda la botella en el congelador o en la parte más fría de la nevera: el frío es parte de la receta.",
    minutes: 2,
    glass: "Vaso corto",
    ingredients: ["50 ml de Bagpiper Herbal Liqueur bien frío", "Hielo en cubos", "Piel y rodaja de naranja"],
    steps: [
      "Enfría el vaso corto con hielo.",
      "Sirve el Bagpiper Herbal Liqueur muy frío.",
      "Exprime la piel de naranja sobre el vaso y decora con la rodaja.",
    ],
    image: "/images/bagpiper-herbal-ritual.jpg",
    imageAlt: "Bagpiper Herbal Orange — cóctel con Bagpiper Herbal Liqueur, hielo y naranja",
    imageWidth: 1280,
    imageHeight: 720,
    // Encuadra el vaso: la etiqueta de este fotograma (generado por IA) muestra una graduación incorrecta.
    imagePosition: "18% 50%",
  },
  {
    id: "dark-piper-tonic",
    expressionId: "herbal",
    expression: "Bagpiper Herbal Liqueur",
    name: "Dark Piper Tonic",
    tagline: "Oscuro y burbujeante, con romero y limón.",
    intro:
      "Dark Piper Tonic alarga el licor herbal Bagpiper con tónica fría: un trago oscuro, burbujeante y fresco, con el perfume del romero y un toque de limón. Ideal para la noche larga.",
    tip: "Pasa la ramita de romero por el borde del vaso antes de servir para que el aroma llegue con cada sorbo.",
    minutes: 3,
    glass: "Vaso bajo",
    ingredients: [
      "45 ml de Bagpiper Herbal Liqueur",
      "120 ml de agua tónica fría",
      "Hielo",
      "Rodaja de limón y una ramita de romero",
    ],
    steps: [
      "Llena el vaso con hielo.",
      "Agrega el Bagpiper Herbal Liqueur y completa con tónica.",
      "Remueve suave y decora con limón y romero.",
    ],
    image: "/images/bagpiper-herbal-tonic.jpg",
    imageAlt: "Bagpiper Herbal — Dark Piper Tonic con Bagpiper Herbal Liqueur, tónica, limón y romero",
    imageWidth: 720,
    imageHeight: 880,
  },
  {
    id: "piper-classic-tonic",
    expressionId: "classic",
    expression: "Bagpiper London Dry Gin Classic",
    name: "Piper Classic Tonic",
    tagline: "El gin tonic de siempre, seco y limpio.",
    intro:
      "Piper Classic Tonic es el gin tonic del gin Bagpiper: Bagpiper London Dry Gin Classic, tónica premium y piel de limón en copa balón. Seco, cítrico y con el enebro al frente.",
    tip: "Usa hielo grande y bien seco: se derrite más lento y mantiene la tónica con burbuja hasta el final.",
    minutes: 3,
    glass: "Copa balón",
    ingredients: [
      "50 ml de Bagpiper London Dry Gin Classic",
      "150 ml de tónica premium fría",
      "Hielo abundante",
      "Piel de limón",
    ],
    steps: [
      "Llena la copa balón con hielo y enfríala.",
      "Sirve el gin y completa con la tónica deslizándola por una cuchara.",
      "Perfuma con la piel de limón.",
    ],
    image: "/images/bagpiper-gin-classic-limon.jpg",
    imageAlt: "Bagpiper Gin tonic — Piper Classic Tonic con Bagpiper London Dry Gin Classic y limón",
    imageWidth: 1023,
    imageHeight: 828,
  },
];

/** Páginas del sitio. "cocktail" es la plantilla de /cocteles/<id>, que recibe además el id de la receta. */
export type Page = "home" | "herbal" | "gin" | "cocteles" | "cocktail";

// Atributos tomados de la contraetiqueta de la presentación Dark Green ("A secret blend of fine botanicals").
export const herbalProfile = [
  {
    title: "Hierbas naturales",
    label: "Natural Herbs",
    text: "Una base de hierbas, raíces y especias seleccionadas que define el carácter oscuro de la receta.",
  },
  {
    title: "Suave y equilibrado",
    label: "Smooth & Balanced",
    text: "Intenso en aroma y redondo en boca, pensado para tomarse solo y muy frío.",
  },
  {
    title: "Nacido de la tradición",
    label: "Born from Tradition",
    text: "Inspirado en la leyenda del Dark Piper, el gaitero que mezclaba los botánicos del bosque.",
  },
  {
    title: "Mezcla secreta",
    label: "A Secret Blend",
    text: "Una mezcla secreta de botánicos finos que la casa no revela: crafted with selected herbs & botanicals.",
  },
];

// Atributos tomados de la etiqueta del gin ("Vapour infused · Distilled from 100% grain spirit").
export const ginProfile = [
  {
    title: "Vapour Infused",
    label: "Proceso",
    text: "Los botánicos aromatizan el destilado a través del vapor, para un perfil limpio y fragante.",
  },
  {
    title: "London Dry",
    label: "Estilo",
    text: "Seco y directo, con el enebro como columna y un final fresco.",
  },
  {
    title: "100% Grano",
    label: "Base",
    text: "Destilado a partir de 100% grain spirit, una base neutra que deja hablar a los botánicos.",
  },
  {
    title: "40% Vol. · 80 Proof",
    label: "Graduación",
    text: "La graduación clásica del gin, ideal para el gin tonic en copa balón.",
  },
];

export type Faq = { q: string; a: string; pages: Page[] };

export const faqs: Faq[] = [
  {
    q: "¿Qué es Bagpiper?",
    a: "Bagpiper es una marca de licores herbales y gines de alta calidad de Lamoille, Nevada (USA). Incluye Bagpiper Herbal Liqueur (licor herbal) y Bagpiper Gin / London Dry Gin Classic. Sitio oficial: www.bagpiper.site.",
    pages: ["home"],
  },
  {
    q: "¿Qué expresiones tiene Bagpiper?",
    a: "Dos expresiones: Bagpiper Herbal (Bagpiper Herbal Liqueur, 35% vol., 750 ml) en Dark Green y Amber, y Bagpiper Gin (Bagpiper London Dry Gin Classic, 40% vol., 750 ml).",
    pages: ["home"],
  },
  {
    q: "¿Qué es Bagpiper Herbal?",
    a: "Bagpiper Herbal o Bagpiper Herbal Liqueur es el licor herbal de Bagpiper: hierbas, raíces, especias y botánicos de Lamoille, Nevada. 35% vol., 750 ml. Serve cold.",
    pages: ["home", "herbal"],
  },
  {
    q: "¿Qué es Bagpiper Herbal Liqueur?",
    a: "Bagpiper Herbal Liqueur es el licor herbal oficial de Bagpiper: receta original de hierbas, raíces, especias y botánicos. 35% vol., botella de 750 ml. Se sirve muy frío.",
    pages: ["herbal"],
  },
  {
    q: "¿Qué presentaciones tiene Bagpiper Herbal Liqueur?",
    a: "Dos presentaciones con la misma receta, 35% vol. y 750 ml: Dark Green, en botella verde profundo con tapa negra, y Amber, en vidrio transparente con tapón de corcho.",
    pages: ["herbal"],
  },
  {
    q: "¿Cómo se toma el licor herbal Bagpiper?",
    a: "Serve cold. Se sirve muy frío, solo o en copa helada, con hielo y piel de naranja, y también en coctelería.",
    pages: ["home", "herbal"],
  },
  {
    q: "¿Qué cócteles se preparan con Bagpiper Herbal Liqueur?",
    a: "Los dos cócteles de la casa son Herbal Orange (licor herbal muy frío con hielo y naranja) y Dark Piper Tonic (licor herbal con tónica, limón y romero).",
    pages: ["herbal"],
  },
  {
    q: "¿Qué es Bagpiper Gin?",
    a: "Bagpiper Gin es el London Dry Gin Classic de Bagpiper: vapour infused, destilado a partir de 100% grano, 40% vol. (80 proof), botella de 750 ml. También se busca como Bagpiper London Dry Gin o Bagpiper Gin Classic.",
    pages: ["home", "gin"],
  },
  {
    q: "¿Qué es Bagpiper London Dry Gin?",
    a: "Bagpiper London Dry Gin Classic es el gin oficial de Bagpiper: vapour infused, 100% grano, 40% vol., 750 ml. Es el mismo Bagpiper Gin Classic de la casa.",
    pages: ["gin"],
  },
  {
    q: "¿A qué sabe Bagpiper London Dry Gin Classic?",
    a: "Bagpiper Gin Classic es un London Dry tradicional: seco y limpio, con el enebro al frente y un final cítrico. Ideal para gin tonic.",
    pages: ["gin"],
  },
  {
    q: "¿Cómo se toma el gin Bagpiper?",
    a: "Bagpiper Gin se toma en gin tonic: copa balón con hielo, Bagpiper London Dry Gin Classic, tónica fría y piel de limón.",
    pages: ["home", "gin"],
  },
  {
    q: "¿Qué cócteles se preparan con Bagpiper?",
    a: "Con el licor herbal: Herbal Orange (frío, con hielo y naranja) y Dark Piper Tonic (con tónica, limón y romero). Con el gin: Piper Classic Tonic (London Dry Gin Classic, tónica y piel de limón).",
    pages: ["home", "cocteles"],
  },
  {
    q: "¿De dónde es Bagpiper?",
    a: "Bagpiper fue desarrollada en Estados Unidos, en Lamoille, Nevada, por Smith & Johnson & Co. Desde 2024 se distribuye en Latinoamérica.",
    pages: ["home", "herbal", "gin"],
  },
  {
    q: "¿Dónde se consigue Bagpiper?",
    a: "Desde 2024 Bagpiper trabaja con importadores y distribuidores de bebidas espirituosas en Latinoamérica. La presencia comercial de sus gines y licores herbales se desarrolla de forma progresiva en la región.",
    pages: ["home", "herbal", "gin", "cocteles"],
  },
];
