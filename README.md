# Chavez Poon’s Personal Website

This repository contains the Hugo source for the English website and Hong Kong Traditional Chinese edition. The English site is configured at the repository root; the Chinese site is in `zh-hk/`. `npm run build` places both sites in `out/`, with the Chinese edition under `out/zh-hk/`.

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

Each option below builds the same English and Chinese sites from this source repository. The Hugo configuration uses `https://www.chavezpoon.com/` as its canonical base URL, and the templates use root-relative paths. For another host, attach a custom domain at the site root or update both Hugo configurations and templates for that host’s URL structure. GitLab project sites served under a repository subpath need particular care.

### GitHub Pages

There are two ways to publish with GitHub Pages:

1. **Build from source with GitHub Actions.** The existing `.github/workflows/deploy.yml` workflow builds both sites and deploys `out/` when `main` is pushed to a GitHub repository. In that repository, open **Settings → Pages** and set the source to **GitHub Actions**. This runs only for commits pushed to GitHub; this working copy’s source remote is GitLab.
2. **Publish the static mirror.** The Cloudflare deploy script also mirrors the finished `out/` files to [`poonchavez/website`](https://github.com/poonchavez/website). To use that repository as a GitHub Pages source, open its **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/(root)`. It contains the built files rather than the Hugo source.

The workflow preserves `public/CNAME` in the build output for the `www.chavezpoon.com` custom domain. See Hugo’s [GitHub Pages guide](https://gohugo.io/host-and-deploy/deploy-to-github-pages/) and [GitHub Pages documentation](https://docs.github.com/en/pages).

### GitLab Pages

The source repository is on GitLab. Add a `.gitlab-ci.yml` file at its root to build and publish on each push to the default branch:

```yaml
image: hugomods/hugo:node-0.168.0

stages:
  - deploy

deploy-site:
  stage: deploy
  script:
    - npm ci
    - npm run build
  pages:
    publish: out
  artifacts:
    paths:
      - out
  rules:
    - if: '$CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH'
```

The image provides the pinned Hugo version and Node/npm needed by the build. Commit the file and push to the default branch; follow the pipeline under **Build → Pipelines** and the site under **Deploy → Pages**. See Hugo’s [GitLab Pages guide](https://gohugo.io/host-and-deploy/deploy-to-gitlab-pages/) and GitLab’s [Pages CI configuration](https://docs.gitlab.com/ci/yaml/#pages).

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

## Cloudflare Pages and GitHub mirror

The combined deploy command builds both editions, deploys `out/` to Cloudflare Pages, then pushes that same output to [`poonchavez/website`](https://github.com/poonchavez/website):

```sh
npm ci
npm run deploy:cloudflare
```

The VS Code shortcut **⌘⇧B** runs this same task. Set `CLOUDFLARE_PAGES_PROJECT` to the Pages project name if running the npm command outside VS Code. On the first run, the script asks for a GitHub token with **Contents: Read and write** access to `poonchavez/website`; it stores an accepted token in macOS Keychain for subsequent deploys. Do not commit or share the token. If the Cloudflare deployment succeeds but the GitHub push fails, the script reports the partial failure; run the deploy command again to retry.

The deployment uses Wrangler’s Pages deploy command. Running a separate Cloudflare dashboard deployment or `wrangler pages deploy` command does not run the GitHub mirror step. Use `npm run deploy:cloudflare` (or **⌘⇧B**) when both destinations should be updated.

## Content locations

- English pages: `content/pages/`
- English blog posts: `content/blog/`
- English portfolio projects: `content/portfolio/`
- English articles index: `content/articles/`
- Chinese site: `zh-hk/content/`, `zh-hk/layouts/`, and `zh-hk/static/`
- Generated output: `out/` (ignored by Git)
