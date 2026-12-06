# BM Associates website

This is a static HTML, CSS and JavaScript website prepared for BM Associates.

## Files
- `index.html` — website content and page structure
- `styles.css` — responsive design
- `script.js` — mobile navigation and Completed/Ongoing project tabs
- `assets/` — supplied logo and two completed-project photographs

## Image handling
The supplied logo and project photographs were copied into `assets/` without editing or re-encoding. The project gallery uses `object-fit: contain` so the complete photographs remain visible rather than being cropped.

## Preview locally
Open `index.html` in a modern browser.

## Publish free with Cloudflare Pages
1. Create a free GitHub account at https://github.com/signup.
2. Create a new public repository, for example `bm-associates-website`.
3. Upload all files and the `assets` folder from this package to the repository root.
4. In Cloudflare, open Workers & Pages and create a Pages project connected to that GitHub repository.
5. For a plain HTML website, use no build command and set the output directory to `/` (the repository root), then deploy.
6. Cloudflare will provide a `*.pages.dev` address if the project name is available.

Future edits: change the relevant files in GitHub and commit the changes. Cloudflare Pages will redeploy from the connected repository.

No custom domain is included; a paid domain is optional.
