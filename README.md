# NatShop

## Deploy to Vercel

This project is a static HTML, CSS, and JavaScript website. Import the repository
into Vercel and use these project settings:

- Framework preset: Other
- Root directory: the repository root
- Build command: `npm run build` (configured in `vercel.json`)
- Output directory: `dist` (configured in `vercel.json`)
- Install command: leave empty

The build copies only the website files into `dist`, excluding the local server
and data files. The root `index.html` and `vercel.json` rewrite direct the site
root to the Signup page at `html/index.html`.

The site uses browser storage for accounts, cart, addresses, and orders. That
data stays in the visitor's browser and does not sync across devices. The
contact form opens the visitor's configured email app; the visitor must send
the message from there.

`server.js` is only for local development and is not used by the Vercel
deployment.
