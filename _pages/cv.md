---
layout: default
title: "CV"
permalink: /cv/
nav_id: cv
excerpt: "Curriculum vitae of David L. Adei, Ph.D."
redirect_from:
  - /resume
---
{% include base_path %}
{% assign cv = site.data.cv %}
<div class="wrap page">
  <header class="page-head page-head--row">
    <div>
      <p class="eyebrow">Curriculum vitae</p>
      <h1 class="page-title">CV</h1>
      <p class="page-intro">{{ cv.summary }}</p>
    </div>
    <div class="btn-row cv-downloads">
      <a class="btn btn--dark" href="{{ base_path }}/files/david-cv.pdf" download="David-Adei-CV-Research.pdf">Research CV {% include site/icon.html name="download" %}</a>
      <a class="btn btn--ghost" href="{{ base_path }}/files/david-cv-industry.pdf" download="David-Adei-CV-Industry.pdf">Industry CV {% include site/icon.html name="download" %}</a>
    </div>
  </header>

  <section class="cv-section">
    <h2><span class="h-ic">{% include site/icon.html name="cap" %}</span>Education</h2>
    <div class="cv-list">
      {% for e in cv.education %}
      <div class="cv-item">{% include site/org-logo.html key=e.logo %}<div><strong>{{ e.school | split: "," | first }}</strong><span class="cv-role">{{ e.degree }}</span><span class="muted small">{{ e.detail }}</span></div><span class="mono muted">{{ e.years }}</span></div>
      {% endfor %}
    </div>
  </section>

  <section class="cv-section">
    <h2><span class="h-ic">{% include site/icon.html name="briefcase" %}</span>Experience</h2>
    <div class="cv-list">
      {% for e in cv.experience %}
      <div class="cv-item">{% include site/org-logo.html key=e.logo %}<div><strong>{{ e.org }}</strong><span class="cv-role">{{ e.role }}</span>{% if e.detail %}<span class="small">{{ e.detail }}</span>{% endif %}</div><span class="mono muted">{{ e.years }}</span></div>
      {% endfor %}
    </div>
  </section>

  <section class="cv-section">
    <h2><span class="h-ic">{% include site/icon.html name="award" %}</span>Awards</h2>
    <div class="cv-list">
      {% for a in cv.awards %}
      <div class="cv-item">{% include site/org-logo.html key=a.logo %}<div><strong>{{ a.name }}</strong><span class="small muted">{{ a.detail }}</span></div></div>
      {% endfor %}
    </div>
  </section>

  <section class="cv-section">
    <h2><span class="h-ic">{% include site/icon.html name="users" %}</span>Service</h2>
    <div class="cv-list">
      {% for a in cv.service %}
      <div class="cv-item"><div><strong>{{ a.name }}</strong><span class="small muted">{{ a.detail }}</span></div><span class="cv-logos">{% for k in a.logos %}{% include site/org-logo.html key=k class="logo--sm" %}{% endfor %}</span></div>
      {% endfor %}
    </div>
  </section>

  <section class="cv-section">
    <h2><span class="h-ic">{% include site/icon.html name="code" %}</span>Open-source</h2>
    <div class="cv-list">
      {% for sw in cv.software %}
      <a class="cv-item cv-item--link" href="{{ sw.url }}">{% include site/org-logo.html key=sw.logo %}<div><strong>{{ sw.name }}</strong><span class="small">{{ sw.detail }}</span><span class="mono muted small">{{ sw.stack }}</span></div></a>
      {% endfor %}
    </div>
  </section>
</div>
