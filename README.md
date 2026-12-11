# vnhercules.github.io

My personal website, live at **https://vnhercules.github.io**.

It's plain HTML and CSS (plus one tiny script) with no build step, hosted on GitHub Pages from the `main` branch root.

- `index.html`: the page
- `style/style.css`: all styles (colors are CSS variables at the top: a warm light theme and a dark theme that follows the visitor's device setting)
- `js/theme.js`: the light/dark toggle in the header; remembers the choice in `localStorage`. Without it the site still follows the device setting
- `404.html`: not-found page
- `fonts/`: self-hosted Atkinson Hyperlegible (woff2, Latin subset) and its licence, `OFL.txt`
- `og-image.png`: link-preview image for social sites

**Self-contained by design:** the site makes no third-party requests. There are no trackers, analytics, cookies, external scripts, external fonts or CDNs. A Content-Security-Policy in each page's `<head>` only allows same-origin scripts, styles and fonts and the inline favicon, so anything external that gets added by mistake is blocked by the browser. GitHub Pages can't set custom HTTP headers, which is why the policy lives in a `<meta>` tag; that also means protection against the site being embedded in other pages (`frame-ancestors`) isn't available here.

**To update:** edit, commit, and push to `main`. The site is live about a minute later.
**To preview locally:** run `python -m http.server 8000`, then open http://localhost:8000.
