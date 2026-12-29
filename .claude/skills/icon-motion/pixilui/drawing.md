# Drawing a PixilUI icon

How to draw and animate a new icon so it looks like it belongs in the set. Read it all before you start. Two things make an icon good here: a stranger can name the object at 16 px, and the object itself does something when it moves.

## Before you draw

1. **Search first,** with `scripts/find.mjs`. If the set already has the picture, use it. Don't draw a second version of the same idea.
2. **Name the object.** Write one sentence: what is it, and what does it do? "A claw lowers and lifts one commit out." If you can't name a real object or a real action, the icon will be vague.
3. **Pick what everyone already reads.** A bin for delete, a lens for search. If it needs explaining, pick something plainer.
4. **One idea per icon.** One object, or one object and one small helper (a check, an arrow, a sparkle). Never three.

## The file

One icon is one SVG file with everything inside it. No script, no outside styles, no library.

```svg
<svg class="pxi pxi-<id>" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><style>/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
...the CSS...</style>...the shapes...</svg>
```

- The root tag is exactly this. Only the id changes.
- The comment that opens the style says who drew it. The one above is for icons in this set. In your own app, write your own, such as `/* Drawn in the style of PixilUI Icons. */`.
- The id is lowercase words with hyphens (`pull-request-check`). It names the thing, not the look.
- Shapes are `<path>` inside optional `<g>`. No `<rect>`, `<line>`, `<text>`, masks, filters, gradients or clip paths.
- Classes on parts are one or two letters (`a`, `h`, `n`). Every rule starts with `.pxi-<id>`, and every keyframe name with `pxi-<id>-`, so nothing leaks to other icons.
- Color is always the text color. Never write a color.
- Two decimals at most. Aim for under 1 KB gzipped.

## The drawing

**Grid.** 24 by 24 units. Keep the drawing between 2 and 22; a tip may reach 1.75. Center it by eye, not by the numbers.

**Sizes.** These keep different shapes looking equally big:

| Shape | Size | Corner |
| --- | --- | --- |
| Circle | radius 9.25 | |
| Square | 18 by 18 | 4 to 5 |
| Tall (a page, a phone) | 15 by 19 | 4 to 4.5 |
| Wide (a card, a screen) | 19 by 15 | 4 to 4.75 |

**Line.** One weight, 1.5 units, set by the CSS and never on a path. Round ends, round joins. Nothing is filled. A small dot is a tiny circle of radius 0.3 with the same line around it.

**Corners.** Everything is a little soft. Outer corners 4 to 5, inner boxes 1.5 to 3, the bend in a check or an arrowhead 0.4 to 1. A sharp corner looks like a mistake here.

**Space.** Leave at least 2 units between two lines, measured center to center, and 3 where you can. At 16 px anything tighter closes up. If details don't fit, remove one; don't shrink it.

**Details.** A main shape and one to three details. If you take a detail away and the icon still reads, leave it out.

**Look out for faces.** Two dots or two short lines above a curve look like a face. Only robots and people should.

## The move

The parent plays the move when it is hovered or gets keyboard focus. The icon never starts by itself.

**The object acts.** The main shape does the thing it does in life: a lid opens, a claw grabs, a tablet turns. A small part twitching while the object sits still is too little. The whole icon only growing, fading or shaking is lazy.

**Three beats.**

1. **Wind up** (first 10 to 25%): a small move the other way.
2. **Act** (to about 60%): one big, clear move.
3. **Settle** (the rest): pass the end by a little, then come to rest.

Anything the object touches reacts a moment later: the ground dips when a thing lands, a neighbor makes room.

**Time.** 0.6 to 1.2 seconds. The parts share one length, so they finish together.

**How big.** 2 to 8 units of travel, 8 to 30 degrees for a lean, or full turns. Scale stays between 0.8 and 1.2 unless a part appears or leaves. Bigger scaling makes lines look fat.

**Curves.** Set them inside the keyframes, on the stop where the stretch begins.

| Use | Curve |
| --- | --- |
| Leaves fast, lands soft (the default) | `cubic-bezier(.23,1,.32,1)` |
| Falls, or flies off | `cubic-bezier(.55,0,1,.45)` |
| Glides from place to place | `cubic-bezier(.45,0,.2,1)` |
| Pops in and passes the end a little | `cubic-bezier(.34,1.56,.64,1)` |

**Only three things may animate:** `transform`, `opacity` and `stroke-dashoffset`. They stay smooth everywhere.

**Drawing a line on.** Put `pathLength="1"` on the path and `stroke-dasharray:1` on its class, then animate `stroke-dashoffset` from 1 to 0. Keep the path at `opacity:0` while its offset is 1, or its round end shows as a dot.

**Start and end at rest.** The first and last frames are the still drawing. If the end jumps, the move is wrong.

## The CSS, in order

```css
.pxi-<id>{stroke-width:var(--pxi-stroke,1.5);overflow:visible}
.pxi-<id> *{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  :is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-<id> .a{animation:pxi-<id>-a .9s}
  @keyframes pxi-<id>-a{ ... }
}
.pxi-<id> .a{transform-box:view-box;transform-origin:12px 18px}
```

- The long selector is the hover trigger. Copy it exactly. `[data-pxi]` makes any element a host, and `[data-pxi-play]` plays the move without a pointer.
- By default a part turns around its own middle. The last line gives it another pivot, in grid units: a lid's hinge, the ground under a jumping thing.
- **Reduced motion:** every animation and transition sits inside the `prefers-reduced-motion:no-preference` block. Outside it, only pivots and end positions. Someone who asks for less motion sees the right drawing, still.

## States

A state is something the parent says, not something the icon decides. Set it on any ancestor.

| Hook | When | What the icon does |
| --- | --- | --- |
| `data-state="<name>"` | Something happened: `copied`, `sent`, `muted` | Plays once and holds the new drawing |
| `aria-expanded`, `aria-pressed` | A menu opens, a toggle is on | Moves to the other shape, and back |
| `data-working` or `aria-busy="true"` | Work is running | Loops until it is removed |
| `data-pxi-paused` | The icon is off screen | Loops hold still |

- The new shape is set outside the reduced-motion block; only the way there is inside it. So the state still reads with no motion.
- A state must read from the still picture at 16 px. If you can only tell from the movement, change the drawing.
- A loop is calmer than a hover move: 1 to 2 seconds a round, small distances, no jump where it starts again.
- Loops also need `[data-pxi-paused] .pxi-<id> *{animation-play-state:paused!important}`. Without `!important` the loop's own rule wins and it never pauses.

### The four agent states

Icons for what an agent does (a tool, a search, a file, a plan) also show how the work is going. The parent sets `data-state` to `waiting`, `working`, `done` or `failed`; with none of them, the icon is its normal self.

**The line tells the state.** Take the icon's main line, usually its outline:

| State | The line | Inside |
| --- | --- | --- |
| `waiting` | Dashed: it hasn't begun | Empty or asleep. Almost no motion |
| `working` | Whole, with one gap running round it | The object does its job in a loop: output types, a globe turns, slots fill |
| `done` | The gap closes | A check writes itself where the detail was, and the object gives one small happy move |
| `failed` | The gap closes | A cross in the same place, and one small unhappy move: a shake, a droop |

- **Keep the object.** A box with a check could be anything. The terminal keeps its prompt beside the check, the page its folded corner, the lens its handle.
- **Make room for the mark.** The check is about 7 units wide, the cross about 5. If the inside is full, open a corner of the outline (the globe, the envelope) or move the object over (the wrench). Never put a small badge on top of the drawing.
- **Dashes.** Six to twelve round the shape, with gaps that look 2 units wide. An open line starts and ends with a whole dash. If a shape falls apart when dashed, dash only one of its lines.
- **The running gap** is about a fifth of the line and takes 1 to 2 seconds a round, at a steady speed.
- **The end, in order:** the gap closes (0.4 s), then the check starts at 0.16 s. A cross is two strokes, one after the other.
- **The nearest parent wins.** A failed step inside a finished run must read as failed. Each state sets inherited variables, and the parts read them: `[data-state=done]{--pxi-do:1;--pxi-fa:0;...}`.
- The four drawings must read with motion off. That is the test.
- **Hide every state part plainly first** (`.pxi-<id> .do{opacity:0}`), then let a stronger rule turn it on (`svg.pxi-<id> .do{opacity:var(--pxi-do,0)}`). Still files are made from the plain rules only, so without the first one all the states land on top of each other.
- **Dashes that show at rest** are plain measurements (`stroke-dasharray:2.4 2.2`) on a path without `pathLength`, for the same reason.

## Three worked examples

### 1. One shape: `cloud`

A cloud puffs up and floats. The pivot is its flat base, so it squashes onto the ground instead of into its middle.

```svg
<style>/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-cloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}
.pxi-cloud *{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  :is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud .c{animation:pxi-cloud-c .9s}
  @keyframes pxi-cloud-c{
    0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}
    18%{transform:scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}                      /* wind up: squash */
    46%{transform:translate(1px,-2px) scale(.96,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}   /* act: up and away */
    72%{transform:translate(-.6px,-.4px) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}
    88%{transform:translateY(.2px)}                                                                         /* settle */
  }
}
.pxi-cloud .c{transform-box:view-box;transform-origin:12px 18.75px}</style>
<path class="c" d="M7 18.75A4.75 4.75 0 0 1 6.4 9.3A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 17.25 18.75Z"/>
```

### 2. Two parts, one story: `checkpoint`

A clock with an arrow going back. The ring winds back and passes its place by 6 degrees; the hands run a full turn the same way. Two parts, one length, so it reads as one move.

```svg
<style>/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-checkpoint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}
.pxi-checkpoint *{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  :is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .r{animation:pxi-checkpoint-back .65s}
  @keyframes pxi-checkpoint-back{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-50deg)}70%{transform:rotate(6deg)}}
  :is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .h{animation:pxi-checkpoint-hands .65s cubic-bezier(.23,1,.32,1)}
  @keyframes pxi-checkpoint-hands{to{transform:rotate(-1turn)}}
}
.pxi-checkpoint .r,.pxi-checkpoint .h{transform-box:view-box;transform-origin:12px 12px}</style>
<g class="r"><path d="M4.2 8.03A8.75 8.75 0 1 1 3.78 14.99"/><path d="M3.75 3.5L3.75 7A1 1 0 0 0 4.75 8L8.25 8"/></g>
<path class="h" d="M12 7.25V12L15 13.9"/>
```

### 3. Hover, a state and drawn lines: `file`

On hover the page lifts and its two lines write themselves, one after the other (`--i` is each line's turn). With `data-state="done"` the lines write once more. Because the lines are there in the still drawing, nothing is missing with reduced motion.

```svg
<style>/* Animated icon by PixilUI. Drawn and animated by PixilUI. */
.pxi-file{stroke-width:var(--pxi-stroke,1.5);overflow:visible}
.pxi-file *{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
  :is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file .p{animation:pxi-file-p .6s}
  @keyframes pxi-file-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1.6px) rotate(-5deg)}65%{transform:translateY(.4px) rotate(1deg)}}
  :is([data-state=done],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-file .t{animation:pxi-file-t .26s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms + 100ms) both}
  @keyframes pxi-file-t{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}
}
.pxi-file .t{stroke-dasharray:1}</style>
<g class="p"><path d="M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25ZM13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9"/></g>
<path class="t" pathLength="1" style="--i:0" d="M8.25 13.25L15.75 13.25"/>
<path class="t" pathLength="1" style="--i:1" d="M8.25 17L12.75 17"/>
```

## What to avoid

- The same move on many icons. If you could swap in another object and nothing changes, it isn't that object's move.
- Parts that swell until lines merge into a dark blob.
- A move you can hardly see at 20 px, or one that throws the object out of its frame.
- Tiny text or numbers, except where the letters are the icon (`API`, `404`).
- A company's logo. Logos belong to their owners, so they sit in their own group and are never redrawn.
- Bounce after bounce. Pass the end once, then rest.

## Check it before you call it done

1. Run `scripts/check.mjs`, then `scripts/preview.mjs`, which draws everything the next steps need. Look at it at 16, 20 and 24 px, light and dark, beside icons from the set. Same weight? Same size? Can you name it at 16?
2. Go through the move in its ten still frames. Is there one clear big moment? Does any frame look broken?
3. The last frame matches the first.
4. Turn on reduced motion: nothing moves, and every state still reads.
5. Try it in Chrome and Safari.
6. Then fix the weakest thing you saw, and look once more.
