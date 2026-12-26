{% image "/assets/img/RIZ_0416.jpg", "Bonnie Shell", 500 %}
{% assign number = 0 %}
{%- for section in sections %}
## {{ section.title }}

{% for story in section.stories -%}
{%- assign number = number | plus: 1 -%}
{{ number }}. [{{ story.title }}](/story/{{ story.slug }}/)
{% endfor %}
{%- endfor %}
