# Chavez Poon’s Personal Website

This is the source repository for Chavez Poon's bilingual personal website, built with Hugo. It contains biography, writing, portfolio, and gallery content in English and Hong Kong Traditional Chinese. The English site is configured at the repository root, and the Traditional Chinese edition is in `zh-hk/`.

The live website is hosted on [Cloudflare Pages](https://www.chavezpoon.com/). The [GitHub repository](https://github.com/poonchavez/website) mirrors the generated static site and this README, not the Hugo source. Building the project puts both language editions in `out/` (with Chinese pages in `out/zh-hk/`); the combined deployment command publishes that output to Cloudflare Pages and syncs it and this README to the GitHub mirror.

## Deployment buttons

[![GitHub Pages settings](https://img.shields.io/badge/GitHub%20Pages-Open%20settings-24292f?logo=github)](https://github.com/poonchavez/website/settings/pages)

The GitHub Pages button opens optional Pages settings for the built-file mirror. Cloudflare Pages remains the live host.

## Requirements

- Node.js 22 or later
- Hugo 0.168.0

Install dependencies and run the English site locally:

```sh
npm ci
npm run dev
```

Open <http://localhost:1313/>. Run `npm run dev:zh-hk` to preview the Chinese edition at <http://localhost:1313/zh-hk/>.

Build both editions with:

```sh
npm run build
```

The deployable static site is `out/`. English pages are at its root and the Chinese pages are in `out/zh-hk/`. English content is in `content/`; Chinese content, layouts, and styles are in `zh-hk/`.

## Choose a hosting platform

Each option below can publish the same English and Chinese sites. The Hugo configuration uses `https://www.chavezpoon.com/` as its canonical base URL, and the templates use root-relative paths. For another host, attach a custom domain at the site root or update both Hugo configurations and templates for that host’s URL structure.

### GitHub Pages

There are two ways to publish with GitHub Pages:

1. **Build from source with GitHub Actions.** If the Hugo source and `.github/workflows/deploy.yml` workflow are in a GitHub repository, the workflow builds both sites and deploys `out/` when `main` is pushed. In that repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. **Publish the static mirror.** The Cloudflare deploy script also mirrors the finished `out/` files to [`poonchavez/website`](https://github.com/poonchavez/website). To use that repository as a GitHub Pages source, open its **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/(root)`. It contains the built files rather than the Hugo source.

The workflow preserves `public/CNAME` in the build output for the `www.chavezpoon.com` custom domain. See Hugo’s [GitHub Pages guide](https://gohugo.io/host-and-deploy/deploy-to-github-pages/) and [GitHub Pages documentation](https://docs.github.com/en/pages).

### Netlify

Import the source repository in Netlify and use the repository root as the base directory. These settings build both language editions:

- **Build command:** `npm ci && npm run build`
- **Publish directory:** `out`
- **Environment:** `HUGO_VERSION=0.168.0`, `NODE_VERSION=22`

Alternatively, add `netlify.toml` at the repository root:

```toml
[build]
  command = "npm ci && npm run build"
  publish = "out"

[build.environment]
  HUGO_VERSION = "0.168.0"
  NODE_VERSION = "22"
```

Connect a Git provider in Netlify to rebuild on each push. See [Netlify’s Hugo guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/hugo/) and Hugo’s [Netlify guide](https://gohugo.io/host-and-deploy/deploy-to-netlify/).

### Vercel

Import the source repository in Vercel and set the project root to the repository root. Use these build settings:

- **Framework preset:** Hugo
- **Install command:** `npm ci`
- **Build command:** `npm run build`
- **Output directory:** `out`
- **Node.js version:** 22
- **Environment variable:** `HUGO_VERSION=0.168.0`

The same settings can be recorded in `vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "hugo",
  "installCommand": "npm ci",
  "buildCommand": "npm run build",
  "outputDirectory": "out"
}
```

Add `HUGO_VERSION=0.168.0` in the Vercel project’s **Settings → Environment Variables**. Vercel deploys connected Git branches automatically. See Vercel’s [build configuration guide](https://vercel.com/docs/builds/configure-a-build) and [Hugo framework page](https://vercel.com/docs/frameworks/more-frameworks#hugo).

## Deploy to Cloudflare Pages and GitHub from the terminal

The combined deployment builds both language editions, deploys the generated `out/` directory to Cloudflare Pages with Wrangler, then syncs the same files to the `main` branch of [`poonchavez/website`](https://github.com/poonchavez/website).

### One-time setup

Install the prerequisites:

- Node.js 22 or later (includes npm)
- Hugo 0.168.0
- Git
- Access to the Cloudflare account and Pages project, and write access to `poonchavez/website`

From the repository root, install project dependencies and authenticate Wrangler:

```sh
npm ci
npx wrangler login
npx wrangler whoami
```

Complete the browser authorization when Wrangler opens it. Confirm the account has an existing Pages project named `poonlonghei`; this is the default target. If you use another project, set `CLOUDFLARE_PAGES_PROJECT` when running the deploy command.

On the first deployment, the script asks for a [fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) in a hidden terminal prompt. Restrict it to the `poonchavez/website` repository and grant **Contents: Read and write** permission. The script saves the accepted token in macOS Keychain for future runs. Never commit or share the token.

### Deploy both destinations

Run this from the repository root:

```sh
npm run deploy:cloudflare
```

To override the default Cloudflare Pages project:

```sh
CLOUDFLARE_PAGES_PROJECT=your-project-name npm run deploy:cloudflare
```

The script builds both editions, runs Wrangler's Pages deployment, then pushes the generated site and this README to GitHub if the mirror differs. Each GitHub deployment commit gets an automatically generated message summarizing added, updated, or removed pages, assets, and other site files. If the mirror already matches, no GitHub commit is created. If Cloudflare succeeds but the GitHub sync fails, the script reports the partial failure; rerun the command to retry the GitHub sync. The VS Code shortcut **⌘⇧B** runs this same combined task.

Running `wrangler pages deploy` by itself updates Cloudflare only. For a Cloudflare-only deployment after building, use:

```sh
npm run build
npx wrangler pages deploy out --project-name poonlonghei
```

Use `npm run deploy:cloudflare` when you want both Cloudflare Pages and the GitHub mirror updated together.

## Content locations

- English pages: `content/pages/`
- English blog posts: `content/blog/`
- English portfolio projects: `content/portfolio/`
- English articles index: `content/articles/`
- Chinese site: `zh-hk/content/`, `zh-hk/layouts/`, and `zh-hk/static/`
- Generated output: `out/` (ignored by Git)
