---
title: "De-Googling gradually with GrapheneOS profiles on a new Pixel"
date: "2026-12-22"
draft: true
description: "Moving from a stock Pixel 6 to GrapheneOS on a Pixel 10, with profiles split by trust instead of by app, a 126-app inventory and a gradual de-Googling plan."
taxonomies:
  tags:
    - privacy
    - security
    - mobile
extra:
  category: privacy
---

> **AI draft, not reviewed by Peter yet.** Written by Claude from Peter's own notes (`GrapheneOS.md`, December 2026).
> Parts marked **[Peter: …]** are open questions or need his own words. Remove this block when publishing.

My Pixel 6 still works fine physically (I even replaced the battery in 2024), but Google stopped shipping security updates for it in October 2026. GrapheneOS keeps it running in "extended support", but with the patch level frozen at 2026-11-01, and the GrapheneOS team itself says these releases should only be used "as a last resort while planning to get a new device". So a new phone was needed anyway, and that was the moment to finally move to [GrapheneOS](https://grapheneos.org).

I didn't want to flip a switch and lose half my apps on day one. Instead, I went for a **gradual de-Googling**: start with a clear split of the phone into profiles, put every app where it belongs, and move apps out of the Google corner one by one as replacements prove themselves.

## why GrapheneOS

- **security updates again**, plus the GrapheneOS hardening on top: a hardened memory allocator, exploit mitigations, and per-app Network and Sensors permissions
- **Google only where I choose.** Google Play runs *sandboxed*, as a normal app without special privileges, and only in the profiles where I install it
- it fits a principle I keep coming back to on this blog: we should own our own data

I went for a Pixel 10, which GrapheneOS supports until at least 2032. A Pixel 9 or 9a would have been a fine, cheaper option too, with five-plus years of support left, as long as you buy it unlocked so OEM unlocking can be enabled. The installation is done with the web installer and only wipes the new phone, so the Pixel 6 stayed untouched as the source until everything had moved.

## profiles by trust, not by app type

Android profiles ("users") are fully separated: their own apps, data and encryption key. GrapheneOS raises the limit and lets you **end a profile's session**, which puts its data back at rest. My first idea was a profile per kind of app. I ended up splitting the phone by **trust** instead:

| Profile | What goes in | Google Play |
|---|---|---|
| **Owner (sovereign)** | daily driver: Signal, Delta Chat, Bitwarden, 2FA, WireGuard, Home Assistant, Immich, apps from F-Droid/Obtainium, the Pebble app for my [Index ring](@/blog/capturing-fleeting-thoughts-with-the-pebble-index-01-ring.md) | none |
| **Private Space (identity)** | banking and government apps | sandboxed Play |
| **Google** | the Google account, Maps, WhatsApp and the trackers I haven't replaced yet | sandboxed Play + Google account |

The owner profile is always running, so its notifications and Bluetooth always work. That's where the daily-driver apps and the Pebble watch and ring belong. Other profiles only deliver notifications while their session runs, which is exactly what I want for the Google profile: start it when I need it, end the session when I'm done and its trackers stop.

Banking apps got their own place from day one, because every move means registering the device again, and sometimes a new ID check. I first planned a separate profile, but settled on Android's **Private Space** inside the owner profile: banks need to be close by, and the owner profile stays free of Play. I set *Lock automatically* to "only after device restart", so bank notifications always arrive; after a reboot I unlock it once.

**[Peter: which banking apps work? Your notes say two Dutch banks and a broker worked straight away, and DigiD activation failed on the first try because of a DigiD outage. Name them, or keep it generic?]**

## taking inventory of 126 apps

Before moving anything, I listed every app on the Pixel 6 with `adb shell pm list packages -3`: 126 packages. Each one went into a bucket: owner, Private Space, Google, or **lose**. That last bucket was the most satisfying one: about 40 apps turned out to be replaced, dead, already built into GrapheneOS, or simply not needed anymore.

A few things I learned while moving apps:

- app data can't be copied without root, and `adb backup` returns empty files for most modern apps. You can still move APKs (`pm path` → `adb pull` → `adb install-multiple --user <id>`) and shared storage, such as a local WhatsApp backup
- the same app can only be installed in one version and from one source per phone, so don't mix the Play and F-Droid builds of an app across profiles
- profiles don't share a clipboard or files: move files through Immich or Syncthing
- I installed the Pebble app from an APK mirror, so I first checked that its signing certificate matches the Play build

## the tricky ones: 2FA and passwords

Some apps can lock you out if the move goes wrong, so they went first, while both phones still worked:

- **Authy** has no export anymore. The community workaround is to log in on an iPhone behind mitmproxy, capture the encrypted tokens and decrypt them with the backup password, then import them into **Aegis**. There's no guarantee it works, so I checked every single code in Aegis before removing anything from Authy, and kept the exported secrets well away from my synced notes folder. (Small gotcha: mitmproxy's default port 8080 is also UniFi's inform port, so pick another one if you run UniFi.)
- **Aegis backups** go to a folder that Syncthing sends one-way to my NAS, which is part of my [offsite backup](@/blog/replacing-my-amazon-s3-offsite-backup-with-a-nas-at-a-friends-house.md): phone, NAS and offsite make 3-2-1
- **break the circle:** the Aegis password, the Bitwarden master password and the recovery codes of the key accounts are kept on paper, not only on devices that need those same passwords to unlock
- my password vault is only reachable over [WireGuard](@/blog/home-network-security-upgrade-part-2-firewalling-wireguard-access-with-admin-and-family-roles.md), so Bitwarden lives in the owner profile only. Private Space gets passwords by copy-paste (the clipboard clears after 30 seconds), the Google profile by typing the few it needs

## the small things: keyboard and app picks

The GrapheneOS keyboard can't swipe. I switched to **HeliBoard** from F-Droid: open source, offline, no network permission. Swipe typing needs Google's closed-source gesture library, which you load by hand in HeliBoard's advanced settings. It's one Google binary, but it runs inside HeliBoard without network access. Remember to load it again after a reinstall or in a new profile. I also looked at FUTO Keyboard (swipe and voice built in, but under FUTO's own licence) and FlorisBoard (fully open source, swipe still experimental).

**[Peter: a few favourite app picks per category would fit here: what replaced what?]**

## what's next

The Google profile is meant to shrink. Once a month I look at it and replace one app, for example Maps with Organic Maps or CoMaps, or Gmail with a mail client in the owner profile. The goal is a Google profile I hardly ever start. And the Pixel 6? Frozen security patches rule out daily use, but it can live on as a Wi-Fi-only dashboard on an isolated network, or be factory reset and recycled.

**[Peter: how is it going after a week or two? How often do you still start the Google profile? A photo of the phone or the profile switcher would be nice as the post image.]**
