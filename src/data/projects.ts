/**
 * Portfolio — 22 schede progetto (content inventory §4).
 *
 * REGOLA ZERO-FABRICATION:
 *  - metadati (tipo/luogo/cliente/anno/credit) = verbatim dal fetch.
 *  - `body` = sintesi fedele dei corpi live (marcati "da rileggere a video" in §4):
 *    testo reale condensato, NON inventato. Verbatim definitivo → rilettura a video.
 *  - 3 schede senza body (casa-pe, gran-can, ongarine) → body assente = layout solo-galleria.
 *  - slug = nuovo slug SEO-friendly da H1 reale; `legacySlug` per i redirect 301 (netlify.toml).
 *
 * Le immagini vengono risolte a build da src/assets/projects/<slug>/ (vedi lib/assets.ts).
 * `galleryCount` / `cantiereCount` = attesi dall'harvest (§5.1), per validazione.
 */

export type Category = "vita" | "lavoro" | "svago";

export interface CantierePhoto {
  /** didascalia reale estratta dal markup (schede 1, 5, 17) — placeholder finché harvest. */
  caption?: string;
}

export interface Project {
  slug: string;
  legacySlug: string;
  title: string;
  category: Category;
  /** sottotitolo highlight (dove presente sulla scheda) */
  subtitle?: string;
  meta: {
    tipo: string;
    luogo: string;
    cliente?: string;
    anno?: string;
    ruolo?: string;
    stato?: string;
    credit?: string;
  };
  body?: string;
  galleryCount: number;
  cantiereCount: number;
  order: number; // ordine griglia canonica /progetti-1/
  featuredHome?: boolean; // flagship per la home
}

export const categoryLabels: Record<Category, string> = {
  vita: "Vita",
  lavoro: "Lavoro",
  svago: "Svago",
};

export const categoryTagline: Record<Category, string> = {
  vita: "spazi vitali",
  lavoro: "spazi di lavoro",
  svago: "spazi per lo svago",
};

export const projects: Project[] = [
  {
    slug: "casa-la",
    legacySlug: "casa-la",
    title: "casa LA",
    category: "vita",
    meta: {
      tipo: "Nuova costruzione",
      luogo: "Sona (VR)",
      cliente: "Privato",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "Una nuova costruzione unifamiliare costruita sul dialogo tra interno ed esterno e sull'ingresso della luce naturale, che entra a disegnare gli ambienti nel corso della giornata.",
    galleryCount: 6,
    cantiereCount: 8,
    order: 1,
  },
  {
    slug: "casa-pe",
    legacySlug: "casa-pe",
    title: "casa PE",
    category: "vita",
    meta: {
      tipo: "Ampliamento",
      luogo: "Verona",
      cliente: "Privato",
      stato: "Realizzato",
    },
    galleryCount: 9,
    cantiereCount: 0,
    order: 2,
  },
  {
    slug: "casa-in-crescita",
    legacySlug: "casa-b",
    title: "casa in crescita",
    category: "vita",
    subtitle: "Piccoli spazi crescono",
    meta: {
      tipo: "Ristrutturazione · Progetto di interni",
      luogo: "Verona",
      cliente: "Privato",
      ruolo: "Progettazione · Interior",
      stato: "Realizzato",
    },
    body:
      "L'ottimizzazione di un piccolo appartamento che 'cresce' con le esigenze della famiglia: una riorganizzazione degli spazi e degli arredi pensata per accompagnare il cambiamento nel tempo.",
    galleryCount: 7,
    cantiereCount: 0,
    order: 3,
    featuredHome: true,
  },
  {
    slug: "shop-store-megastore",
    legacySlug: "hm",
    title: "shop store megastore",
    category: "svago",
    subtitle: "Retail design",
    meta: {
      tipo: "Due diligence · Progettazione esecutiva · Direzione lavori",
      luogo: "Italia",
      cliente: "H&M · Calzedonia",
      ruolo: "Retail design · DL",
      stato: "Realizzato",
    },
    body:
      "L'esperienza dello studio nel settore retail, tra punti vendita e mega store per grandi brand della moda. Un lavoro che unisce la gestione dell'iter tecnico-autorizzativo alla direzione lavori, fino all'apertura.",
    galleryCount: 8,
    cantiereCount: 0,
    order: 4,
    featuredHome: true,
  },
  {
    slug: "casa-4m",
    legacySlug: "casa-4m",
    title: "casa 4M",
    category: "vita",
    meta: {
      tipo: "Ristrutturazione",
      luogo: "San Pietro in Cariano (VR)",
      cliente: "Privato",
      anno: "2021",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "La ristrutturazione di un'abitazione nel cuore della Valpolicella, ripensata negli spazi e nei materiali per riportare la casa in dialogo con il proprio paesaggio.",
    galleryCount: 5,
    cantiereCount: 6,
    order: 5,
  },
  {
    slug: "casa-zeno",
    legacySlug: "casa-zeno",
    title: "casa zeno",
    category: "vita",
    meta: {
      tipo: "Ristrutturazione appartamento",
      luogo: "Verona · quartiere San Zeno",
      cliente: "Privato",
      ruolo: "Progettazione · Interior",
      stato: "Realizzato",
    },
    body:
      "Il recupero di un appartamento nello storico quartiere di San Zeno, dove il progetto si misura con la memoria del luogo e la restituisce a una vita contemporanea.",
    galleryCount: 7,
    cantiereCount: 0,
    order: 6,
  },
  {
    slug: "ristorante-gran-can",
    legacySlug: "ristorante-gran-can",
    title: "Ristorante Gran Can",
    category: "svago",
    meta: {
      tipo: "Progettazione · Direzione lavori",
      luogo: "Valpolicella (VR)",
      credit: "Interior designer: arch. Francesca Castagnini",
      stato: "Realizzato",
    },
    galleryCount: 4,
    cantiereCount: 0,
    order: 7,
  },
  {
    slug: "casa-va",
    legacySlug: "casa-va",
    title: "casa VA",
    category: "vita",
    meta: {
      tipo: "Ristrutturazione appartamento · Design di interni",
      luogo: "Villafranca di Verona",
      cliente: "Privato",
      ruolo: "Progettazione · Interior",
      stato: "Realizzato",
    },
    body:
      "Una ristrutturazione con arredo su misura, in cui il disegno degli interni — con arredi Rabatto — costruisce il carattere dell'appartamento stanza dopo stanza.",
    galleryCount: 10,
    cantiereCount: 0,
    order: 8,
  },
  {
    slug: "casa-del-gentiluomo",
    legacySlug: "gents-apartment",
    title: "la casa del gentiluomo",
    category: "vita",
    subtitle: "A misura di uomo",
    meta: {
      tipo: "Design di interni",
      luogo: "Mosca · Russia",
      cliente: "Calzedonia",
      ruolo: "Interior design",
      stato: "Realizzato",
    },
    body:
      "Un appartamento maschile a Mosca, interior su commessa Calzedonia: un ambiente costruito attorno alla figura di chi lo abita, misurato e deciso nei materiali.",
    galleryCount: 6,
    cantiereCount: 0,
    order: 9,
  },
  {
    slug: "casette-fronte-lago",
    legacySlug: "casette-fronte-lago",
    title: "casette fronte lago",
    category: "vita",
    meta: {
      tipo: "Nuova costruzione con Piano Casa",
      luogo: "Lazise",
      cliente: "Impresario",
      anno: "2020–2023",
      stato: "Cantiere in chiusura",
    },
    body:
      "Una nuova edificazione affacciata sul lago di Garda, sviluppata con gli strumenti del Piano Casa: un progetto recente, con il cantiere in fase di chiusura.",
    galleryCount: 1,
    cantiereCount: 0,
    order: 10,
  },
  {
    slug: "casa-a2",
    legacySlug: "casa2",
    title: "casA2",
    category: "vita",
    subtitle: "Il verde in una stanza",
    meta: {
      tipo: "Nuova costruzione",
      luogo: "Verona",
      cliente: "Privato",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "Una nuova villa in cui il verde entra a far parte degli ambienti interni: il giardino non si guarda soltanto dalle finestre, ma diventa una stanza della casa.",
    galleryCount: 11,
    cantiereCount: 0,
    order: 11,
    featuredHome: true,
  },
  {
    slug: "scuola-dell-infanzia-vr",
    legacySlug: "scuola-dell-infanzia-vr",
    title: "scuola dell'infanzia",
    category: "lavoro",
    meta: {
      tipo: "Impermeabilizzazione copertura",
      luogo: "Bussolengo (VR)",
      cliente: "Appalto Pubblico",
      ruolo: "Direzione lavori · CSE",
      stato: "Realizzato",
    },
    body:
      "Intervento tecnico sulle coperture delle scuole dell'infanzia 'La Giostra' e 'Il Gabbiano': una commessa pubblica seguita in direzione lavori e coordinamento della sicurezza.",
    galleryCount: 7,
    cantiereCount: 0,
    order: 12,
  },
  {
    slug: "calzedonia-office-moscow",
    legacySlug: "calzedonia-office",
    title: "Calzedonia Office Moscow",
    category: "lavoro",
    meta: {
      tipo: "Design di interni",
      luogo: "Mosca · Russia",
      cliente: "Calzedonia",
      ruolo: "Interior design",
      stato: "Realizzato · pubblicato su Office trend book 2013",
    },
    body:
      "Gli uffici Calzedonia a Mosca: un ambiente di lavoro disegnato nel dettaglio, selezionato per la pubblicazione nell'Office trend book 2013.",
    galleryCount: 6,
    cantiereCount: 0,
    order: 13,
  },
  {
    slug: "casa-marchetto",
    legacySlug: "casa-m",
    title: "casa marchetto",
    category: "vita",
    subtitle: "Giovane contemporaneo",
    meta: {
      tipo: "Design di interni",
      luogo: "Verona",
      cliente: "Privato",
      ruolo: "Interior design",
      stato: "Realizzato",
    },
    body:
      "Un interior dal linguaggio giovane e contemporaneo, costruito su un segno netto e su una palette decisa che dà personalità all'appartamento.",
    galleryCount: 4,
    cantiereCount: 0,
    order: 14,
  },
  {
    slug: "centro-pastorale-vr",
    legacySlug: "centro-pastorale-vr",
    title: "centro pastorale di Verona",
    category: "lavoro",
    meta: {
      tipo: "Rifacimento manto di impermeabilizzazione copertura",
      luogo: "Verona",
      cliente: "Diocesi di Verona",
      ruolo: "Direzione lavori",
      stato: "Cantiere in esecuzione · impresa Edem srl",
    },
    body:
      "Intervento tecnico sulla copertura del centro pastorale: il rifacimento del manto di impermeabilizzazione, seguito in cantiere con l'impresa esecutrice.",
    galleryCount: 4,
    cantiereCount: 0,
    order: 15,
  },
  {
    slug: "casa-a1",
    legacySlug: "casa1",
    title: "casA1",
    category: "vita",
    subtitle: "Materia acqua luce",
    meta: {
      tipo: "Nuova costruzione",
      luogo: "Verona",
      cliente: "Privato",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "Una nuova villa impostata su tre elementi: la materia, l'acqua e la luce. Tre presenze che si intrecciano a definire il carattere degli spazi.",
    galleryCount: 9,
    cantiereCount: 0,
    order: 16,
  },
  {
    slug: "casa-tb",
    legacySlug: "casa-tb",
    title: "casa TB",
    category: "vita",
    meta: {
      tipo: "Ristrutturazione",
      luogo: "Tavernola Bergamasca (BG)",
      cliente: "Privato",
      anno: "2021",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Cantiere avviato gennaio 2021",
    },
    body:
      "Una ristrutturazione affacciata sul Lago d'Iseo, dove il progetto lavora sul rapporto tra la casa e la vista, aprendo gli ambienti verso l'acqua.",
    galleryCount: 8,
    cantiereCount: 8,
    order: 17,
    featuredHome: true,
  },
  {
    slug: "casine-con-bottega",
    legacySlug: "casine-con-bottega",
    title: "casine con bottega",
    category: "vita",
    subtitle: "Pozzo di luce",
    meta: {
      tipo: "Ristrutturazione terra-cielo · negozio + 2 appartamenti",
      luogo: "Verona",
      cliente: "Privato",
      ruolo: "Progettazione · Interior",
      stato: "Realizzato",
    },
    body:
      "Il recupero terra-cielo di un edificio con un'unità commerciale a piano terra e due residenze. Al centro del progetto, un pozzo di luce che porta il cielo fin dentro le case.",
    galleryCount: 9,
    cantiereCount: 0,
    order: 18,
    featuredHome: true,
  },
  {
    slug: "ongarine-caffe",
    legacySlug: "ongarine-caffe",
    title: "Ongarine Caffè",
    category: "svago",
    meta: {
      tipo: "Progettazione · Direzione lavori",
      luogo: "Valpolicella (VR)",
      credit: "Interior designer: arch. Francesca Castagnini",
      stato: "Realizzato",
    },
    galleryCount: 4,
    cantiereCount: 0,
    order: 19,
  },
  {
    slug: "toelettatura-deltaplano",
    legacySlug: "toelettatura",
    title: "toelettatura Deltaplano",
    category: "lavoro",
    meta: {
      tipo: "Ristrutturazione d'interni",
      luogo: "Villafranca di Verona",
      cliente: "Toelettatura Deltaplano",
      ruolo: "Interior · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "L'allestimento degli interni per un'attività commerciale di toelettatura: uno spazio di lavoro pensato per gli animali e per chi li accompagna, funzionale e accogliente.",
    galleryCount: 9,
    cantiereCount: 0,
    order: 20,
  },
  {
    slug: "casa-occhi-blu",
    legacySlug: "blue-eyes-apartment",
    title: "casa occhi blu",
    category: "vita",
    subtitle: "Blu oltremare",
    meta: {
      tipo: "Design di interni",
      luogo: "Mosca · Russia",
      cliente: "Calzedonia",
      ruolo: "Interior design",
      stato: "Realizzato",
    },
    body:
      "Un appartamento a Mosca costruito attorno a una palette di blu oltremare: il colore diventa la firma dell'ambiente, tra profondità e luce.",
    galleryCount: 8,
    cantiereCount: 0,
    order: 21,
  },
  {
    slug: "casa-p",
    legacySlug: "casa-p",
    title: "casa P",
    category: "vita",
    meta: {
      tipo: "Ampliamento con Piano Casa",
      luogo: "San Massimo (VR)",
      cliente: "Privato",
      ruolo: "Progettazione · Direzione lavori",
      stato: "Realizzato",
    },
    body:
      "Un ampliamento volumetrico realizzato con l'ex Piano Casa regionale: nuovi metri e nuova luce per una casa che si allarga senza perdere la propria misura.",
    galleryCount: 9,
    cantiereCount: 0,
    order: 22,
  },
];

/** Progetti in ordine griglia canonica. */
export const projectsByOrder = [...projects].sort((a, b) => a.order - b.order);

/** Conteggi categoria (per eyebrow filtro). */
export const categoryCounts = projects.reduce(
  (acc, p) => {
    acc[p.category] += 1;
    return acc;
  },
  { vita: 0, lavoro: 0, svago: 0 } as Record<Category, number>,
);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Flagship per la home in ordine di griglia (§4.1 ④). */
export const homeFeatured = projectsByOrder.filter((p) => p.featuredHome);
