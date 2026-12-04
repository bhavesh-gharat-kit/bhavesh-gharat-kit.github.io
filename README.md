# Bhavesh Gharat: portfolio

Next.js 14 + Tailwind, exported as a static site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

All content lives in `lib/data.ts`. Resume PDFs are in `public/`.

## Deploy (GitHub Pages)

Pages user sites must live in a repo named exactly `<username>.github.io`.
1. Create the repo (`13jagadish10.github.io` on the 13jagadish10 account, `bhavesh-gharat-kit.github.io` on the other).
2. Push this folder to `main`.
3. Repo Settings > Pages > Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes `out/`.
