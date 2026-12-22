---
title: "Letting AI agents edit my Obsidian vault through pull requests and a thumbs-up"
date: "2026-12-22"
draft: true
description: "A gated, secret-scanned git export of my Obsidian vault, agents that can only propose changes on branches, approval from my phone, and an [!ai] label on every paragraph an AI wrote."
taxonomies:
  tags:
    - pkm
    - ai
    - security
extra:
  category: technology
---

> **AI draft, not reviewed by Peter yet.** Written by Claude from Peter's own notes (`Collie on agent host.md`,
> `Agent zone git (Forgejo).md`, December 2026). Parts marked **[Peter: …]** are open questions or need his own words.
> Remove this block when publishing.

My [personal knowledge management vault](@/blog/why-and-how-i-maintain-a-personal-knowledge-management-system-using-obsidian.md) is where everything ends up: daily notes, research, recipes, project plans, and the fleeting thoughts I capture with my [Pebble ring](@/blog/capturing-fleeting-thoughts-with-the-pebble-index-01-ring.md). My AI agents are much more useful when they can read those notes and help tidy them. But a vault also holds things no agent should ever see, and I don't want an agent to quietly rewrite my notes either.

Earlier this year I [restricted Claude Code to its working folder](@/blog/restricting-claude-code-to-its-working-folder-with-a-hook-and-the-sandbox.md). This time I went a step further. My agents never touch the real vault at all. They get a **filtered, secret-scanned git copy**, they can only **propose changes on branches**, and nothing lands in my notes until I approve it.

**[Peter: a sentence on why you built this, in your own words: what made you want agents in your notes?]**

## agents in my notes, but not all of them

The first decision was what to share. The copy is built from an **allow-list**, not a block-list: a folder only goes in when I've decided it should. Daily notes and general knowledge go in. Client and people notes, meetings and every note about my infrastructure and security stay out. A new folder is private until I add it.

## a gated export

The export runs on my NAS, which is always on and always has the latest synced state of the vault, including what I typed on my phone. A small container runs every 15 minutes:

1. copy the allow-listed files from a **read-only** mount of the vault, skipping sync temp and conflict files
2. scan the copy with [gitleaks](https://github.com/gitleaks/gitleaks), **fail closed**: a flagged file is dropped from the export and listed locally for me to review
3. commit to the `main` branch of a private repo on my self-hosted Forgejo and push, with a deploy key for that one repo only

The container is locked down: read-only filesystem, all capabilities dropped, `no-new-privileges`, a memory cap, and a pinned gitleaks release with a checked sha256. The first export held about 3,000 files, and gitleaks held back four. When I reviewed them, they turned out to contain links rather than secrets, but I left them out anyway.

## proposals only: branches and pull requests

On the git server, `main` is the export mirror: only the NAS deploy key can push to it, no user can. Each agent gets its own Forgejo user with write access to this repo only, and can only push branches with its own prefix, such as `ring/…`. I tested that an agent's push to `main` is refused by the server, not just by a rule in the agent's instructions.

So an agent that wants to change a note pulls the latest export, makes the change on a new branch and opens a pull request. It never edits the vault itself.

## approving from my phone

Applying a change is deliberately not automatic. On my Mac, a small `notes-agent apply` script takes a reviewed branch and applies its diff to the real vault. It refuses any path outside the allow-list and asks separately before deleting or renaming anything. Then I commit, close the PR, and the next export shows the result.

To approve from my phone, a small approval bot on the NAS posts proposals to me in Delta Chat, on my [own chatmail relay](@/blog/setting-up-deltachat-relay-chatmail-ubuntu.md), and a 👍 is my approval.

**[Peter: describe the 👍 flow in your own words: what does the gate post, what happens after your 👍, and what is still manual?]**

## labelling AI text with an [!ai] callout

Even approved text should stay recognisable as AI-written. Every paragraph an agent writes goes into my notes inside a callout:

```markdown
> [!ai] AI-generated · Claude · 2026-12-14
> The text the agent wrote.
```

My [published mind vault](https://notes.peterpeerdeman.nl) gets CSS for the same callout, so readers can see it too.

**[Peter: is the callout CSS live in the mind vault yet? And what do you do with the callout once you've rewritten a paragraph yourself?]**

**[Peter: a screenshot of an [!ai] callout in Obsidian or the mind vault would work well here.]**

## lessons

- **the export races with open PRs.** An agent's branch is based on an export that is at most 15 minutes old, and in the meantime I may have changed the same note. That happened with my Pebble inbox note. **[Peter: how did you solve it?]**
- **allow-lists over block-lists.** It's more work to set up, but a new folder is private by default.
- **separate tokens per agent.** Every agent and bot has its own user or token with the smallest scope, so one leak doesn't open the others. Also on the internal network: the approval bot first talked to Forgejo over plain HTTP, and my [Security Onion](@/blog/home-network-security-upgrade-part-4-security-onion-on-proxmox-with-a-switch-mirror-port.md) dutifully captured its token in a PCAP. It now goes over TLS, and the token was rotated.
- **bash and `set -e`.** Inside a function called from an `if` or `||`, bash ignores `set -e`. My first export script reported "pushed" while git had failed. Running the export in a subshell, `( run_once ); rc=$?`, fixed it.
