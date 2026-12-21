---
title: Deprecating my raspberry pi kubernetes cluster after four years
date: "2025-12-28"
slug: deprecating-my-raspberry-pi-kubernetes-cluster-after-four-years
taxonomies:
  tags:
    - kubernetes
    - infrastructure
    - devops
    - raspberry
extra:
  category: kubernetes
---

Between christmas and new year I turned off the [raspberry pi kubernetes cluster](@/blog/kubernetes-cluster-build-with-raspberry-pi-and-poe-hats.md) that has been running in my breaker box since 2021. Three Pis on PoE hats, k3s, [longhorn for replicated storage](@/blog/installing-longhorn-for-persistent-replicated-storage-on-raspberry-pi-kubernetes-cluster.md), [traefik and cert-manager for ingress and certificates](@/blog/manage-ssl-certificates-and-ingress-for-services-in-k3s-kubernetes-cluster-using-cert-manager-letsencrypt-and-traefik.md), [argo workflows](@/blog/installing-argo-workflows-with-ui-access-step-by-step.md) for scheduled jobs, and the [TIG stack](@/blog/deploying-monitoring-tig-stack-telegraf-influxdb-grafana-on-raspberry-pi-kubernetes-cluster.md) collecting everything.

I learned so much from maintaining a cluster, but I am also happy it is now turned off. Building and maintaining it taught me more about ingress, storage classes, node affinity, multi architecture images and resource limits. I also found out that keeping state in k8s is relatively hard and tricky to debug and maintain. For the learning journey, [adding proxmox](@/blog/why-i-am-adding-virtualisation-with-proxmox-to-my-infrastructure.md) allowed me to experiment with new fresh machines remotely, without physically switching out sd cards and hardware.

As the cluster was taking care of ingress and certificates, I first moved ingress to traefik and its built-in https management to a VM in the proxmox machine instead of traefik plus cert-manager on the cluster. This allowed me to move the services one by one: services that maintained important state I moved to the NAS machine with redundant disks and [offsite backups](@/blog/replacing-my-amazon-s3-offsite-backup-with-a-nas-at-a-friends-house.md). The experimental containers moved to the other VM's. Then it was finally time to say goodbye to the cluster, draining and cordoning the last nodes before pulling the plugs.
