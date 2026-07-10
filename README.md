# Casettastudio — sito

Rebuild del sito di **Casettastudio** (architettura · ingegneria · interior, Verona).
Migrazione da Jimdo Creator → **Astro 5 + TypeScript + Tailwind 4 + GSAP + Lenis**, deploy Netlify.
Direzione visiva: *Cinematic Editorial* (navy `#171e19` + Anton + accenti sage/cyan/beige).

## Comandi

```bash
npm run dev       # dev server → http://localhost:3045
npm run build     # build statica → dist/
npm run preview   # preview del build
node scripts/harvest.mjs   # (ri)scarica gli asset originali dalla CDN Jimdo
node scripts/make-og.mjs   # rigenera public/og-default.jpg
```

## Struttura

```
src/
  data/         site.ts · projects.ts (22) · team.ts (5) · services.ts   ← contenuto REALE
  lib/assets.ts risoluzione immagini a build (glob src/assets/**)
  components/   Nav · Footer · Figure · ProjectCard · Gallery · CapabilitiesList · ArrowLink · Orbs
  layouts/      BaseLayout.astro (SEO, JSON-LD, font, Lenis+GSAP)
  pages/        index · progetti/ (index + [slug]) · servizi · studio · contatti · privacy · note-legali · 404
  assets/       projects/<slug>/ (intro+gallery, cantiere/) · team/   ← ~190 img scaricate
scripts/        harvest.mjs · make-og.mjs · harvest-manifest.json
netlify.toml    build + 301 legacy Jimdo → nuovi slug
```

## Contenuto

Costruito **solo** su contenuto reale estratto (content inventory). Zero testi/numeri/crediti inventati.
I `body` delle schede sono sintesi fedele dei corpi live (marcati *"da rileggere a video"*): vanno
riletti verbatim a video prima del go-live definitivo se serve la copia esatta.

## TODO prima del deploy (blockers cliente)

1. **Formspree** — sostituire `FORMSPREE_ENDPOINT` in `src/data/site.ts` con l'ID reale del form.
2. **Privacy / Note legali** — pagine marcate `[SERVE CONTENUTO]`: testo legale da fornire (GDPR, P.IVA…).
3. **Testimonial** — sezione volutamente **omessa**: il sito attuale non ha testimonianze reali. Aggiungere
   solo se il cliente le fornisce (niente placeholder finti).
4. **Copy verbatim schede** — opzionale, se serve la copia esatta parola-per-parola.

## Deploy su Netlify

Il progetto è pronto per un deploy Git-based su Netlify:

1. **Push su GitHub** (repo nuovo o esistente).
2. **Netlify → Add new site → Import from Git** → seleziona il repo.
3. Netlify legge `netlify.toml`: comando `npm run build`, publish `dist/`, Node 20.
4. **Dominio custom** `casettastudio.it` → DNS su A record Netlify + CNAME `www`, cert Let's Encrypt automatico.

Config nel `netlify.toml`:
- Redirect **301** per tutti gli URL legacy Jimdo (`/progetti-1/*`, `/living-1/*`, `/blog/*`, `/buono-per-un-caffè/*` etc.)
- **Headers cache**: immutable 1 anno per `/_astro/*`, 30 giorni per immagini `public/`, no-cache per HTML
- **Security headers**: HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy
- **Deploy Preview & branch deploy**: `ROBOTS=noindex` per prevenire indicizzazione

Config aggiuntive:
- `.nvmrc` → Node 20 (per allineare l'ambiente locale al build Netlify).
- `public/robots.txt` + sitemap generata da `@astrojs/sitemap`.
- 404 page → `dist/404.html` auto-rilevata da Netlify.

## Note tecniche

- **Immagini**: originali scaricati da `image.jimcdn.com` (transf=none) e ottimizzati da Astro `<Image>`
  (WebP/AVIF responsive). 8 schede hanno l'intro coincidente con la 1ª foto gallery (dedup per ID CDN):
  nessun contenuto perso.
- **Foto**: colore pieno in gallery/card (grayscale→colore su hover); duotone-navy negli atmosferici
  (hero manifesto, featured).
- **Manifesto home**: nessuna foto studio dedicata negli asset → usata una foto progetto atmosferica
  (`casa-la`), come previsto dal brief §4.1 ②.
- **301**: gestiti in `netlify.toml` (slug legacy → nuovi, categorie, blog e pagina caffè rimossi).
- **A11y**: contrasto AAA, focus-visible, `prefers-reduced-motion`, alt reali.
