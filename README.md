# arkarlog

AhKa Log: the Burmese series 「ကိုရီးယား ပညာရေး」 (한국 교육 이야기) on Korean education, collected from Facebook.

Live site (once GitHub Pages is on): **https://hak3601.github.io/ahka_log/**

## Adding an episode

1. Copy `_templates/post-template.md` into `_posts/` and name it `YYYY-MM-DD-epNN.md`
   (date = the day it was posted on Facebook), e.g. `2026-09-14-ep01.md`. The page address becomes `/ep/ep01/`.
2. Fill in the top section: `episode:` number, `title:`, `date:`, and optionally `image:` (the cover) and `facebook:` (original post link).
3. Paste the post text under the `---` line. Line breaks, emoji headings and `---` dividers are kept.
4. Put the cover image in `assets/images/` (e.g. `ep01.jpg`).
5. Commit to `main`. GitHub Pages rebuilds the site in about a minute.

The episode list (EP 1–20 and their Korean keywords) is in `_data/episodes.yml`. An episode without a post shows as "coming soon".

## Turning on GitHub Pages (one time)

Repo **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)` → Save.

## Previewing locally (optional)

```sh
bundle install
bundle exec jekyll serve
# open http://localhost:4000/ahka_log/
```

## Where things are

| Path | What it is |
|---|---|
| `_posts/` | the episodes |
| `_data/episodes.yml` | series table of contents |
| `assets/images/` | photos |
| `_config.yml` | site title, tagline, Facebook link |
| `about.md` | About page |
| `assets/css/style.css` | colours and fonts |
