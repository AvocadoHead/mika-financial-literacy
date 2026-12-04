# מיקה הסנאית · ערב אחד להדליק את היער

A Hebrew, right-to-left financial literacy game for ages 8–12. The forest trail has 12 stations and two challenges per station. All prices and transactions are simulated.

## Verify locally

```sh
npm ci
npm run build
npm run lint
node --test scripts/trail-rules.test.mjs
npm run preview -- --port 4194 --strictPort
```

The browser smoke test uses Playwright Core and a local Chromium installation (no runtime dependency):

```sh
PLAYWRIGHT_MODULE=/path/to/playwright-core/index.mjs \
CHROMIUM_BIN=/path/to/chromium node scripts/trail-smoke.mjs
```

It traverses all 24 challenges at mobile width and checks retries, keyboard selection, resuming after reload, the existing progress and journal format, and early refusal of an unclear offer. Existing lesson completions are preserved; an in-progress lesson from the old version starts at its new opening. The rewrite does not play the old recordings. Optional reading uses a locally installed Hebrew voice only; no voice, account, or network call is required for any activity.

`src/trail/content.json` holds the story and lesson copy. `src/trail/stages.js` holds the screen-level choices and checks. Existing hash routes such as `#/lesson/1` and the existing `mika-progress-v1` key are retained.

## Release

Merging source to `main` is separate from publishing GitHub Pages. The Pages branch is `gh-pages`. Build from the exact merged source before updating that branch; verify the public URL serves the intended build. Do not infer publication from the source merge.
