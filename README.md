# Alexander's Lodge — independent website concept

This repository contains a public customer-review prototype for Alexander's Lodge at Mt. Rainier. It is an independent concept, not the current official website, and it is not a production booking site.

## Photograph authorization

The 22 photographs in `public/images/` came from the supplied Alexander's Lodge handoff. On 2026-08-08, the user confirmed rights-holder/client authorization to include these exact photographs in this public GitHub repository and its GitHub Pages customer-review prototype.

That confirmation does not grant a general license, ownership transfer, production-use right, advertising right, resale right, stock-library right, or permission for third-party redistribution. Do not reuse the business identity, copy, or photographs outside this specific prototype without separate authorization.

## Routes

- `/`
- `/stay-types/`
- `/lodge-grounds/`
- `/plan-mount-rainier/`
- `/history/`
- `/availability-contact/`

## Local review

Requirements: Node.js 22.13 or newer and npm.

1. Run `npm ci`.
2. Run `npm run dev` for a local preview.
3. Run `npm test` for the production-like build and acceptance suite.
4. Run `npm run export:pages` to generate the static GitHub Pages artifact in `site/`.

The site has no forms, login, payment, uploads, database, analytics, tracking, cookies, browser storage, inventory, or data collection. Availability is an external link to the lodge's existing Cloudbeds system.

All routes and approved assets use relative paths, so the exported site works from the repository subpath used by GitHub Pages. The Vinext application also supports an optional `SITE_BASE_PATH` value for other subpath builds.
