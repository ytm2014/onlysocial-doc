# Writing OnlySocial documentation

This repo is the source for docs.onlysocial.io (Mintlify, project `onlysocial`). Pushing `main`
publishes it. Read this before writing or editing a page.

## Who reads which tab

- **Guides** (the first tab, the home page): people who use OnlySocial at app.onlysocial.io. Mostly
  non-technical: a social media manager, a small business owner, an agency running clients' profiles.
  Write for them, not for an engineer.
- **API**, the three API references, **MCP** and **Partner API**: developers.
- **Whitelabel**: agencies reselling OnlySocial under their own brand.

## What OnlySocial is

A social media management app: plan, write, schedule and publish posts to every major network from
one calendar, cross-post automatically (Automations), read analytics, answer DMs and comments in one
Inbox, run chat flows and an AI agent, send broadcasts, and build Link in Bio pages.

## Voice

- Second person, present tense, active voice. "Open **Calendar** and select a day."
- Say what the reader does and what they get. No preamble, no marketing.
- Plain words: "send", "set up", "turn on".
- **Never invent UI.** If you cannot confirm a menu path, a button label or a limit, leave a
  `{/* TODO(verify): … */}` comment instead of guessing.
- Follow the app's own labels and capitalisation exactly. Otherwise American spelling.
- Document only what is live for every customer on app.onlysocial.io. No plan names for internal
  rollouts, no environment variables, no server or admin configuration: the reader never sees those.
- Never name other products' internal docs sites, and never mention self-hosting, servers, `.env`
  or "ask your administrator to enable".

## Page structure

```mdx
---
title: "Create and schedule a post"
description: "Write a post once and schedule it to every profile you pick."
icon: "pen-to-square"
---
```

- `title`: sentence case, verb-first for tasks.
- `description`: one sentence; it is the search snippet and the card subtitle.
- `icon`: a Font Awesome name.

Then one short orienting paragraph, then the video (if the page has one), then the steps. No `# H1`
in the body.

## Videos

Embed the page's YouTube video right after the first paragraph. When the old help article said a
part starts at a time, add `?start=<seconds>`.

```mdx
<iframe
  className="w-full aspect-video rounded-xl"
  src="https://www.youtube.com/embed/U7JkhltYIc4?start=32"
  title="Create and schedule a post"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
></iframe>
```

## Components

Use Mintlify components, not raw HTML (the video iframe is the exception).

```mdx
<Steps>
  <Step title="Pick the profiles">
    Click **New post**, then **Select accounts**.
  </Step>
</Steps>

<Columns cols={2}>
  <Card title="Calendar" icon="calendar-days" href="/calendar/overview">See every post by day.</Card>
</Columns>

<Note>An aside that is not a hazard.</Note>
<Warning>Something that loses posts, data or money.</Warning>
<Tip>A shortcut.</Tip>

<Frame caption="The post editor">
  <img src="/images/guides/posts/editor.webp" alt="The OnlySocial post editor with three profiles selected" />
</Frame>

<Accordion title="The post failed">Troubleshooting that would bury the happy path.</Accordion>

<Tabs><Tab title="Stripe">…</Tab><Tab title="PayPal">…</Tab></Tabs>
```

Use `<Columns>`, not `<CardGroup>`, on new pages. Keep `<Warning>` for real hazards.

## Screenshots

- Captured from a local copy of the app with the sample workspace **Marlow & Co.**; never a real
  customer's data, names, emails or keys.
- Any address in a screenshot reads `app.onlysocial.io` (or a sample bio page address). Never
  `localhost` or `127.0.0.1`.
- 2× resolution, WebP, under `images/guides/<section>/`. Alt text says what the screen shows.

## UI references

Bold the literal label and use `→` for a path: **Settings → Workspace → Team**.

## Traps that break the build or the page

- **No bare `{placeholder}` in prose.** MDX parses `{…}` as JavaScript. Put it in a code span:
  `` `{{post_url}}` ``.
- **Escape every dollar sign in prose:** `\$19/mo`. Mintlify pairs bare `$` signs as LaTeX.
- **No em dashes** (`—`) in prose, and no en dash or ` - ` as a substitute. Use a colon, comma,
  parentheses, semicolon or a full stop. Code and quoted UI strings keep theirs.
- **Paths one folder deep:** `posts/first-comment.mdx`, never `posts/x/y.mdx` (Mintlify's
  broken-links check flags deeper paths). Sidebar nesting lives in `docs.json` only.
- Run `npx mint@latest validate` and `npx mint@latest broken-links` before you commit.

## Redirects

help.onlysocial.io redirects each article to its page here. If you rename or move a Guides page,
add a redirect in `docs.json` and keep the help-center map in step.
