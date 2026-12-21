---
title: My thoughts on NoSQL after reading a book about it
date: "2014-03-31"
slug: my-thoughts-on-nosql-after-reading-a-book-about-it
description: "I've been interested in NoSQL databases for a while and now I've read a book about it. Main takeaway: Nosql is pretty cool, good for fast schemaless development and scales incredibly well."
taxonomies:
  tags:
    - opinions
extra:
  category: technology
---

I've been interested in NoSQL databases for a while and now I've read a book about it. Main takeaway: Nosql is pretty cool, good for fast schemaless development and scales incredibly well.

However, practical use is scenario dependent. It makes perfect sense to offload an io intensive part of your application to a nosql database to increase availability and throughput, but these upgrades come at the cost of partitioning and eventual consistency of data.

This is great and all, if it doesn't matter that you retrieve some stale data now and then, and you don't mind having some write conflicts resulting in inconsistent data. When using NoSQL you are dealing with versions of documents, migrating old data and having fallbacks for old documents in application code, which you have to take into account. I found that for certain, maybe even the majority of applications, a relational database suits fine because of its atomic transactions, guaranteed consistency and replicable database migrations.

If I were to build a high traffic web application I would be sure to implement the heaviest / most intensive data entities such as session management in a NoSQL solution to ensure scalability but for core functionality where consistency is very important I'd take a very good look at the possibilities to make sure data integrity is kept at all times.
