# josephinedemarco.com

The website for Josephine DeMarco's art. It's plain HTML, CSS, and JavaScript, hosted for free on GitHub Pages.

## What's in here

- `index.html`: home page (rotating featured paintings, selected works, shop, commissions form)
- `works.html`: all works
- `about.html`: about page
- `css/style.css` and `js/main.js`: shared styles and behavior (rotation, full-size view, forms)
- `images/full/` (large, for the full-size view) and `images/thumb/` (smaller, for the galleries)
- `CNAME`: tells GitHub Pages to use josephinedemarco.com

## The shop

- `shop.html`: "Browse by work" lists every painting with its products. The other headings show Printify mockups of just that product.
- `product.html`: one page for every product, filled in from `js/products.js` (sizes, prices, pictures, and the Printify product number).
- The Buy button goes to that product on shop.josephinedemarco.com, where Printify takes the order.
- If you change a price or size on Printify, change it in `js/products.js` and `shop.html` too.
- Mockup pictures load straight from Printify.

## Search

- `art/`: one page per work, so each can be found on Google and shared or pinned with its own picture.
- `sitemap.xml` lists every page for search engines. Add a line when you add a work.
