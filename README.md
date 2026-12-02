# Velore

A frontend-only React project built with Vite and Tailwind CSS.

```sh
npm install
npm run dev
```

Run `npm run lint` to lint the source and `npm run build` to generate the production site in `dist/`.

## Hero assets

The alpine landscape, transparent foreground, and four watch cutouts are original images from the built-in OpenAI image generator. The reference screenshot informed the lighting and atmosphere. Each thumbnail is a smaller WebP made from its corresponding cutout. The Veloré monogram is an original SVG.

| Asset | Image generation brief |
| --- | --- |
| `public/images/backgrounds/alpine-dusk.webp` | Wide 16:9 photoreal luxury campaign landscape plate. Deep marine blue alpine peaks at twilight, wide slate sky, warm amber sunset from the right, and a slate ledge with cream alpine blossoms. |
| `public/images/backgrounds/alpine-foreground.webp` | Isolated panoramic charcoal slate ledge with tiny ivory alpine blossoms, cool dusk shadows and amber sidelighting, with transparent sky. |
| `public/images/watches/heritage.webp` | Dark espresso leather closed-loop strap, black sunray chronograph dial and polished rose-gold case. |
| `public/images/watches/classic.webp` | Dark espresso leather closed-loop strap, ivory dress dial and polished silver case. |
| `public/images/watches/sport.webp` | Black rubber closed-loop strap, graphite instrument dial and black titanium case. |
| `public/images/watches/limited.webp` | Brown leather closed-loop strap, delicate champagne dial and polished champagne-gold case. |

The four watch prompts shared the same framing and lighting. Each called for a high-resolution photoreal editorial cutout on transparency, upright on its closed strap, with the crown visible on the right, warm sunlight from the upper right, cool blue fill from the left, and no legible brand name or cast shadow outside the silhouette.

Cormorant Garamond and Manrope are bundled locally from Google Fonts. Their SIL Open Font Licenses are in `public/fonts/`.

## GitHub Pages

Set the repository’s **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Push to `main` to run the deployment workflow for `https://sathathmiga-yohan.github.io/Velore/`.

Use `npm run dev` for local development at `/`. To preview the production build, run `npm run build` followed by `npm run preview` and open `/Velore/`. The build generates `dist/404.html` so GitHub Pages can render direct visits to client-side routes at their original URLs. GitHub Pages serves those fallback documents with HTTP status 404.
