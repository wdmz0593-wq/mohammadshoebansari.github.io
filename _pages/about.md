---
title: About
permalink: /about/
subtitle: Academic biography, education and experience.
---

## Academic biography

I am a PhD researcher in the School of Geography at the University of Leeds, working on flood risk and catastrophe modelling within the [UNRISK Centre for Doctoral Training](https://unrisk-cdt.ac.uk/). UNRISK (Understanding Uncertainty to Reduce Climate Risks) is a NERC-funded doctoral training centre run by the University of Leeds, University College London and the University of Exeter.

I joined UNRISK in 2026. My PhD project, *Climate Change and Uncertainty in Catastrophe Modelling: Aligning UK Flood Risk Perceptions with Reality*, is supervised by Joseph Holden and Erica Thompson, with [Flood Re](https://www.floodre.co.uk/) as project partner.

{% if site.author.cv and site.author.cv != "" %}
[Download my CV (PDF)]({{ site.author.cv | relative_url }})
{% else %}
{% include placeholder.html text="[CV]" %}
{% endif %}

## Education

{% include timeline.html data=site.data.education kind="education" %}

## Academic and professional experience

{% include timeline.html data=site.data.experience kind="experience" %}

## Skills

{% include placeholder.html text="[Skills]" %}

## Awards and funding

{% include placeholder.html text="[Awards and funding]" %}
