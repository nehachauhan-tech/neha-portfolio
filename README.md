# Neha Chauhan’s portfolio

The portfolio uses Next.js App Router, React, TypeScript and CSS. All sections share the hero palette and the Selected projects serif in [globals.css](src/app/globals.css). The font stack uses Times New Roman or a system serif fallback, with no font downloads. Artwork is local. No credentials are required.

## Run locally

Use Node.js 22.13+ or 24 LTS and npm. Run `npm ci` on a fresh checkout, then `npm run dev`. Visit [localhost:3000](http://localhost:3000).

## Customize the hero

| Change | Edit |
| --- | --- |
| Headline, description and contact details | [page.tsx](src/app/page.tsx) |
| Layout, mobile breakpoints, colors and typography | [globals.css](src/app/globals.css) |
| Object placement and italic label | [office.tsx](src/app/office.tsx) |
| Wall and floor masks, shelf, shadows, sky, clouds, animations and hotspot styling | [office.module.css](src/app/office.module.css) |
| Neha and the laptop | [portrait.tsx](src/app/portrait.tsx) |
| Intro playback and skip | [office-entrance.tsx](src/app/office-entrance.tsx) |
| Walking and sitting clips | [VP9](public/hero/portrait-walk.webm) and [HEVC](public/hero/portrait-walk.mov) |
| NC logo and optimized images | [public/hero](public/hero) |
| Dialog behavior and launch buttons | [panels.tsx](src/app/panels.tsx) |

The office uses a 1100 × 805 coordinate system. Each `Layer` has a name visible in the browser inspector as `data-layer`. The four values of `box` are left, top, width and height. Positions become percentages, so the art scales together on mobile. Later siblings draw on top of earlier ones.

To move the desk and everything on it 10 units right, change the first number of the `workstation` box from 262 to 272. To move only the monitor, edit its box inside `Workstation`. The shelf and seating work the same way. The two plus buttons travel with their parent objects. Use CSS transforms on individual layers for small adjustments.

The floor and walls share a texture with separate clip paths. The pegboard accessories use individual SVG masks over one texture. The portrait and laptop use two outlines over a lossless crop of the approved artwork. A photo with a different pose will require updated outlines. The source photo has no hidden detail behind the laptop. Replace the SVG with a transparent portrait for a different pose. When swapping other images, retain their transparent padding or adjust their boxes.

### Entrance animation

The intro plays once over the layered room. The transparent clip contains 240 frames at 60 fps (4 seconds). The head keeps the facial features from [the seated portrait](public/hero/neha.webp). The shoulders, arms and laptop shift as she bends. The feet plant in sequence and the knees fold at different times so the nearer shoe tucks behind the opposite shin. At frame 124 the beanbag compresses and a masked copy of its raised edge overlaps the hip. Keep `landingTime` in [office-entrance.tsx](src/app/office-entrance.tsx) in sync if the clip changes.

Safari uses HEVC with alpha. Other supported browsers load VP9 with alpha. Both clips cover an 880 × 860 area starting at (310, −60) on the 1100 × 805 office artboard. The last 22 frames hold the original portrait at (195, 237) inside the video. The player switches to the SVG in one paint to keep the edges sharp. Update `.frames` in [office.module.css](src/app/office.module.css) if the crop changes. The local renderer, frame checks and previews are in `output/hero-depth-v6/`. The Safari encoder is in `output/hero-smooth/encode.swift`.

Reduced motion, data saver and direct section links skip the video request. Unsupported playback, a slow load, Skip intro or leaving the hero restores the seated portrait. Open the root URL without a hash to watch it again.

## Page scrolling

[globals.css](src/app/globals.css) defines the progress line and shared scroll effects. Use `data-reveal` on a heading, panel or illustration to animate it as it enters the viewport. Adjust `--entry-end` to change how far it travels before settling. Put `data-recede` on a section’s inner frame to move all its layers together on exit. The screenshot fan uses a separate timeline in [project-player.module.css](src/app/project-player.module.css).

[SmoothScroll](src/app/smooth-scroll.tsx) loads Lenis for wheel and trackpad input on devices with a fine pointer. Adjust `lerp` to change how quickly the page settles. A higher value makes it respond faster. Touch, keyboard, section links, dialogs and text fields use browser scrolling. [ScrollFallback](src/app/scroll-fallback.tsx) uses an intersection observer for timed entrances in browsers without scroll timelines. Reduced motion disables smoothing and scroll animations.

## Customize About

The plant in the office links to [About](http://localhost:3000/#about), directly below the hero.

| Change | Edit |
| --- | --- |
| Heading, name, location, role and bio | [about.tsx](src/app/about.tsx) |
| Expandable service names and descriptions | `services` in [about.tsx](src/app/about.tsx) |
| Social links, WhatsApp and email | `contacts` in [about.tsx](src/app/about.tsx) and [social marks](public/about/social.svg) |
| Portrait, chair, table, props, cord and shadows | [about-scene.tsx](src/app/about-scene.tsx) and [WebP textures](public/about) |
| Glass panels, background, layout and motion | [about.module.css](src/app/about.module.css) |
| Résumé contents and interaction | [page.tsx](src/app/page.tsx) and [panels.tsx](src/app/panels.tsx) |

The scene uses the coordinates of the original 1672 × 941 reference. Its SVG viewBox starts at (415, 168) and measures 840 × 632. The same artwork scales as a unit across breakpoints. Each part has a `data-layer` name for the browser inspector. Add a transform such as `transform="translate(8 0)"` to the side-table group to move it and its contents eight units right. Adjust the cord endpoint when moving the phone.

The portrait keeps the supplied face. SVG contours clip the WebP textures at render time. The handset and held cup have corresponding cutouts in the portrait mask. The original image only records visible surfaces, so moving those props away from her hands or replacing her pose requires new artwork or masks. The empty chair is a separate reconstructed asset. The table and shadow shapes are drawn directly in the SVG.

On mobile the contact dock sits under the scene, followed by the bio and services. Native disclosure controls work with touch and keyboard. Reduced motion disables the entrance, hover and scroll effects.

## Customize Tech stack

Open [Tech stack](http://localhost:3000/#tech-stack) to jump to the board. All tools are visible by default. Hover or focus a tool to highlight its connection, then click or tap to pin it. Select it again or press Escape to show all connections again.

- [stack-layout.ts](src/app/stack-layout.ts) holds the tool names, categories and connector coordinates. Desktop has three tools above the processor, 14 on each side and three below. Mobile has four above and six rows of five below. Update both layouts if you change the number of tools.
- [tech-stack.tsx](src/app/tech-stack.tsx) handles selection, keyboard controls and the first entrance. The signals stop when the section leaves the viewport.
- [tech-stack.module.css](src/app/tech-stack.module.css) controls the processor, copper traces, glow and reduced motion. At widths up to 960px the board uses vertical tracks.
- [public/stack](public/stack) contains the SVG symbol sheet, decorative board traces, UploadThing icon and attribution. The chip reuses the hero monogram.

## Customize Projects

The monitor in the hero links to [Selected projects](http://localhost:3000/#projects). Pick a row or a screenshot card, then press Play to scroll the full project screenshot. Drag the progress bar to seek. Expand the preview to scroll by hand. Close it to keep your position.

- [projects.ts](src/app/projects.ts) contains the project names, tools, links, preview duration in seconds and screenshot height. The résumé uses the same project list.
- [public/projects](public/projects) holds the homepage screenshots used for the folder cards and thumbnails (`<id>-hero.jpg`, 1440 × 900) and the full-page previews (`<id>-full.jpg`). The player loads the active full screenshot on demand. When replacing a full-page preview, update its height for a 1440px wide screenshot.
- [project-player.tsx](src/app/project-player.tsx) controls the three cards and playback. [project-player.module.css](src/app/project-player.module.css) controls the glass pocket, fan angles and responsive layout.

## Customize Experience

Open [Experience](http://localhost:3000/#experience) to see the compass. List roles from newest to oldest. The first role appears by default. Use the right arrow or swipe left on the dial to see earlier roles. The caption shows the city for the selected role.

Edit the roles, cities, summaries and résumé bullets in [work-history.ts](src/app/work-history.ts). Each [landmark illustration](public/experience) is a horizontal WebP strip of three equal squares. [experience.module.css](src/app/experience.module.css) shows only the rightmost square for the night view and controls the dial, transitions and responsive layout.

## Customize Contact

Open [Contact](http://localhost:3000/#contact) or scroll down from Experience. Click the handset to replay the drop. The receiver, cable, ringing marks and shadow are separate layers in [contact.tsx](src/app/contact.tsx). [contact.module.css](src/app/contact.module.css) controls the layout, swing and bounce. Keep the cable stretch and handset drop keyframes in sync. Reduced motion shows the settled phone immediately.

[contacts.ts](src/app/contacts.ts) holds the contact links shared with About and the résumé. Send message opens a prefilled email draft in the visitor’s email app. The visitor sends the message there or copies it from the draft view. The site does not store submissions or require mail credentials.

## Search and sharing

The canonical site is [neha-portfolio-indol.vercel.app](https://neha-portfolio-indol.vercel.app/). If the production domain changes, set `SITE_URL` to the new HTTPS origin before building. Keep the production origin on preview builds so they point to the same canonical pages.

- [site.ts](src/app/site.ts) supplies page metadata. [structured-data.tsx](src/app/structured-data.tsx) describes Neha and her projects in JSON-LD. Update the current employer there when changing the About and Experience sections.
- Project links, tools and summaries come from [projects.ts](src/app/projects.ts). Each project also needs an entry in the [project page](src/app/projects/%5Bid%5D/page.tsx) with its own explanation, example and screenshot description.
- [robots.txt](src/app/robots.ts) allows public crawling. The [sitemap](src/app/sitemap.ts) lists the homepage and project pages. Section anchors share the homepage URL.
- The homepage share card is [a 1200 × 630 screenshot](public/neha-chauhan.jpg) of the settled hero. Project links use their own screenshots.

After a domain change, verify the canonical links and image URLs on the live site, then submit `/sitemap.xml` for that domain in Search Console.

## Rendering and checks

Next.js prerenders the homepage and the project pages as static HTML. The résumé button opens an HTML summary with contact links. The Mumbai clock runs while the dialog is open. Edit the résumé in [page.tsx](src/app/page.tsx) and the shared professional title and skill groups in [site.ts](src/app/site.ts). The larger textures use responsive Next.js image sizing.

Run `npm run lint`, `npm run typecheck` and `npm run build`. Use `npm start` to preview the production build.

Local previews, original generated layers, prompts and résumé files in `output/` are excluded from Git. The running site uses assets under `public/hero/`, `public/about/`, `public/stack/`, `public/projects/`, `public/experience/` and `public/contact/`.
