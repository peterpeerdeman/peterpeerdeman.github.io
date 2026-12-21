---
title: Force cache miss on Javascript / CSS assets after deploy with grunt-replace
date: "2015-03-02"
slug: force-cache-miss-with-grunt-replace
taxonomies:
  tags:
    - devops
extra:
  category: devops
---

After deploying our AngularJS / Symfony2 application we found our users' browsers loading cached assets from the previous deployment. The user would have to empty the cache / perform a hard refresh before the new version of the assets would be loaded. This behavior occurs because the urls to the updated resources do not change during deployment.

By adding a timestamp as a query parameter to the url of the application Javascript / CSS assets, we can ensure that a "[cache miss](http://stackoverflow.com/questions/18559342/what-is-a-cache-hit-and-a-cache-miss-why-context-switching-would-cause-cache-mi)" occurs. With a different timestamp, the browser will not find the changed url in the cache and will request the new version.

To do this we used [grunt-replace](https://github.com/outaTiME/grunt-replace) to replace a placeholder value (`@@TIMESTAMP@@`) in the html file with a timestamp during the build of our frontend assets.

```javascript
grunt.initConfig({
    replace: {
        cache_bust: {
            src: ['src/index.html'],
            dest: 'build/',
            replacements: [
                {
                    from: '@@TIMESTAMP@@',
                    to: function (matchedWord) {
                        return new Date().getTime();
                    },
                },
            ],
        },
    },
});
```

The snippet from `index.html` where the assets are loaded would look something like the following snippet:

```html
<head>
    <!-- Load document styling -->
    <link rel="stylesheet" type="text/css" href="/css/vendor.css?v=@@TIMESTAMP@@" />
    <link rel="stylesheet" type="text/css" href="/css/f.css?v=@@TIMESTAMP@@" />
    <script type="text/javascript" src="/js/vendor.js?v=@@TIMESTAMP@@"></script>
    <script type="text/javascript" src="/js/f.js?v=@@TIMESTAMP@@"></script>
</head>
```
