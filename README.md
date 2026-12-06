# NEXIUM website
Static site (HTML/CSS/JS). No build step.

## Before publishing
Email (nexiumlb@gmail.com) and WhatsApp (+961 3 399 627) are already set at the top of `script.js`; the visible details are in `index.html` and `404.html`.
Add a 1200x630 `og-image.png` and an `og:image` meta tag in `index.html` when you have one.

## Publish on GitHub Pages
1. Upload all files to the root of your repository.
2. Settings > Pages > Source: "Deploy from a branch" > `main` / root > Save.
3. Your site appears at `https://USERNAME.github.io/REPO/` (all links are relative, so it works there).

## Connect nexiumlb.com later (after you buy it)
1. Add a file named `CNAME` containing only `nexiumlb.com`.
2. At your registrar add A records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME record `www` to `USERNAME.github.io`.
3. Settings > Pages > Custom domain: `nexiumlb.com`, then tick "Enforce HTTPS".
No code changes needed.

## Direct form submissions
The form opens the visitor's email app or WhatsApp. For submissions straight to your inbox, add a free form service such as Formspree and point the form's `action` to it.
