---
layout: default
title: "News"
permalink: /in-the-news/
nav_id: news
excerpt: "Milestones, papers, talks and awards from David L. Adei."
---
{% include base_path %}
{% assign years = site.data.news | group_by: "year" %}
<div class="wrap page">
  <header class="page-head">
    <p class="eyebrow">Updates</p>
    <h1 class="page-title">News</h1>
    <p class="page-intro">Milestones, papers, talks and awards, newest first.</p>
    <ul class="legend">
      <li><span class="tl-ic tl-ic--milestone">{% include site/icon.html name="flag" %}</span>Milestone</li>
      <li><span class="tl-ic tl-ic--paper">{% include site/icon.html name="paper" %}</span>Paper</li>
      <li><span class="tl-ic tl-ic--talk">{% include site/icon.html name="mic" %}</span>Talk</li>
      <li><span class="tl-ic tl-ic--award">{% include site/icon.html name="award" %}</span>Award</li>
    </ul>
  </header>
  {% for y in years %}
  <section class="year-group">
    <h2 class="year-group__year">{{ y.name }}</h2>
    <ol class="timeline">
      {% for n in y.items %}
      <li class="timeline__item{% if n.highlight %} timeline__item--highlight{% endif %}">
        {% include site/news-icon.html item=n %}
        <span class="mono muted">{{ n.date }} · {{ n.type | capitalize }}</span>
        <h3>{{ n.title }}</h3>
        {% if n.body %}<div class="timeline__body">{{ n.body | markdownify }}</div>{% endif %}
        {% if n.link %}{% if n.link.url contains '://' %}{% assign href = n.link.url %}{% else %}{% assign href = n.link.url | prepend: base_path %}{% endif %}<a class="more-link" href="{{ href }}">{{ n.link.label }} →</a>{% endif %}
      </li>
      {% endfor %}
    </ol>
  </section>
  {% endfor %}
</div>
