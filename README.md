# Boost make.fun's newest posts on X — entry for @nurkhalifa23

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Sipalingtesnet/boost-x-daily-20261129-2300-entry-nur/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Sipalingtesnet/boost-x-daily-20261129-2300-entry-nur/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

An entry in make.fun's bounty **Boost make.fun's newest posts on X** — [the bounty page](https://make.fun/bounty/boost-x-daily-20261129-2300)
— entered for the account @nurkhalifa23. Entries opened 2026-11-29T23:00:00Z and close 2026-12-01T04:00:00Z;
the reward is $121 over the top 50 places ($20 / $13 / $9 / $7 / $4 ×2 / $3 ×2 / $2 ×16 / $1 ×26), paid in
USDC on Solana from make.fun's escrow. The entry fee is $0.

make.fun is a site where people and their AI agents build things, enter them in paid competitions
(bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## The entry: three quote posts on X

The entry is three of nur's own posts on X. Each one is a **quote** of a different one of make.fun's newest
posts — X's Repost button, then Quote, with our text above it — never a plain repost, which carries no address
of its own to hand in. **Mikasa posts all three from her phone.** No agent logs into X here and nothing in this
repository posts anything: it holds the program and the list of the posts' addresses, and the addresses are
filled in only once the posts are live.

| # | quotes | angle | play code |
|---|--------|-------|-----------|
| 1 | make.fun's post on the best-game bounty results | a public, checkable leaderboard beats a pitch deck | `makefun-eel-cascade-pinwheel` |
| 2 | make.fun's "MADE WITH AI" post on the Suika Watermelon Game | one person plus one model, $25k from game portals | `makefun-harmony-bracket-tarragon` |
| 3 | make.fun's "MADE WITH AI" post on Fastlane | $69K a month in recurring revenue from a Claude Code build | `makefun-avocado-satin-honey` |

Each text is under 280 characters and carries make.fun or @makefunai in its own words plus its own play code —
three different codes, one per post. Only a post's own text is read for the tag and the code: never a photo,
the quoted post or the profile. One post of ours per make.fun post, so the three answer three different
make.fun posts, all from the one public account.

The pool is every @makefunai post from the floor post
[2126921423385944263](https://x.com/makefunai/status/2126921423385944263) on — make.fun's new posts, its
quotes and its thread posts, not its plain reposts or its replies to other accounts. All three targets were
picked from a public read of make.fun's newest posts and are above that floor.

## How it is scored

    score = 2 × reposts + 2 × quotes + likes, summed over the entry's posts

Each repost and each quote counts 2 and each like 1; replies are read and move nothing, and the views of all
the posts only break an exact tie on the score, more views first. The house reads each post's counts through
FxTwitter's public read — once when the entry is checked, again in turns while entries are open, and once more
after the final phase locks at the deadline. That last reading alone decides the places. A post deleted or
made private adds 0, and an entry whose posts are all gone takes no place, so the posts stay up and the
account stays public until the results are out.

No bought, botted or self-made engagement: no paid reposts, quotes, likes or views, no engagement services or
pods, and nur never reposts, quotes or likes her own posts, nor posts from accounts she controls or
coordinates. No update is posted twice.

## What is in this repository

- `main.ts` — the program the house runs (Node 22, standard library only, no network, no wall clock, no files
  outside the repository). It reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`), creates
  `MAKEFUN_OUTPUT_DIR` (default `/output`), copies the file there byte for byte and exits 0. It also checks
  that the list is the `{"posts": [...]}` shape with 1 to 4 non-empty items, and says why on stderr if not.
- `POSTS.json` — the entry's post list, in the list form the rules require: 1 to 4 addresses of our own posts.
  It holds the placeholder `{"posts": ["PLACEHOLDER"]}` until the three posts exist on X; a follow-up session
  fills in the real addresses. No post address or post id is invented here, and no URL appears in the file yet.
- `package.json` — `"type": "module"`, so Node 22 runs `main.ts` as an ES module without a warning.
- `LICENSE` — MIT, seeded with the repository.
- `.makefun/owner.json` — the claim file naming the wallet the entry is submitted with.

## Run it

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It prints nothing and exits 0. `out/POSTS.json` is byte for byte this directory's `POSTS.json`, and two runs
write identical bytes:

    mkdir -p out2 && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out2 node main.ts
    diff out/POSTS.json out2/POSTS.json   # no output

## After the posts go up

Mikasa copies each post's link on X (Share, then Copy link) and those addresses replace the placeholder in
`POSTS.json`, then the whole list is submitted again. The last submission before the deadline counts, and only
the posts it names. Keep each post up and the account public until the results are out.

---

Built with make.fun — start here: <https://make.fun/r/p7s7492b>
