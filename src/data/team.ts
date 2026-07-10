/**
 * Team studio — 5 profili reali (content inventory §3.3).
 * Bio = sintesi fedele dei profili live. Zero dati inventati.
 * Il campo `portraitId` mappa l'IMAGE_ID CDN Jimdo per l'harvest (§5.1).
 */

export interface Member {
  slug: string;
  name: string;
  role: string;
  bio: string;
  portraitId: string;
  portraitVersion: string;
}

export const team: Member[] = [
  {
    slug: "federica-de-gobbi",
    name: "arch. Federica De Gobbi",
    role: "Architetto",
    bio: "Politecnico di Milano, con studi all'ITESM di Monterrey (Messico). Si occupa di parchi urbani, arredo urbano e restauro. Dal 2011 fa parte di NOS TRES Studio Arte e Architettura.",
    portraitId: "ida01b9c82e775fc9",
    portraitVersion: "1586266501",
  },
  {
    slug: "elisa-pippa",
    name: "ing. Elisa Pippa",
    role: "Ingegnere · Passive House Designer",
    bio: "Ingegneria Civile a Trento e Master in Costruzioni in Legno, certificata Passive House Designer. Si occupa di calcolo delle strutture e progettazione ecosostenibile in legno. Nel 2016 ha fondato INGEP Studio.",
    portraitId: "i3e18465488f92a04",
    portraitVersion: "1586266492",
  },
  {
    slug: "stefania-scamperle",
    name: "arch. Stefania Scamperle",
    role: "Architetto",
    bio: "IUAV di Venezia. Progetta case felici e strutture ricettive. Dal 2008 lavora in Castagnini+Scamperle architetti.",
    portraitId: "i42a03bedc1c02fce",
    portraitVersion: "1586266496",
  },
  {
    slug: "nicolo-nigri",
    name: "arch. Nicolò Nigri",
    role: "Architetto · Retail",
    bio: "IUAV di Venezia. Specializzato in retail, negozi e mega store. Dal 2008 è titolare di Nigristudio.",
    portraitId: "i6dfbde7c693bbd89",
    portraitVersion: "1586266505",
  },
  {
    slug: "beatrice-gobbetti",
    name: "arch. Beatrice Gobbetti",
    role: "Architetto · Interior",
    bio: "IUAV di Venezia. Si occupa di ristrutturazioni residenziali e design d'interni.",
    portraitId: "ice4db591b85ec93a",
    portraitVersion: "1764755640",
  },
];

/** Valori studio (content inventory §3.1 / §3.3) — capabilities-list §4.5 brief. */
export const values = [
  "Accoglienza",
  "Benessere",
  "Sostenibilità · materiali naturali",
  "Regia end-to-end",
];
