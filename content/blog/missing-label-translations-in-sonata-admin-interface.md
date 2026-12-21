---
title: Missing label translations in Sonata admin interface
date: "2014-01-29"
slug: missing-label-translations-in-sonata-admin-interface
taxonomies:
  tags:
    - php
extra:
  category: symfony2
---

Somehow, no translations seemed to be loaded in the sonata admin interface. After a while I found out that our locale was defaulted to 'nl' while there are no available standard translations for Dutch. Adding the fallback to the config file solved the problem, now showing English button labels.

```yaml
# /app/config/config.yml

framework:
translator:
fallback: en
```
