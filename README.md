# Real Jokes Clothing Rehaul

A responsive frontend concept for Real Jokes Clothing, a Filipino streetwear brand. This project reworks the storefront into a React single-page application with a clearer brand introduction, product discovery, company background, and contact information.

This is an educational frontend project. It is not affiliated with or operated by Real Jokes Clothing. It does not process real purchases or send contact form submissions.

## Business background

Real Jokes Clothing is a Filipino clothing line owned by Joseph Martin Cagasan, known as Sinio, a battle emcee in the FlipTop Battle League. The official store also credits Princess Marvie Sarmiento-Cagasan with managing the clothing line. Its catalog includes graphic T-shirts, hoodies, headwear, footwear, accessories, and other streetwear. The official website lists a main office and store in Dau, Mabalacat City, Pampanga.

The public pages reviewed for this project identify the owner and describe the product range, but do not provide a verified founding date or a detailed startup timeline. This README therefore summarizes the brand's public background without inventing dates or milestones.

## Why the current website needs improvement

The current store is useful for browsing its large catalog, but the first visit is strongly catalog-first. Category links, cart and account controls, and a long product list compete for attention before visitors see much about the brand, its people, or its store. Brand and location information live on separate pages, so a new visitor has to navigate away to understand who is behind the clothing line.

This rehaul improves that first visit by:

- Giving the brand a clear landing page with a direct path into the collection.
- Reusing product cards and consistent navigation across the storefront.
- Adding category filters to make the smaller demo catalog easier to scan.
- Bringing the brand background and publicly credited team into an About page.
- Making the store's public contact details easy to find on a dedicated Contact page.
- Using responsive Bootstrap grid and utility classes so the pages work on mobile and desktop.

## Pages and routes

| Route | Page | Purpose and behavior |
| --- | --- | --- |
| `/` | Home | Introduces the brand, highlights selected products, links to the story, and offers category entry points. |
| `/shop` | Shop | Shows a representative product selection, filters by category, and supports demo add-to-bag interactions. |
| `/about` | About | Summarizes the brand's public background, credits its owner and manager, and links to the source pages. |
| `/contact` | Contact | Shows published store hours, address, email, phone, directions, and a frontend-only contact form. |

Internal navigation uses React Router links. Changing between routes does not reload the page. The bag count is held in application state and resets when the browser page is refreshed.

## Technology and implementation

- React 19 with JavaScript and JSX. TypeScript is not used.
- Vite provides the development server and production build.
- React Router handles client-side routes.
- Bootstrap and Bootswatch Lux provide CSS styles and utility classes.
- Navigation, footer, product cards, and page sections are custom React components. The project does not use React Bootstrap components or another component library.
- Responsive layout rules and project-specific styling live alongside the relevant page or shared component.

## Run on Windows or macOS

Install a current Node.js LTS release and Git. Clone the repository, then open a terminal in the project directory.

```bash
git clone https://github.com/Pranz01/realjokesclothingredesign.git real-jokes-clothing
cd real-jokes-clothing
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

These commands work in macOS Terminal, Windows Command Prompt, and PowerShell. If PowerShell blocks the `npm.ps1` script because of its execution policy, use the Windows command shim:

```powershell
npm.cmd install
npm.cmd run dev
```

To create a production build and run the local preview:

```bash
npm run build
npm run preview
```

The project uses the committed `package-lock.json` so `npm install` can restore its dependencies on a clean checkout.

## Project structure

```text
src/
  components/       Shared navigation, footer, and product card
  data/             Demo product, brand, and contact information
  pages/            Home, Shop, About, and Contact screens
  App.jsx           SPA routes and shared bag state
  index.css         Global base styles
  main.jsx          React entry point and CSS imports
```

## Demo content and limitations

- Product names, example prices, and photographs are based on a small selection visible in the official store. Prices and stock may change; use the live store for current product information.
- Product images are served directly from the official Real Jokes Clothing image CDN and require an internet connection.
- Adding a product updates a frontend-only bag count. There is no cart persistence, inventory service, checkout, or payment processing.
- The Contact form demonstrates required-field validation and a local confirmation state. It does not send or store the form data. Use the published email address for real inquiries.
- The About and Contact screens use public business information and link back to the sources. Confirm details with the business before using this concept commercially.

## Sources and client reference

- Client's current website: [https://realjokesclothing.com/](https://realjokesclothing.com/)
- Official product collection: [https://realjokesclothing.com/collections/all](https://realjokesclothing.com/collections/all)
- Official main office and store: [https://realjokesclothing.com/pages/rjc-main-office-and-store](https://realjokesclothing.com/pages/rjc-main-office-and-store)
- Official partner stores: [https://realjokesclothing.com/pages/partner-stores](https://realjokesclothing.com/pages/partner-stores)
- FlipTop Battle League profile for Sinio: [https://www.fliptop.com.ph/emcees/sinio](https://www.fliptop.com.ph/emcees/sinio)
