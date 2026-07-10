/**
 * Risoluzione asset immagine a build-time.
 *
 * Struttura attesa (popolata dall'harvest, §5.1 content inventory):
 *   src/assets/projects/<slug>/01.jpg ...        → intro (01) + gallery (resto)
 *   src/assets/projects/<slug>/cantiere/01.jpg   → sezione "dal cantiere"
 *   src/assets/team/<slug>.jpg                    → ritratti team
 *   src/assets/home/hero/*.jpg                    → slideshow hero home
 *   src/assets/home/studio.jpg                    → foto studio manifesto
 *
 * Finché l'harvest non è stato eseguito, i glob restituiscono oggetti vuoti e i
 * componenti mostrano un placeholder tipografico (nessun crash, sito buildabile).
 */

type ImgModule = { default: ImageMetadata };
import type { ImageMetadata } from "astro";

const projectImages = import.meta.glob<ImgModule>(
  "/src/assets/projects/**/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);
const teamImages = import.meta.glob<ImgModule>(
  "/src/assets/team/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);
const homeHeroImages = import.meta.glob<ImgModule>(
  "/src/assets/home/hero/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);
const miscImages = import.meta.glob<ImgModule>(
  "/src/assets/home/*.{jpg,jpeg,png,webp,avif}",
  { eager: true },
);

function sortedByPath(entries: [string, ImgModule][]): ImageMetadata[] {
  return entries
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, m]) => m.default);
}

export interface ProjectMedia {
  intro?: ImageMetadata;
  gallery: ImageMetadata[];
  cantiere: ImageMetadata[];
}

export function getProjectMedia(slug: string): ProjectMedia {
  const base = `/src/assets/projects/${slug}/`;
  const cantierePrefix = `${base}cantiere/`;

  const all = Object.entries(projectImages).filter(([p]) => p.startsWith(base));
  const cantiere = sortedByPath(all.filter(([p]) => p.startsWith(cantierePrefix)));
  const main = sortedByPath(all.filter(([p]) => !p.startsWith(cantierePrefix)));

  return {
    intro: main[0],
    gallery: main.slice(1),
    cantiere,
  };
}

export function getTeamPortrait(slug: string): ImageMetadata | undefined {
  const entry = Object.entries(teamImages).find(([p]) =>
    p.includes(`/team/${slug}.`),
  );
  return entry?.[1].default;
}

export function getHomeHero(): ImageMetadata[] {
  return sortedByPath(Object.entries(homeHeroImages));
}

export function getMisc(name: string): ImageMetadata | undefined {
  const entry = Object.entries(miscImages).find(([p]) =>
    p.includes(`/home/${name}.`),
  );
  return entry?.[1].default;
}
