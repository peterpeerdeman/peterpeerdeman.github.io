---
title: Deploying Angular to Heroku
date: "2013-11-05"
slug: deploying-angular-to-heroku
taxonomies:
  tags:
    - angular
extra:
  category: angular
---

A couple of simple steps to quickly create a nodejs angular application and host it on heroku.

1. `npm install -g yo`
1. `yo angular`
1. develop the app
1. use `grunt` to build the dist folder
1. `heroku create`
1. set buildpack:

```bash
heroku config:add BUILDPACK_URL=https://github.com/mbuchetics/heroku-buildpack-nodejs-grunt.git
heroku labs:enable user-env-compile
heroku config:set NODE_ENV=production
```

1. `heroku push`
