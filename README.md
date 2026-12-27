# Kirubakaran Srinivasan — Portfolio

Personal portfolio for **Kirubakaran Srinivasan** (Group Engineering Manager · Enterprise Architecture & AI), built with **Nuxt 4** and **Tailwind CSS v4** and deployed statically to **GitHub Pages** via **GitHub Actions**.

## Six Interfaces Over One Dataset

All content lives in `content/` (`profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`, `index.ts`) and powers six distinct views:

| Route       | Interface     | Description                                                                                                                    |
| ----------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/`         | Portfolio     | Standard scrollable portfolio with About, Skills, Experience, Projects, and Contact                                            |
| `/console`  | Control Plane | Career modeled as platform resources — Deployments, Repositories, Node Pools, Credentials, and Endpoints                       |
| `/cloud`    | Multi-Cloud   | Career highlights filtered per cloud vendor (AWS, Microsoft Azure, Google Cloud)                                               |
| `/agent`    | Agent         | Scripted tool-call trace visualising how answers are assembled from `content/`                                                 |
| `/ide`      | Editor        | Career data rendered as source files (`about.md`, `experience.yaml`, `skills.tf`, `projects.json`) with an integrated terminal |
| `/terminal` | Terminal      | Interactive shell (`ks help`, `ks whoami`, `ks get deploy`, `ks describe`, `\| grep`) with tab completion and history          |
| `/modes`    | Chooser       | All six interfaces side by side with `1`–`6` keyboard shortcuts                                                                |

## Local Development

```bash
npm ci
npm run dev
```

## Testing & Static Build

```bash
npm run test
npm run test:coverage
NUXT_APP_BASE_URL=/profile/ npm run generate
```

## Deployment

Pushes to `main` trigger [`.github/workflows/deploy_pages.yml`](.github/workflows/deploy_pages.yml), which runs the test suite, builds the static site with `NUXT_APP_BASE_URL=/profile/`, and deploys to GitHub Pages at `https://kirubAI6006.github.io/profile/`.

## License & Attribution

Licensed under the [MIT License](LICENSE). Multi-interface Nuxt 4 portfolio architecture adapted from [mchittineni/mchittineni-portfolio](https://github.com/mchittineni/mchittineni-portfolio) (MIT License, Copyright © 2026 Manideep Chittineni).
