# PINK//VOID

**A universe made for you.** A six-chapter interactive birthday experience for Sanhita, December 6.

React 18 + TypeScript + Vite + Tailwind CSS 3 + Framer Motion. A static, client-side project: no backend, database, credentials, or cloud service required. The original SVG illustrations are intentionally lightweight, with CSS and Framer Motion animation instead of a WebGL dependency. The birthday clip takes over the reveal scene when it plays; the illustrated cake remains the fallback.

## Start locally (Windows, macOS, Linux)

1. Install Node.js 22.13 or newer (Node 22 LTS recommended) from https://nodejs.org/. Open a new terminal after installation.
2. Extract the ZIP. Open the `pink-void` folder (the folder containing `package.json`) in VS Code.
3. In the VS Code integrated terminal, run:

```sh
node --version
npm --version
npm install
npm run dev
```

4. Open the localhost address printed by Vite, normally http://localhost:5173/.
5. To test the production build:

```sh
npm test
npm run build
npm run preview
```

Open the preview URL printed in the terminal, normally http://localhost:4173/. `dist/` is the static deployment output, created by a successful build. Do not open `index.html` directly from the file explorer: the source needs Vite.

For a phone on your local trusted Wi-Fi network, run `npm run dev -- --host 0.0.0.0`, then open the displayed network URL on the phone (allow your firewall only on the trusted network). Stop the server when finished. No public deployment is necessary.

## Deploy to GitHub Pages

The repository deploys itself. Every push to `main` runs tests, builds, and publishes `dist/` through `.github/workflows/deploy.yml`. The public URL is:

https://aishikmondal.github.io/pinkuniverse/

Vite uses a relative `base: './'`, so the built assets work under the `/pinkuniverse/` path without further configuration. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions** once for the repository.

## Personalize the experience

| What you want to change | Where |
| --- | --- |
| All 15 photo URLs, captions, dates, categories, alt descriptions | `src/data/gallery.ts` |
| Spaceship video, reveal video, instrumental music | `src/data/assets.ts` |
| Quiz questions, answer options, reactions, capsule photo IDs | `src/data/missions.ts` |
| Name, date, birthday greeting, cargo note, final letter and signature | `src/data/content.ts` |
| Palette and visual style | `tailwind.config.cjs`, `src/styles.css` |

### Photographs

The fifteen ImageKit URLs live in `src/data/gallery.ts`, together with each photo's ID, caption, alt text and original dimensions. `src/data/memories.ts` simply re-exports that list, so existing imports keep working. Captions and alt text are intentionally neutral until you replace them.

Images are delivered through ImageKit transformations (`?tr=w-…,q-80,f-auto`), with a responsive `srcset`/`sizes` pair and the original aspect ratio preserved via `object-fit: contain`. The gallery is a hybrid: a large ambient-backed feature viewer with arrows/keys/swipe, plus a masonry contact sheet of all 15 photographs whose tiles use each photo's real dimensions. Every photograph opens a full-screen dialog with its own previous/next controls, counter, Escape, and touch swipe. Photos are mounted only when chapter 5 opens, use `loading="lazy"`, and show a loading skeleton plus a graceful placeholder if a photo fails.

To use a different photo, replace its `imageUrl` in `gallery.ts` (and update `width`/`height` if it is not an ImageKit image). Entries with valid ISO dates (`YYYY-MM-DD`) sort oldest to newest; undated entries keep the configured order.


### Videos and music

Both cinematic slots are configured in `src/data/assets.ts`.

- **The cake / spaceship reveal (VIDEO 2):** `birthdayRevealVideo` uses the verified ImageKit MP4. It plays inline in a responsive 16:9-capable frame with native controls, a custom sound toggle, play/pause/replay controls, and the original audio preserved. It autoplays once per browser session, muted; the `Sound on` button enables audio. If autoplay is blocked, `Play clip` and `Play with sound` remain available. When you leave the chapter, the playback position is remembered so returning resumes rather than restarting.
- **The Gemini spaceship clip (VIDEO 1):** the public share page (`https://share.gemini.google/xmJclkffUPaA`) cannot be embedded. It is a client-rendered Gemini app and responds with `X-Frame-Options: DENY`; no direct MP4 URL is exposed. `spaceshipVideo` is therefore empty and the illustrated Pip scene is shown. Download the clip yourself, upload it, and paste its direct URL into `spaceshipVideo`; the planet scene will then use it automatically. The share page is kept as `spaceshipSharePage` for reference only.
- **Background music:** `music` is intentionally empty. The header music player is not rendered when no source exists, so it never pretends to play. Add an authorized file to `public/audio/background.mp3` (or any direct URL) and set `music` to that path. The existing play/pause, mute and volume controls will appear.

Missing, blocked or unsupported video shows the original illustrated scene; navigation is never blocked. Users with reduced-motion preferences do not get autoplay and can opt in with the clip buttons.


### Questions and final letter

`missions.ts` contains the six playful questions about your relationship (golu molu, kuchu kuchu, the beginning, late-night conversations, little adventures, and the things you never want to stop doing). Each question has a preferred answer, an immediate playful reaction, a retry path and a progress indicator; any answer still lets her continue. The quiz ends with "Looks like you know this little universe quite well." and the achievement "Keeper of the PINK//VOID", and can be replayed. The three memory capsules reuse IDs 1–3 from `gallery.ts`; change `capsuleMemoryIds` to select other entries.

`content.ts` holds the finished personal letter (roses, chocolate detail, handwritten styling), the secret cargo and memory notes, and the finale screen copy: the heading, supporting line, wish, `AISHIK × SANHITA` signature and `CONNECTION: ACTIVE ❤️` status. Edit those strings directly; no bracketed placeholders remain.

## The six stages

1. **The Signal** — animated terminal, unexpected connection and `Destination: SANHITA`; skip boot available.
2. **The Beginning** — optional spaceship clip, original Pip artwork, reaction and tilt controls; the story that did not start with a yes.
3. **The Little Things** — six-question love quiz, secret cargo, memory capsules and heartbeat. Nickname band, progress trail, replayable missions; completing or explicitly skipping all four unlocks the celebration.
4. **The Celebration** — optional cake clip, illustrated planet opening, rising cake, sequenced candles, confetti, wish and replay.
5. **The Memories** — editorial feature viewer plus masonry contact sheet with all 15 photographs, responsive ImageKit delivery, loading/error states, swipe and arrow navigation, and a full-size dialog.
6. **The Future** — sealed letter, paper-opening animation, personal letter, then the birthday finale with confetti, the exact wish copy, signature and status; read again, return to the planet, or restart.

Unlocked chapters can be revisited with the chapter navigation. Progress is stored in localStorage on the current browser; the Restart button clears it after confirmation. There are no scores, compulsory correct answers or difficult puzzles.

## Project structure

```text
pink-void/
  public/
    art/               Original SVG illustrations and favicon
    videos/            Your clips go here
    audio/             Your audio goes here
    photos/            Optional local original photos
  src/
    components/        Shared controls, motion, safe media
    data/              All personal content and media paths (gallery.ts centralizes photos)
    lib/journey.ts     Progress, navigation, memory ordering, URL handling
    scenes/            Six separate scene components
    App.tsx            Chapter shell, progress and navigation
    styles.css         Responsive visual system
    main.tsx           React entry point
  tests/               Dependency-free journey tests and browser checklist
  scripts/             Syntax-check helper
  package.json
  vite.config.ts
  tailwind.config.cjs
  postcss.config.cjs
  tsconfig.json
```

## Verification status

- **Passed:** twelve automated Node tests (stage locks, unique fragment collection, mission skipping, persisted-state validation, date ordering, placeholder URL filtering, gallery wrapping, fifteen unique gallery entries, ImageKit transformations, the six quiz questions and intended answers, letter/finale copy, and real photo dimensions).
- **Passed:** `npm install`, `npm test`, `npm run build` (strict TypeScript + Vite production bundle). `dist/` was generated.
- **Passed:** all 15 ImageKit image URLs returned HTTP 200; a transformed `?tr=w-800,q-80,f-auto` URL also returned an optimized JPEG.
- **Passed:** the cropping regression was fixed by absolutely positioning each image inside a sized frame, so the frame height no longer grows and clips the photo bottom. At every tested width the feature image uses `object-fit: contain`, is not vertically clipped, and all 15 contact-sheet tiles match their originals' aspect ratios.
- **Passed:** VIDEO 2 returned HTTP 200 as `video/mp4` with byte-range support and played in headless Chrome (H.264 1280×720, AAC audio, ~10 seconds). Muted autoplay, the sound toggle, pause/play, playback memory across chapter changes, and the reduced-motion opt-in path were exercised.
- **Passed:** end-to-end journey in headless Chrome: signal → beginning → all four missions (including a wrong quiz answer and retry) → celebration → memories (feature arrows, wraparound, lightbox buttons, Escape, swipe, tile open, all 15 images) → letter (open, fold, reopen) → finale (exact copy) → read again, return to planet, and restart. No console errors.
- **Passed:** headless checks at 375, 768, 1024, 1440 and 1920 px across all six stages, the quiz, gallery, lightbox, letter and finale found no horizontal overflow. Gallery columns are 1/2/3/3/3.
- **Blocked:** VIDEO 1's Gemini share page sends `X-Frame-Options: DENY` and exposes no direct media URL to a static site. The illustrated scene remains the fallback until a direct MP4 is supplied in `assets.ts`.
- **Not included:** background music. The player is hidden until an authorized file is configured.
- **Manual checks still recommended:** real Android/iOS playback, device audio output, and the full tab/reduced-motion pass in `tests/browser-checklist.md`.

## Privacy and sharing

This is a static site. Its configuration, images and letter can be read by anyone who has access to the deployed files. `noindex` is not authentication. Use access-controlled hosting if the letter or photographs are private. Remote photo hosts can observe requests; use trusted URLs or local files. There is no analytics, external font request, or backend tracking in this project.

## Framework references

- React state/effect patterns: https://react.dev/reference/react/useEffect
- Vite project scripts and build: https://v6.vite.dev/guide/
- Tailwind CSS 3 + Vite: https://v3.tailwindcss.com/docs/guides/vite
- Motion scene transitions: https://motion.dev/docs/react-animate-presence

The source is prepared for these APIs; runtime compatibility must be confirmed with the installed dependencies.
