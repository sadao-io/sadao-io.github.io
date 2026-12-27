# sadao.io

The website for Sadao's apps: a home page that lists them, and for each app a page, a support page and a privacy policy, in
English and in Thai (under `/th/`). It's built with Jekyll and made for GitHub Pages, with no other dependencies.

## Add an app

1. Add it to `_data/products.yml`, copying KBEasyReach's entry. Without `app_store`, the site says "Coming soon to the App Store".
2. Copy the folders `kbeasyreach/` and `th/kbeasyreach/` to the new app's `id`, change `product:` at the top of each page, and
   write its support page and privacy policy.
3. Put its pictures in the English folder: `icon.png` and `icon-dark.png` (640 px), a 3:2 picture for each language that
   shows when a link is shared (`art`, 1920 px wide), and four screenshots (760 px wide).
4. If the app can be shown working in a browser, its page can show that: put it in `_includes` and name the file as its `demo`. KBEasyReach's is
   `keyboard.html`, with `assets/keyboard.js`.
5. If it has a film, add `film` with its file (H.264, 1600 px wide, under 20 MB), cover picture and length. It plays on the page.

The home page is a list with one small row per app, in the order of `_data/products.yml`.

The design is black, white and grey, and compact. Copy states facts, with no slogans. Colour comes only from the apps.

The home page, the privacy page and the links between them follow from `_data/products.yml`. The words in the layouts are in
`_data/text.yml`.

## Preview

    ruby -e "load Gem.bin_path('jekyll','jekyll')" serve --port 4123

Then open http://localhost:4123.
