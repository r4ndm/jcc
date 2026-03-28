# JCC – Jawa Computer Company

A Star Wars-themed Angular web app for a fictitious computer hardware store run by Jawas in Mos Eisley. Products are scavenged, of dubious origin, and sold by unreliable merchants. Customer testimonials are clearly written under duress.

## Tech Stack

- **Angular v20** — standalone components, signals, lazy routing
- **Bootstrap** — layout utilities with a custom dark Tatooine theme
- **pnpm** — package manager

## Features

- Product catalog with category filtering and sort
- Shopping cart with quantity controls and Hutt Tax
- Contact form with validation
- Coerced customer testimonials

## Getting Started

```bash
cd jcc-app
pnpm install
pnpm start
```

App runs at `http://localhost:4200`.

## Project Structure

```
artifacts/       # Design reference, product SVGs, catalog data
jcc-app/         # Angular frontend
jcc-server/      # API server (TBD)
```
