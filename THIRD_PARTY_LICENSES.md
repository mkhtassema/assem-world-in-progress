# Third-party licences

Versions are those in `package-lock.json` when this file was written. Check with `node -e` over `node_modules/*/package.json` (field `license`).
No third-party service is called at run time: fonts are bundled, there is no analytics, CDN, or tracking.

## Runtime (shipped to visitors)

| Package | Version | Licence | Use |
|---|---|---|---|
| react, react-dom | 19.3.1 | MIT | user interface |
| react-router-dom | 7.18.7 | MIT | page routing |
| three | 0.182.0 | MIT | 3D scene |
| @react-three/fiber | 9.8.2 | MIT | React renderer for three.js |
| @fontsource-variable/manrope | 5.3.0 | OFL-1.1 | font (Manrope) |
| @fontsource-variable/onest | 5.3.1 | OFL-1.1 | font (Onest, Cyrillic) |
| @fontsource/cormorant-garamond | 5.3.0 | OFL-1.1 | font (headings, Cyrillic) |
| @fontsource/instrument-serif | 5.3.0 | OFL-1.1 | font (Latin headings) |
| @fontsource/ibm-plex-mono | 5.3.0 | OFL-1.1 | font (small labels) |
| @fontsource/space-mono | 5.3.0 | OFL-1.1 | font (small labels) |

The SIL Open Font Licence 1.1 allows use, embedding and redistribution of the fonts with a website; the fonts may not be sold on their own.
The font files keep their original names and copyright notices inside the packages.

## Development only (not shipped)

| Package | Version | Licence | Use |
|---|---|---|---|
| vite, @vitejs/plugin-react | 8.4.0, 6.3.0 | MIT | build tool |
| typescript | 7.0.2 | Apache-2.0 | type checking |
| @types/react, @types/react-dom, @types/three | 19.3.3, 19.3.0, 0.182.0 | MIT | type definitions |
| axe-core | 4.14.1 | MPL-2.0 | accessibility checks in `tests/` (not modified, not redistributed) |
| playwright (Python, installed separately) | - | Apache-2.0 | browser tests |

## Own and AI-assisted material
- The source code was written with the help of an AI assistant (Claude by Anthropic) under the direction of the owner. See `docs/06_AI_USE.md`.
- The 3D shapes are generated in code; there are no stock images, icons or models from outside.
- Personal texts and the project description are by the owner. Russian and Kazakh texts were drafted by the AI assistant and must be reviewed by the owner.
