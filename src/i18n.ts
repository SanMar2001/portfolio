export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];

/** English lives at the root and Spanish under /es. */
export const path = (lang: Lang, to = "/") => (lang === "es" ? `/es${to}`.replace(/\/$/, "") : to);

/** Shared by the pages under [...lang]. */
export const langPaths = langs.map((lang) => ({
  params: { lang: lang === "en" ? undefined : lang },
  props: { lang },
}));

const en = {
  role: "AI engineer",
  description:
    "Santiago Martínez Varón, AI engineer. A personal finance app with a local AI assistant, and two academic projects.",
  skip: "Skip to content",
  mainNav: "Main",
  language: "Language",
  projects: "Projects",
  contact: "Contact",
  contactText: "The code for every project here is public. If you want to talk about one of them, write to me.",
  email: "Email",
  introTitle:
    "I'm Santiago, an AI engineer",
  introText:
    "I build applications with language models, mostly in Python. I studied computer and systems engineering. Here you can see one personal project and two academic ones.",
  readAbout: "Read about",
  type: "Type",
  builtWith: "Built with",
  code: "Code",
  next: "Next project:",
  pendingAlt:
    "Proposal card with a dashed border: an expense of 48.500,00 COP in Eating out, marked To confirm, with Confirm and Discard buttons.",
  confirmedAlt: "The same card with a solid border after confirming, marked Confirmed and Recorded in your movements.",
  confirmCaption: "Dashed: the model's proposal. Solid: the person confirmed it. Real screens, sample data.",
  staleLabel: "Updates the server made while this worker was computing:",
  staleRate: "Learning rate for its gradient:",
  staleCaption: "rate = 0.08 / (1 + staleness). The later a gradient arrives, the less it moves the model.",
  becomes: "becomes",
  bitFields: "Bit fields of",
  immHigh: "imm, high",
  immLow: "imm, low",
  instructionCaption:
    "The assembler's output for two lines of its test program. In a store, the immediate value is split in two.",
};

const es: typeof en = {
  role: "ingeniero de IA",
  description:
    "Santiago Martínez Varón, ingeniero de IA. Una app de finanzas personales con un asistente de IA local y dos proyectos académicos.",
  skip: "Saltar al contenido",
  mainNav: "Principal",
  language: "Idioma",
  projects: "Proyectos",
  contact: "Contacto",
  contactText: "El código de todos estos proyectos es público. Si quieres conversar sobre alguno, escríbeme.",
  email: "Correo",
  introTitle:
    "Soy Santiago, ingeniero de IA",
  introText:
    "Desarrollo aplicaciones con modelos de lenguaje, sobre todo en Python. Estudié Ingeniería de Sistemas y Computación. Aquí puedes ver un proyecto personal y dos académicos.",
  readAbout: "Ver",
  type: "Tipo",
  builtWith: "Hecho con",
  code: "Código",
  next: "Siguiente proyecto:",
  pendingAlt:
    "Tarjeta de propuesta con borde punteado: un gasto de 48.500,00 COP en Restaurantes, marcado Por confirmar, con los botones Confirmar y Descartar.",
  confirmedAlt: "La misma tarjeta con borde continuo después de confirmar, marcada Confirmado y Registrado en tus movimientos.",
  confirmCaption:
    "Punteado: la propuesta del modelo. Continuo: la persona la confirmó. Pantallas reales, datos de ejemplo.",
  staleLabel: "Actualizaciones que hizo el servidor mientras este worker calculaba:",
  staleRate: "Tasa de aprendizaje para su gradiente:",
  staleCaption: "tasa = 0.08 / (1 + desfase). Cuanto más tarde llega un gradiente, menos mueve el modelo.",
  becomes: "se convierte en",
  bitFields: "Campos de bits de",
  immHigh: "imm, alto",
  immLow: "imm, bajo",
  instructionCaption:
    "La salida del ensamblador para dos líneas de su programa de prueba. En un store, el valor inmediato queda partido en dos.",
};

export const ui = { en, es };
