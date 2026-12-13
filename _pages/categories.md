---
title: Blog categories
permalink: /blog/categories/
subtitle: Posts grouped by topic.
---

<nav class="blog-subnav" aria-label="Blog navigation">
  <a href="{{ '/blog/' | relative_url }}">← Blog</a>
  <a href="{{ '/blog/archive/' | relative_url }}">Archive</a>
</nav>

{%- assign cats = site.categories | sort -%}
<div class="category-index">
{%- for c in cats %}
  <a class="tag" href="#{{ c[0] | slugify }}">{{ c[0] }} ({{ c[1].size }})</a>
{%- endfor %}
</div>

{% for c in cats %}
<h2 class="archive-year" id="{{ c[0] | slugify }}">{{ c[0] }}</h2>
<ul class="archive-list">
  {%- for post in c[1] %}
  <li><time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%-d %b %Y" }}</time><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
  {%- endfor %}
</ul>
{% else %}
<p class="empty-state">No categories yet.</p>
{% endfor %}
