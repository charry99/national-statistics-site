# Bharat in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/charry99/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/charry99/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

India's national statistics in one static site: population, economy, all 28 states and 8 union territories, languages, health and education — every figure labelled with its source and year (Census of India 2011, UN WPP 2024, World Bank 2024–2025).

Sections: Overview · People · Economy · States (searchable, sortable table) · Languages · Health & Education. Hand-rolled SVG charts with tooltips, dark/light theme, phone layout. No framework, no network requests — all data is baked into `app/data.js`.

## Run it

Serve the `app/` folder with any static file server, then open it in a desktop or phone browser:

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

To hand the entry in the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
