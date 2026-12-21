---
title: using gitstats to get an overview of git activity in a repository
date: "2016-08-01"
slug: using-gitstats-to-get-an-overview-of-git-activity-in-a-repository
description: using gitstats to get an overview of git activity in a repository
taxonomies:
  tags:
    - git
extra:
  category: git
  images:
    - /assets/images/2016-08-01-gitstats.png
---

I was recently interested to get some more info on a git project that has been running for a long time. There is a tool that creates some nice stats such as busiest commit moments, number of commits per user and others called [gitstats](http://gitstats.sourceforge.net/). The documentation is a bit finicky, but you can easily install it via homebrew:

`brew install gitstats`

and run it from inside a git repository folder as follows:

`gitstats . gitstats`

now open the `index.html` inside the freshly created gitstats folder and watch the juicy git stats in glorious web1.0 fashion.

![gitstats](/assets/images/2016-08-01-gitstats.png)
