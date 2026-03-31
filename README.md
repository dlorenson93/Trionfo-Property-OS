# Trionfo Property OS

Capital-grade real estate operating system MVP built in Next.js.

## What this demonstrates

This MVP is organized around one product thesis:

Operations -> Intelligence -> Capital

It connects:

- Deal intake and underwriting
- Asset operations across residential and commercial assets
- Investor visibility
- Lender-ready refinance output

The seeded experience shows a closed-loop flow from deal pipeline into live assets, then from live asset performance into investor and lender surfaces.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Prisma schema targeting PostgreSQL
- Recharts for portfolio and pipeline visuals

## Main modules

- Portfolio Intelligence Core: live NOI, occupancy, rent roll quality, capex exposure, lease risk, asset scoring
- Deal Engine: seeded pipeline plus interactive underwriting studio for residential and commercial deals
- Asset Operations Layer: rent roll, maintenance, turnover, capex, vendors, activity feed, CSV import control room
- Investor Experience Layer: read-only investor accounts, commitments, distributions, visible assets
- Lender-Ready Mode: compliance checklist, DSCR snapshot, live lender links, printable lender pack export

## Demo roles

- Admin
- Asset Manager
- Investor
- Lender Viewer

Use the role switcher in the sidebar, or append `?as=admin`, `?as=asset-manager`, `?as=investor`, or `?as=lender-viewer` to any route.

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

3. Open the main flows:

- `/portfolio`
- `/deals`
- `/assets`
- `/investors`
- `/documents`
- `/lender-ready`

## Prisma

The repository includes a PostgreSQL-oriented Prisma schema in [prisma/schema.prisma](/workspaces/Trionfo-Property-OS/prisma/schema.prisma).

This MVP currently runs from seeded in-repo demo data so the full experience is evaluable without wiring persistence first. The schema is included so the data model is already structured for multi-tenant expansion.

## Lender-ready export

- Live lender links are available from the Lender-Ready screen
- Signed document access is exposed via tokenized document routes
- Printable lender packs are available at `/lender-pack/[assetId]` and can be saved as PDF from the browser print dialog

## CSV imports

The asset operations surface includes an import control room with:

- CSV paste-in workflow
- Column mapping UI
- Validation against required fields
- Accepted vs rejected row reporting

## Important note

This repo was scaffolded manually inside the current workspace because terminal-based package scaffolding was unavailable during implementation. The application structure, routes, schema, and components are in place, but dependencies still need to be installed locally before running the app.