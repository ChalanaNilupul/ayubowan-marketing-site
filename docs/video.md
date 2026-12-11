# The scroll film

How `public/media/journey.mp4` is made, and how `src/components/Film.tsx` consumes it.

---

## What the video is

One continuous 46.7s film of the whole stay — the guest booking on the phone, the arrival at the doors, check-in at the front desk, the corridor and room, the bedside QR, and breakfast. Source: `public/media/full.mp4` (1920x1080, 59.6 MB). The delivered copy is `public/media/journey.mp4` (1600x900, 30 fps, no audio, ~46 MB).

The web copy is re-encoded for scrubbing:

```bash
ffmpeg -i public/media/full.mp4 \
  -an -vf "scale=1600:-2" -r 30 \
  -c:v libx264 -preset slow -crf 25 -tune film \
  -g 2 -keyint_min 2 -sc_threshold 0 \
  -pix_fmt yuv420p -movflags +faststart \
  public/media/journey.mp4
```

`-g 2` keeps a keyframe every two frames, so a seek decodes at most two frames — the single biggest factor in how smooth the scrub feels. `faststart` moves the index to the head of the file so the first seek works while the file is still arriving.

---

## How the page uses it

`src/components/Film.tsx` renders the hero and the film as one sticky stage:

- `.stage { height: 560svh }` (520svh at ≤860px). Its child `.stage__pin` is `position: sticky; top: 0; height: 100svh; overflow: hidden`, so the viewport holds the intro while the page scrolls.
- At rest the intro copy sits on the cream page and the video is a rounded card beneath it. The card is not resized — `.stage__frame` fills the pin and a `clip-path: inset(top right bottom left round 22px)` carves out the card. `measure()` derives the rest insets from layout offsets (`offsetTop` / `offsetHeight` / `clientHeight`), not `getBoundingClientRect`, because the intro is translated while the card expands and would otherwise corrupt the measurements after a resize.
- A `ScrollTrigger` runs `start: 'top top'` → `end: 'bottom bottom'`. The first `EXPAND = 0.18` of progress (≈ one viewport of scroll) is the card-to-fullscreen morph; the remaining 82% scrubs the film.
- The morph is split in two: the side and bottom insets close over the first 45% of `EXPAND` while the intro copy fades, then the top inset closes over the last 55% once the copy is gone. The navy card bar follows the clipped bottom edge and fades out with it; the film UI (rail, chapter caption, timeline) fades in at the end of the rise.
- Progress `p` maps to `t = fp * (duration - 0.06)` where `fp = (p - EXPAND) / (1 - EXPAND)`.
- The ticker lerps at 0.22 per frame toward the trigger progress; any jump larger than 0.1 snaps immediately, so a page load or a fast fling resolves in one frame instead of sliding.
- `seekTo(t, force)` never stacks seeks: while `video.seeking`, the newest target is held in `pendingSeek` and written only from the `seeked` handler. (Writing `currentTime` mid-seek makes Chrome abort and re-decode, which reads as a hard freeze.) Seeks within a frame are skipped, a queue write identical to the current position is dropped, and nothing is written while a resize is settling.
- A resize sets `resizing` and waits 180ms for it to settle, then re-reads `duration`, re-measures, refreshes the trigger, re-applies the current scroll position and forces one seek. `visibilitychange` reuses the same path.
- The same tick drives the timeline fill (`scaleX(fp)`), the timecode, and the caption.

### Chapters

| Time  | Chapter         |
| ----- | --------------- |
| 0s    | The reservation |
| 7s    | The arrival     |
| 14.5s | The front desk  |
| 24s   | The room        |
| 33.5s | The bedside QR  |
| 42s   | The morning     |

Captions fade over 0.7s at each boundary with `t` thresholds — the first and last chapters do not fade out. Scroll distance is the only input; the video is never played with `play()`.

The sticky nav stays ink-on-cream and gains a blurred cream background via `body.is-scrolled` once `window.scrollY > 24`; it does not change with film progress.

### Reduced motion

When `prefers-reduced-motion: reduce`, the section renders as `.stage--static`: the intro, then the video in a rounded card with native `controls`, followed by an ordered chapter list. No sticky stage, no clip-path morph, no scrubbing.

---

## Replacing the film

1. Drop the new master at `public/media/full.mp4`.
2. Re-encode with the command above to `public/media/journey.mp4`.
3. Extract fresh stills — the poster and the property section:

```bash
ffmpeg -ss 0.2 -i public/media/journey.mp4 -frames:v 1 -q:v 4 public/frames/still-0.2.jpg
ffmpeg -ss 31.5 -i public/media/journey.mp4 -frames:v 1 -q:v 4 public/frames/still-31.5.jpg
```

4. If the film's length changes, update the chapter `at` values in `Film.tsx` and the total in the `.film__time--total` span.
