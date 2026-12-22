---
title: "Talking to my AI agents through a Pebble ring, with replies on my watch"
date: "2026-12-22"
draft: true
description: "Turning the Pebble Index 01 ring into a voice remote for a Claude Code agent: a webhook receiver, a self-hosted agent pane and a one-line TLDR back on the watch."
taxonomies:
  tags:
    - ai
    - hardware
    - security
    - pkm
extra:
  category: technology
---

> **AI draft, not reviewed by Peter yet.** Written by Claude from Peter's own notes (`Collie on agent host.md`,
> `Pebble Index 01.md`, December 2026). Parts marked **[Peter: …]** are open questions or need his own words.
> Remove this block when publishing.

A few months ago I wrote about [capturing fleeting thoughts with the Pebble Index 01 ring](@/blog/capturing-fleeting-thoughts-with-the-pebble-index-01-ring.md): hold the button, say what's on your mind, and the transcription lands in my notes. It turns out that the ring can do more than take notes. The Pebble app can send every recording to a **webhook**, and that's all you need to turn the ring into a voice remote for an AI agent.

So now a double-click-hold on the ring sends my words to a Claude Code agent running on my own server, and the answer shows up on my Pebble watch as a single line. **[Peter: how long does a round trip take?]** I use it every day: adding notes, quick research, recipes, a shopping watchlist and logging workouts.

**[Peter: one or two real examples of commands you gave and the TLDR you got back would make this intro.]**

## the pipeline

```
ring ─► phone (on-device transcription) ─► webhook over WireGuard ─► reverse proxy (admin only)
     ─► small receiver ─► agent pane (Claude Code) ─► reply ─► Delta Chat bot ─► phone notification ─► watch
```

- **the phone posts the webhook itself.** I was worried it would come from a Pebble cloud relay, but logging the source showed the phone sends it directly, over its always-on [WireGuard tunnel](@/blog/home-network-security-upgrade-part-2-firewalling-wireguard-access-with-admin-and-family-roles.md). That means the endpoint can stay behind an admin-only access list on my reverse proxy, and is never reachable from the internet
- **the agents** run in their own container, in a workspace with a tab per project agent ([herdr](https://github.com/herdrdev/herdr)), and [Collie](https://github.com/AltanS/collie) makes those panes reachable: from my phone, and from other programs through its API. Collie's WalkyTalky is how agents (and in this case, the ring) send each other short messages
- **the receiver** is a small Python service (standard library only) that sits between the webhook and Collie

## the receiver

The receiver does as little as possible, and is careful about it:

- checks the bearer token the Pebble app sends, with a constant-time compare
- answers `200` to the app's test events without forwarding them
- de-duplicates on the delivery id in the `X-Index-Delivery` header, because a retry should never run a command twice
- limits the body size, strips control characters and caps the text length
- logs only metadata (source, trigger, length), **never the transcript or a header value**
- forwards the transcript as a message to one fixed agent pane, using a Collie token that can only *send*, not control panes

It runs as its own system user with a hardened systemd unit (`NoNewPrivileges`, `ProtectSystem=strict`, a memory cap). Its secrets are in a directory the agent's user can't read, which I tested: a secret the agent can read is a secret the agent has.

Two gotchas cost me some time. The first requests failed with 401, and shape-only logging showed the app sent the token without the `Bearer` prefix. And Collie's session id isn't the pane id, so the receiver looks up the right session on every request, which also means restarting the pane doesn't break anything.

## a TLDR back on the watch

The Pebble app ignores the webhook's response, so the answer can't simply be returned. Instead, the agent is instructed to start every ring reply with one line: `TLDR: <max ~140 chars>`. A worker in the receiver picks up the replies, takes that line, and drops it in an outbox. A separate sender service with its **own Delta Chat account** on my [self-hosted chatmail relay](@/blog/setting-up-deltachat-relay-chatmail-ubuntu.md) sends it to me, and the watch mirrors the phone notification. Make sure Delta Chat shows the message text in notifications, not just "New message", or the watch shows nothing useful.

**[Peter: a photo of a TLDR on the Pebble would be the perfect image for this post.]**

## keeping it safe

Speaking to an agent from your finger is great, but it is still an agent with access to things. The guardrails are the same ideas as in [isolating AI agents in a Proxmox sandbox](@/blog/isolating-ai-agents-in-sandbox-with-proxmox-lxc-and-firewall-rules.md) and [restricting Claude Code to its working folder](@/blog/restricting-claude-code-to-its-working-folder-with-a-hook-and-the-sandbox.md):

- the ring talks to **one agent with limited permissions**, never a plain shell
- that agent runs in its own container, with firewall rules that only allow what it needs
- the agent can read my notes, but only proposes changes on branches, which I approve
- the agent's instructions say that ring messages are a transcript of my voice: when a command is ambiguous, ask instead of guessing

One lesson: an answer I gave from my phone switched the ring pane to auto mode without me noticing. The pane now runs in the default permission mode, set in the project's settings, so a stray voice command can't approve itself.

**[Peter: is that how you'd describe it, and did you settle on default mode?]**

## looking ahead

**[Peter: what's next for this setup? Your notes don't say yet. Possible directions are your call, for example different gestures for different agents, or a "working on it" signal for longer tasks.]**
