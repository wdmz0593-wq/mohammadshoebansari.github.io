---
title: Research blog
permalink: /blog/
subtitle: Notes on flood risk, catastrophe modelling, extreme value statistics and climate change.
---

<nav class="blog-subnav" aria-label="Blog navigation">
  <a href="{{ '/blog/archive/' | relative_url }}">Archive</a>
  <a href="{{ '/blog/categories/' | relative_url }}">Categories</a>
  <a href="{{ '/feed.xml' | relative_url }}">RSS feed</a>
</nav>

{% if site.posts.size > 0 %}
{%- assign cats = site.categories | sort -%}
<div class="filter-bar" data-filter-bar role="group" aria-label="Filter posts by category">
  <button type="button" class="filter-btn" data-filter="all" aria-pressed="true">All</button>
  {%- for c in cats %}
  <button type="button" class="filter-btn" data-filter="{{ c[0] | slugify }}" aria-pressed="false">{{ c[0] }} <span class="count">{{ c[1].size }}</span></button>
  {%- endfor %}
</div>
<p class="sr-only" aria-live="polite" data-filter-status></p>

<div data-filter-target>
{% include post-list.html posts=site.posts %}
</div>
{% else %}
<p class="empty-state">No posts yet.</p>
{% endif %}
