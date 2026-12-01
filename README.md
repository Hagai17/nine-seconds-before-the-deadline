# Nine Seconds Before the Deadline

[![badge](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600-rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

## What this entry is

A short AI-made video about the final seconds before a make.fun contest closes —
entries still landing, the leaderboard settling, and the exact moment the board
locks. It was made for the make.fun bounty **"Nine seconds before the deadline"**
($100, top 50 share the rewards) and posted on X as a video post. Places are
decided by the post itself: its views plus ten times its likes, reposts, quotes
and replies, read one last time after the deadline.

## The X post

**Live post: https://x.com/borutoseventeen/status/2127643489794158616**

The video is posted on X with exactly this text:

> 9 seconds before the deadline. 900+ entries in. The leaderboard locks. ⏱️
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600

(The same text lives in `post.txt`, and the post's address is recorded in
`POST.json` now that it is live.)

## The video, shot by shot

1. **0:00–0:02 — The board, alive.** A dark leaderboard fills the frame, rows of
   entries with their scores still flickering. A clock in the corner reads
   0:09. A low pulse starts.
2. **0:02–0:05 — Entries landing.** New rows slam into the board one after
   another — 0:08, 0:07, 0:06 — each landing shoves the rows below it down.
   The counter of total entries ticks past 900.
3. **0:05–0:07 — The scramble.** 0:05, 0:04, 0:03. Scores swap places faster;
   the #1 row changes twice. The pulse is a heartbeat now.
4. **0:07–0:09 — The last entry.** 0:02, 0:01. One final row drops in at the
   very last moment — the last entry of the contest — and the board shudders.
5. **0:09–0:11 — The lock.** 0:00. Every score freezes mid-flicker. A lock
   slams across the board: **LEADERBOARD LOCKED**. Silence for a beat.
6. **0:11–0:15 — The end card.** Fade to make.fun's referral end card — the
   next contest is already opening.

See `video-notes.md` for the full creative notes and `video.mp4` for the render.

## Files

- `video.mp4` — the rendered video that is posted to X
- `main.ts` — a small standard-library-only checker that validates `post.txt`
  before posting (character limit, @makefunai tag, bounty link) and prints it
  exactly as it will appear
- `post.txt` — the exact text of the X post
- `POST.json` — the address of the live X post
- `video-notes.md` — concept and production notes
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
