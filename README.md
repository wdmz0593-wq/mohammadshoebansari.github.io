# mohammadshoebansari.github.io

Personal academic website and research blog – Climate Risks

**Site:** https://wdmz0593-wq.github.io/mohammadshoebansari.github.io/

Built with [Jekyll](https://jekyllrb.com/) and hosted on GitHub Pages.

## Structure

```
_config.yml        site settings, profile, links, PhD details
index.md           home page
_pages/            about, research, publications, presentations, blog, contact
_posts/            blog posts (YYYY-MM-DD-title.md)
_drafts/           unpublished drafts and post template
_data/             interests, education, experience, publications, presentations, navigation
_layouts/          page templates
_includes/         shared components
_sass/             styles
assets/            css, js, images, files
```

## Content

| Content | File |
|---|---|
| Profile, links, PhD details | `_config.yml` |
| Home page text | `index.md` |
| About / Research pages | `_pages/about.md`, `_pages/research.md` |
| Education, experience | `_data/education.yml`, `_data/experience.yml` |
| Research interests | `_data/interests.yml` |
| Publications | `_data/publications.yml` |
| Presentations | `_data/presentations.yml` |
| Menu | `_data/navigation.yml` |
| Colours, fonts | `_sass/_variables.scss` |

Placeholders are controlled by `show_placeholders` in `_config.yml`.

## Blog posts

New posts go in `_posts/` as `YYYY-MM-DD-title.md`:

```yaml
---
title: "Post title"
categories: [Flood Modelling]
description: "Short summary."
math: true
---
```

Equations use `$$ ... $$` (MathJax). Figures:

```
{% include figure.html src="/assets/images/blog/figure.png" alt="..." caption="..." number="1" %}
```

Template: `_drafts/post-template.md`.

## Publications and presentations

Entries are added to `_data/publications.yml` (`type`: `journal`, `paper`, `conference`) and `_data/presentations.yml` (`type`: `talk`, `poster`, `seminar`), newest first. Field examples are in the comments at the top of each file.

## Local preview

```bash
bundle install
bundle exec jekyll serve
```
