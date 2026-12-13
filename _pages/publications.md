---
title: Publications
permalink: /publications/
subtitle: Journal articles, research papers and conference abstracts.
---

{%- assign L = site.author.links -%}
{% if L.google_scholar != "" or L.orcid != "" %}
For an up-to-date list, see my {% if L.google_scholar != "" %}[Google Scholar]({{ L.google_scholar }}){% endif %}{% if L.google_scholar != "" and L.orcid != "" %} and {% endif %}{% if L.orcid != "" %}[ORCID]({{ L.orcid }}){% endif %} profile.
{% else %}

{% endif %}

## Journal articles

{% include publication-list.html type="journal" empty="No journal articles yet." %}

## Research papers

Preprints, reports, book chapters and working papers.

{% include publication-list.html type="paper" empty="No research papers yet." %}

## Conference abstracts

{% include publication-list.html type="conference" empty="No conference abstracts yet." %}
