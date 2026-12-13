---
title: Blog archive
permalink: /blog/archive/
subtitle: All posts, by year.
---

<nav class="blog-subnav" aria-label="Blog navigation">
  <a href="{{ '/blog/' | relative_url }}">← Blog</a>
  <a href="{{ '/blog/categories/' | relative_url }}">Categories</a>
</nav>

{%- assign years = site.posts | group_by_exp: "post", "post.date | date: '%Y'" -%}
{% for y in years %}
<h2 class="archive-year" id="y{{ y.name }}">{{ y.name }} <span class="count">({{ y.items.size }})</span></h2>
<ul class="archive-list">
  {%- for post in y.items %}
  <li><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%-d %b" }}</time><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
  {%- endfor %}
</ul>
{% else %}
<p class="empty-state">No posts yet.</p>
{% endfor %}
