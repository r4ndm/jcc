# JCC – Jawa Computer Company: Angular App

## Project Overview
A Star Wars-themed Angular v20 web application for a fictitious computer hardware store run by Jawas in Mos Eisley. The company (JCC – Jawa Computer Company) sells scavenged/stolen computers online with tongue-in-cheek Star Wars humor. Products are described as inferior, of dubious origin, with Jawas as unreliable sellers.

## Tech Stack
- **Angular v20 LTS** — standalone components, no NgModule
- **Bootstrap** — layout/grid utilities; custom JCC theme overrides
- **pnpm** — package manager (use pnpm, never npm or yarn)
- **CSS** — component-scoped + global styles (plain CSS, no SCSS/SASS)
- **Angular Router** — lazy-loaded routes with `loadComponent`
- **Angular Signals** — cart state, computed values, signal inputs/outputs
- **httpResource()** — catalog JSON data loading
- **Angular Reactive Forms** — contact page form

## Project Structure
```
./
├── artifacts/
│   ├── jcc-wireframe-4.html     ← Design reference: all CSS, HTML, SVGs, copy text
│   └── files/
│       ├── catalog.json         ← 9 products, 5 categories (source of truth for data)
│       └── *.svg                ← 9 product SVG images
├── jcc-app/                     ← Angular front-end
│   └── src/
│       ├── assets/
│       │   ├── images/          ← SVGs copied from artifacts/files/
│       │   └── data/
│       │       └── catalog.json ← Copied from artifacts/files/catalog.json
│       ├── app/
│       │   ├── core/
│       │   │   ├── models/      ← product.model.ts, cart-item.model.ts
│       │   │   └── services/    ← catalog.service.ts, cart.service.ts
│       │   ├── shared/components/
│       │   │   ├── product-card/
│       │   │   └── footer/
│       │   ├── layout/navbar/
│       │   └── features/
│       │       ├── home/
│       │       ├── catalog/
│       │       │   ├── catalog-sidebar/
│       │       │   └── catalog-grid/
│       │       ├── contact/
│       │       ├── cart/
│       │       └── testimonials/
│       ├── styles.css            ← CSS vars, Google Fonts, global classes
│       └── index.html            ← Google Fonts link tags
└── jcc-server/                  ← API server (to be implemented)
```

## Routes
| Path | Component | Description |
|---|---|---|
| `/` | HomeComponent | Hero, featured products, stats, trust banner |
| `/catalog` | CatalogComponent | All 9 products, sidebar filters, sort |
| `/contact` | ContactComponent | Two-column layout + reactive form |
| `/cart` | CartComponent | Cart items, qty controls, order summary |
| `/testimonials` | TestimonialsComponent | 5 coerced Star Wars character testimonials |

## Design / Theming
All design reference is in `artifacts/jcc-wireframe-4.html`. Key theme values:
- **Fonts:** Orbitron (headings), Rajdhani (body), Share Tech Mono (mono/labels)
- **Colors:** `--accent: #ff9500`, `--accent2: #ffcc00`, `--dark: #0d0a05`, `--text: #e8d09a`
- **Aesthetic:** Dark Tatooine desert, sand/amber palette, scanline overlay on `body::before`
- Bootstrap is used for utility classes but the custom palette fully overrides Bootstrap's defaults

## Angular Coding Standards
- **Always use `inject()`** for dependency injection, never constructor parameters
- **`input()` / `input.required<T>()`** for component inputs (signal-based)
- **`output<T>()`** for component outputs
- **`ChangeDetectionStrategy.OnPush`** on all components
- **`templateUrl`** for all component views — always external `.html` files, never inline `template`
- **`styleUrl`** for all component styles — always external `.css` files, never inline `styles`
- **`@if`, `@for`, `@switch`** new control flow syntax — never `*ngIf`, `*ngFor`
- **`computed()`** for derived state
- **`signal()`** for writable state in services
- **`httpResource<T>(url)`** for HTTP data loading
- **Lazy routing:** all feature components use `loadComponent: () => import(...)`
- **`withComponentInputBinding()`** in `provideRouter()` to bind query params to inputs

## Key Services
**CatalogService** (`core/services/catalog.service.ts`):
- Loads `/assets/data/catalog.json` via `httpResource()`
- Exposes `products`, `categories`, `isLoading` as signals
- `getFeatured()` returns a computed signal of featured products

**CartService** (`core/services/cart.service.ts`):
- `signal<CartItem[]>` for cart items
- `itemCount` and `subtotal` as computed signals
- Methods: `addToCart()`, `updateQuantity()`, `removeFromCart()`, `clearCart()`

## Product Data
9 products across 5 categories (from `catalog.json`):
- **Laptops:** Sandcrawler Pro X, TechPad Ultra Slim, + 1 more
- **Desktops:** R2-Series Desktop
- **Workstations:** Tatooine Tough Workstation, Battle Station Gaming Rig
- **Parts:** Droid Brain Upgrade Kit, Hyperdrive SSD 2TB, Coruscant Connect Router
- **Bundles:** Moisture Farm Starter Pack

Featured products (home page heroes): JCC-0001, JCC-0002, JCC-0003

## Build Plan
### Phases
1. **Project Setup** — `ng new`, pnpm install Bootstrap, generate all components/services
2. **Models & Services** — TypeScript interfaces, CatalogService, CartService, app config
3. **Navbar** — Sticky toolbar, router links, dropdown, cart badge
4. **Home Page** — Hero, stats, 3 featured products, trust banner, footer
5. **Catalog Page** — Sidebar filters, 9-product grid, sort
6. **Cart Page** — Items list, qty controls, order summary with Hutt Tax
7. **Contact Page** — Reactive form with validation
8. **Testimonials** — 5 coerced-review cards with inline SVG illustrations
9. **Responsive Polish** — Media queries at 768px and 480px

## Commands
```bash
# From ./jcc-app/
pnpm start          # ng serve
pnpm build          # ng build

# Generate (run from jcc-app/)
ng generate component features/example --standalone --skip-tests
ng generate service core/services/example --skip-tests

# From ./jcc-server/  (commands TBD once server is implemented)
```

## Content Tone
- Jawas pretending to be reputable, but dishonesty and inferior products show through
- Products have warnings about dubious origins, pre-installed spyware, sand ingress, etc.
- Customer testimonials are clearly written under duress
- Edgy, funny Star Wars humor — specs like "warranty: void (outer rim)", "previous owner may be looking for this"
