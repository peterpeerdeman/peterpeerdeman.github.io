# Hashbang

Source for [hashbang.nl](https://hashbang.nl): Peter Peerdeman's blog about
development, devops, home automation and whatever else is on the bench.

A static site built with [Zola](https://www.getzola.org) (a single binary, no
npm), styled with Tailwind, deployed on Netlify.

## Acknowledgements

The design comes from **[timlrx/tailwind-nextjs-starter-blog](https://github.com/timlrx/tailwind-nextjs-starter-blog)**
by [Timothy Lin](https://github.com/timlrx). This site ran on that template (Next.js) until December 2026.
The Zola templates in `templates/` reproduce its markup and Tailwind classes. The template is MIT licensed,
and the original [LICENSE](LICENSE) is kept unchanged.

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| Zola | 0.23.6 | [Release binary](https://github.com/getzola/zola/releases); pinned in `netlify.toml` |
| Tailwind CLI | 4.1.x | Only when you change classes in templates; [standalone binary](https://github.com/tailwindlabs/tailwindcss/releases), no npm |

## Getting started

```bash
zola serve        # http://127.0.0.1:1111, live reload
zola build        # writes public/
zola check        # build + check external links (slow)
```

## Writing a post

Posts are Markdown files in `content/blog/`. The filename becomes the slug, so
`content/blog/some-post-title.md` publishes to `/blog/some-post-title/`.

```markdown
---
title: "E-ink domotics dashboard using Home Assistant, puppet and FBInk on a Kobo Clara"
date: "2026-09-05"
description: "Optional, used in lists, feeds and meta tags"
taxonomies:
  tags: [iot, homeassistant, eink, domotics]
extra:
  category: internetofthings
  images: [/assets/images/2026-09-05-kobo-clara-dashboard.jpg]
  pinned: false    # true = card on the home page
---

Body copy starts here.
```

- **`draft: true`** keeps a post out of the production build. `zola serve --drafts` shows it locally, and PR deploy
  previews on Netlify build with `--drafts`, so a draft can be reviewed there before it's published.
- **Images** live in `static/assets/images/`, named by post date, and are referenced as `/assets/images/...`.
- **Cross-links** use Zola's internal links, which are checked at build time:
  `[the wifi stick mod](@/blog/growatt-wifi-stick-modification-to-make-uart-work-with-esp-home.md)`.
  A typo fails the build instead of shipping a 404.
- **Videos**: `{{ <video id="mj850EuHQHs" provider="youtube" /> }}` (or `provider="vimeo"`).
- **`{{` and `{%` in posts**: Zola runs its template engine over post content, so wrap code that contains
  them (Ansible, GitHub Actions, Jinja…) in `{% raw %}` … `{% endraw %}`. The build fails loudly if you forget.
- **`_drafts/`** holds pieces queued for publication and **`_archive/`** finished writing that isn't queued
  (see [`_archive/README.md`](_archive/README.md)). Neither is built.

## Styling

`css/tailwind.css` is the Tailwind entrypoint (theme, prose tweaks, fonts). The compiled
`static/css/site.css` is **committed**, so Netlify doesn't need Tailwind. When you use a Tailwind
class in `templates/` that wasn't used before, regenerate it:

```bash
tailwindcss -i css/tailwind.css -o static/css/site.css --minify
```

## Project layout

```
config.toml     Site settings: title, URL, author, analytics id, giscus, feeds, taxonomies
content/
  blog/         The posts, one Markdown file each (+ _index.md: listing settings)
  about.md, projects.md, privacy.md, terms.md
data/projects.toml  Cards on /projects
templates/      Tera templates (base, page, listings, tags, feed, sitemap) and components.html
css/            Tailwind entrypoint + self-hosted font faces
static/         Served from the site root: assets/, static/ (favicons, images), fonts/, css/, js/, _redirects
netlify.toml    Build command, Zola version, security headers (CSP)
_drafts/, _archive/  Not built
```

## URLs, feeds and comments

- Posts are at `/blog/<slug>/`. The Next.js site served them without the trailing slash; Netlify 301s
  those old URLs to the slash version, and every page has a canonical URL with the slash.
- `feed.xml` and `/tags/<tag>/feed.xml`: item GUIDs are still the slashless URL, so feed readers didn't
  see the posts as new after the migration. Keep it that way (`templates/feed.xml`).
- giscus comments use `mapping: specific` with the old pathname (`blog/<slug>`) as the term, so the
  existing GitHub Discussions stay attached. Don't switch it back to `pathname`.

## Deployment

Netlify builds every push to `main` (see `netlify.toml`); pull requests get a deploy preview. Netlify passes
the URL of each deploy as `--base-url`, so previews link to themselves; `config.toml`'s `base_url` is only the
default for local builds. Asset URLs (CSS/JS) are root-relative.
There are no functions, no environment variables and no secrets.

## License

The template design is MIT © Timothy Lin (see [LICENSE](LICENSE)). Blog post content under
`content/` is © Peter Peerdeman.
