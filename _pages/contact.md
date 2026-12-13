---
title: Contact
permalink: /contact/
subtitle: I'm happy to hear from researchers and practitioners working on flood risk and climate.
---

{%- assign L = site.author.links -%}
<div class="contact-grid">
  <div class="contact-item">
    {% include icon.html name="email" %}
    <div><h2>Email</h2>
      <p>{% if site.author.email != "" %}<a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>{% else %}{% include placeholder.html text="[Email]" %}{% endif %}</p>
    </div>
  </div>
  <div class="contact-item">
    {% include icon.html name="location" %}
    <div><h2>Address</h2>
      <p>{{ site.author.address | join: "<br>" }}{% if site.author.office != "" %}<br>{{ site.author.office }}{% else %}<br>{% include placeholder.html text="[Office]" %}{% endif %}</p>
    </div>
  </div>
  <div class="contact-item">
    {% include icon.html name="linkedin" %}
    <div><h2>LinkedIn</h2>
      <p>{% if L.linkedin != "" %}<a href="{{ L.linkedin }}" rel="me noopener">{{ L.linkedin | remove: "https://" | remove: "www." }}</a>{% else %}{% include placeholder.html text="[LinkedIn]" %}{% endif %}</p>
    </div>
  </div>
  <div class="contact-item">
    {% include icon.html name="github" %}
    <div><h2>GitHub</h2>
      <p>{% if L.github != "" %}<a href="{{ L.github }}" rel="me noopener">{{ L.github | remove: "https://" }}</a>{% else %}{% include placeholder.html text="[GitHub]" %}{% endif %}</p>
    </div>
  </div>
</div>

Other profiles: {% if L.orcid != "" %}[ORCID]({{ L.orcid }}){% else %}{% include placeholder.html text="[ORCID]" %}{% endif %} · {% if L.google_scholar != "" %}[Google Scholar]({{ L.google_scholar }}){% else %}{% include placeholder.html text="[Google Scholar]" %}{% endif %} · {% if L.researchgate != "" %}[ResearchGate]({{ L.researchgate }}){% else %}{% include placeholder.html text="[ResearchGate]" %}{% endif %}
