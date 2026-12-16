# İftarVaktim

Ad-free iftar, sahur and prayer times for all 81 provinces and 973 districts of Türkiye.
Live at https://www.iftarvaktim.com

## How it works

- Times are the official tables published by Diyanet İşleri Başkanlığı. Nothing is calculated.
- `scripts/fetch-diyanet.js` downloads a yearly snapshot into `data/diyanet`; a GitHub Actions job refreshes it monthly.
- Pages are statically generated (Next.js Pages Router) and regenerated hourly, so the HTML always carries today's times.
- `/rehber` holds the guide articles.

## Commands

```bash
npm run dev                 # local development
npm run build               # production build (also regenerates public/sitemap.xml)
npm run lint
npm run vakitleri-guncelle  # re-download the Diyanet snapshot
```

The season year shown in titles lives in `src/config.ts`.
