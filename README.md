# josephinedemarco.com

The website for Josephine DeMarco's art. It's plain HTML, CSS, and JavaScript, hosted for free on GitHub Pages.

## What's in here

- `index.html`: home page (rotating featured paintings, selected works, shop, commissions form)
- `works.html`: all works
- `about.html`: about page
- `css/style.css` and `js/main.js`: shared styles and behavior (rotation, full-size view, forms)
- `images/full/` (large, for the full-size view) and `images/thumb/` (smaller, for the galleries)
- `CNAME`: tells GitHub Pages to use josephinedemarco.com

## Still to fill in

Search the HTML files for these and replace them:

- `YOUR_FORM_ID`: the Formspree ID for the commissions form (index.html)
- `YOUR_NEWSLETTER_ID`: the Formspree ID for the newsletter (in all three pages)
- `YOUR_SHOP`: your Etsy shop name (all three pages)
- `YOUR_HANDLE`: your Instagram handle (all three pages)
- `about.html`: the bio paragraph marked [DRAFT] and the Katonah year
- Buy a print links: each painting's button goes to shop.josephinedemarco.com until its own print page exists

## Publishing

1. Create a public repository on GitHub, for example `josephinedemarco.com`.
2. Upload everything in this folder (Add file, then Upload files). Keep the folder structure.
3. In the repository, go to Settings, then Pages. Set Source to "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. In the same Pages settings, enter `josephinedemarco.com` as the custom domain.
5. In Cloudflare, open the domain's DNS records and add:
   - Four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - A `CNAME` record for `www` pointing to `YOUR-GITHUB-USERNAME.github.io`
   - Set these to "DNS only" (grey cloud) so GitHub can issue the HTTPS certificate.
6. Back in GitHub Pages settings, once the domain check passes, tick "Enforce HTTPS".

Leave the existing Email Routing records in Cloudflare alone.
