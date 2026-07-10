/**
 * Dati canonici del sito — estratti verbatim dal content inventory §5.4/§1.
 * Nessun dato inventato.
 */

export const site = {
  name: "Casettastudio",
  legalName: "Casettastudio",
  tagline: "architettura · ingegneria · interior — Verona",
  payoff: "In ogni progetto, casa.",
  url: "https://www.casettastudio.it",
  description:
    "Studio di architettura, ingegneria e interior design a Verona. Dal sogno alla consegna delle chiavi: nuove costruzioni, ristrutturazioni, retail design, direzione lavori e calcolo strutturale.",
  address: {
    street: "Via Don Giacomo Trevisani 80D",
    zip: "37139",
    city: "Verona",
    country: "IT",
  },
  phone: "+39 351 5620343",
  phoneHref: "+393515620343",
  email: "domus@casettastudio.it",
  instagram: {
    handle: "@lacasettastudio",
    url: "https://www.instagram.com/lacasettastudio/",
  },
  mapsQuery: "Via+Don+Giacomo+Trevisani+80D,+37139+Verona",
} as const;

export const nav = [
  { label: "Progetti", href: "/progetti" },
  { label: "Servizi", href: "/servizi" },
  { label: "Studio", href: "/studio" },
  { label: "Contatti", href: "/contatti" },
] as const;

/**
 * Endpoint Formspree per il form contatti.
 * SOSTITUIRE con l'ID reale del form del cliente prima del deploy.
 */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/REPLACE_WITH_REAL_ID";
