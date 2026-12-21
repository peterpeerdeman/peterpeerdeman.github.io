---
title: RaspLogger, InfluxDB, Grafana dashboards showcase
date: "2020-05-20"
slug: rasplogger-influxdb-grafana-dashboards-showcase
taxonomies:
  tags:
    - timeseries
    - grafana
    - influxdb
    - node
extra:
  category: timeseries
  images:
    - /assets/images/2020-05-20-parking.png
---

I've been experimenting with datacollection for non-server/ops related dashboards. I've not found the time to do full writeups on these things but as I'm procrastinating that I'd still love to share some of the things I'm working on. All ingredients needed to get these examples running are listed below!

## Getting started

-   [nodejs app RaspLogger](https://github.com/peterpeerdeman/rasplogger) to gather and log data to influxdb
-   [influxdb](https://www.influxdata.com/) as a timeseries database
-   [grafana](https://grafana.com/) to visualise the data.

## Dashboards

### public parking places in Amsterdam over time

![public parkingplaces in Amsterdam over time](/assets/images/2020-05-20-parking.png)

### [solar panel performance data with machine learning predictions](@/blog/predicting-timeseries-data-using-facebook-prophet-in-a-python-flask-service-influxdb-and-grafana-on-raspberry-pi.md), based on pvoutput data

![solar panel performance data over time, based on pvoutput](/assets/images/2022-02-15-timeseries-prediction-review.png)

### indoor temperature and heating data over time, based on tado smart thermostat

![indoor temperature and heating data over time, based on tado smart thermostat](/assets/images/2020-05-20-thermostat.png)

### destiny videogame clan character levels, minutes played and online status

![destiny videogame clan character levels, minutes played and online status](/assets/images/2020-05-20-destiny-1.png)

### destiny multiplayer online behavior

![destiny multiplayer online behavior](/assets/images/2020-05-20-destiny-2.png)

### RouterAPI / device based presence tracking

![RouterAPI / device based presence tracking](/assets/images/2020-05-20-router.png)

### Personal health data tracking based on fitbit data

![Personal health data tracking based on fitbit data](/assets/images/2020-05-20-fitbit.png)
