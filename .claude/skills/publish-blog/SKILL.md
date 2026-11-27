---
name: publish-blog
description: Research, write and publish ONE new vyostra.com blog post end to end, on demand. Picks the topic by deep research (gaps in our posts, Search Console, keyword data, what people and AI engines ask), has the blog-writer agent write it, verifies every claim, commits with today's date, merges to main (which deploys) and confirms it is live. Use for "write a blog", "publish today's post", "new post on X", "/publish-blog [topic]".
---

# Publish one blog post

Runs only when the owner asks. Never schedule it. One post per run unless the owner asks for more. Optional argument: a topic or keyword. Without one, you pick the topic in step 1.

The owner has approved auto-merge to main for this workflow. Merging deploys to production.

## 0. Setup

- `test -d ~/.claude/skills/gstack/bin` (repo rule). Stop if missing.
- Other sessions share the checkout, so work in a worktree:
  `git fetch -q origin && git worktree add -b content/<slug> ../RigaChat-post-<slug> origin/main`.
  Pick the slug in step 1 first. Run `npm ci` in its `frontend/`.
- Today's date is the post's `publishedAt` and its commit date. Never backdate either.

## 1. Deep research: choose the topic

Skip to the angle check if the owner gave a topic.

1. **What we have.** List `frontend/src/content/blog/posts/*/meta.ts` (title, category, market). Read `docs/seo/AEO-GEO-STATUS.md` ("Claude tasks" and "Blocked") and `docs/seo/CONTENT-STRATEGY.md` for the clusters and the planned or held posts. Do not write a held post until its blocker is gone.
2. **Demand we already earn.** If the Search Console MCP (`mcp__claude_ai_Advanced_GSC__*`) or OpenSEO `get_search_console_performance` works, pull the queries with impressions at positions 8-30 over 90 days. Look for a question with impressions but no post that answers it directly: that is the strongest topic signal.
3. **Keyword data.** OpenSEO project `7b66d4b9-2d23-4973-8697-de1b847f21ab`. Use `get_keyword_metrics` on a hand-picked list of 15-40 candidates, never `research_keywords`. Check the US (2840), India (2356) and the UAE (2784). Prefer KD under 30 with real volume. If OpenSEO is out of credits, say so in the report and go on without it.
4. **What people and AI engines ask.** Use WebSearch for the candidate questions, and read 2-3 of the top results with WebFetch. Note:
   - which questions recur: People Also Ask, Reddit threads, Quora
   - what the ranking pages miss
   - who gets cited. If a `docs/seo/AI-VISIBILITY-*.md` report exists, its "content" fixes come first.
5. **Choose.** Score each candidate:
   - fits the product (Vyostra can honestly appear in the "How Vyostra AI handles it" block)
   - demand
   - competition
   - no overlap with an existing post
   - can be sourced (a post that needs paywalled or unverifiable figures is out)
   Choose one. Record the slug, title, category (`BLOG_CATEGORIES`), market (`BLOG_MARKETS`), the exact question it answers, the 3 closest existing posts and the sources found. Put "2027" (or the coming year) in the title only for a forward-looking guide or buyer's checklist, as `blog-writer.md` says.

Tell the owner the chosen topic and why in two lines, then continue. Do not wait for approval unless they asked to approve topics.

## 2. Write

Spawn the `blog-writer` agent (subagent_type `blog-writer`). Give it:
- the worktree's absolute path, and the instruction to work only there and run no git
- slug, title, category, market and the question
- `publishedAt` = today
- the research notes and source URLs from step 1
- the existing posts it must link to and must not overlap

## 3. Verify (do not skip; this is where past posts were caught)

- Read the finished `content.mdx` and `meta.ts` yourself.
- Check every Vyostra claim against the code the writer cites. Known overclaims to reject:
  - the browser voice agent alerting the team or saving a lead (only phone calls do; see `voice-relay/relay.ts`)
  - an "AI receptionist" or phone answering
  - lead scoring in the dashboard
  - AI WhatsApp replies on Gupshup
  - Zoho in global posts
  - four lead statuses (there are six)
  - Arabic or multi-language support
- Every figure or rule must be linked to a primary page that the writer fetched.
- No figure may lack a source.
- The first paragraph answers the question by itself in 40-60 words.
- All 5 FAQ answers also appear in the body.
- From `frontend/`, run `npx tsc --noEmit`, `npx vitest run` and `npm run build`. The build fails on a bare internal link. All three must pass.

Fix problems directly, or send them back to the writer with SendMessage.

## 4. Commit, merge, deploy

In the worktree:
- `[ "$(git branch --show-current)" = content/<slug> ] && git add frontend/src/content/blog/posts/<slug> && git commit -m "feat: post on <what it answers>"`
- No AI attribution trailer, and no mention of Claude in the message (owner's standing rule).
- `git fetch -q origin && git checkout -q --detach origin/main && git merge --no-ff content/<slug> -m "Merge content/<slug>: <one line>" && git push origin HEAD:main`
- Watch `gh run list --branch main --limit 1` until it completes. Use a background `until` loop, not sleep polling.
- On green, check that `curl -s -o /dev/null -w '%{http_code}' https://vyostra.com/blog/<slug>/` returns 200 and that the slug is in `https://vyostra.com/sitemap.xml`. CI submits it to IndexNow.
- Remove the worktree.

## 5. Report and record

Tell the owner:
- the live URL and the question the post answers
- why this topic won (the demand evidence, or "no keyword data: credits")
- the sources used
- any product gap the writer found

Add the post to the "Blog posts" row in `docs/seo/AEO-GEO-STATUS.md` in the same commit as the post, before step 4. If a red CI run blocks the deploy, report it with the failing job's log. Never force a push.
