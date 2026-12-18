# Traditional Chinese Website

This directory contains the Hong Kong Traditional Chinese edition of Chavez Poon's personal website. It is published at <https://www.chavezpoon.com/zh-hk/> and is built as a separate Hugo site from the English edition at the repository root.

The site introduces Chavez's background, research interests, education, and work experience. It also features his church and community service, memberships, articles, liturgical research publications, and contact information. The media gallery is organized into four collections: liturgical life, friends, personal photos, and behind-the-scenes moments. Visitors can switch to the English edition from the site navigation.

## Structure

- `content/` contains the Chinese page content.
- `layouts/` contains the Hugo templates for the homepage and shared site layout, including the header and footer.
- `static/` contains stylesheets, scripts, photos, and other static assets.
- `hugo.toml` configures the site's Traditional Chinese locale, metadata, and Hugo directories.

## Local preview

From the repository root, install the project dependencies if needed and run:

```sh
npm ci
npm run dev:zh-hk
```

Open <http://localhost:1313/zh-hk/> to preview the site. To build both language editions for deployment, run `npm run build` from the repository root.
