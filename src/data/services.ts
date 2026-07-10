/**
 * Servizi — copy reale (content inventory §3.2). Tre famiglie.
 * Testi = sintesi fedele dei blocchi H3 live. Zero contenuto inventato.
 */

export interface ServiceGroup {
  id: string;
  label: string;
  heading: string;
  headingAccent: string; // parte in italic taupe
  intro: string;
  items: string[];
}

/** Lista sintetica per la sezione capabilities in home (§4.1 ③). */
export const capabilities = [
  "Progettazione architettonica",
  "Direzione lavori",
  "Progettazione strutturale",
  "Interior & retail design",
  "Riqualificazione energetica e sismica",
  "Sicurezza in cantiere",
  "Perizie & due diligence",
  "Restauro",
];

/** Statement intro pagina servizi (H2 + H3 reali). */
export const servicesIntro = {
  overline: "Registi del progetto",
  heading: "Ecco cosa possiamo fare per voi",
  body:
    "Affidarsi a un team di progettisti significa fare una scelta precisa di gusto e responsabilità. Casettastudio ti accompagna in tutto il progetto edilizio, dal sogno alla consegna delle chiavi. Ricerca del bello, competenza tecnica — architettonica e strutturale — e una regia attenta sono gli ingredienti del nostro sapere: ascoltiamo le esigenze del committente per tradurle in progetti personalizzati.",
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "privati",
    label: "Privati",
    heading: "La tua",
    headingAccent: "nuova casa",
    intro:
      "La casa è l'espressione di chi la abita: un luogo in cui vivere, sognare, accogliere. Il nostro intento è ascoltare, e offrire soluzioni mirate — dalla nuova costruzione alla ristrutturazione, dalla riqualificazione energetica e sismica all'interior design. Anche un piccolo spazio nasconde un grande potenziale.",
    items: [
      "La tua nuova casa",
      "Ristrutturazione edilizia",
      "Riqualificazione energetica e sismica",
      "Interior design",
      "Piccolo spazio, grande potenziale",
    ],
  },
  {
    id: "imprese",
    label: "Imprese",
    heading: "Piccoli imprenditori",
    headingAccent: "crescono",
    intro:
      "Se vuoi sviluppare il tuo business, ampliare la rete dei punti vendita o aprire una nuova filiale, mettiamo a disposizione la nostra esperienza consolidata nel retail, food e office. Seguiamo anche chi vuole avviare un B&B o una struttura ricettiva, in ogni passo.",
    items: [
      "Interior design di negozi, bar e ristoranti",
      "Project management e direzione lavori",
      "Due diligence tecnica e studi di fattibilità",
      "Gestione pratiche SUAP e insegne",
      "Accoglienza · B&B e ricettivo",
    ],
  },
  {
    id: "tecnico",
    label: "Tecnico & Ingegneria",
    heading: "Non di sola progettazione",
    headingAccent: "vive il tecnico",
    intro:
      "Una volta nato il progetto, il processo edilizio non è mai in discesa. Casettastudio è dotata di tutte le figure utili alla realizzazione, dalla prima gettata di scavo all'ultima lampadina: direzione lavori, sicurezza, calcolo strutturale e consulenza tecnica. Prediligiamo materiali naturali ed ecosostenibili — argilla, calce, legno.",
    items: [
      "Direzione lavori",
      "Sicurezza in cantiere · D.Lgs 81/2008 (CSP-CSE)",
      "Calcolo strutturale · c.a., acciaio, muratura, legno",
      "Perizie · CTU / CTP e stime",
      "APE · Attestato di Prestazione Energetica",
      "Studi di fattibilità e due diligence tecnico-amministrativa",
      "Edilizia ecosostenibile",
    ],
  },
];
