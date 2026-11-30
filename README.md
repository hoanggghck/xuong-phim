# toonscript

Render 2D cartoon character animation to MP4 from a YAML/JSON script.
TypeScript + `@napi-rs/canvas` (Skia) for drawing, bundled FFmpeg (`ffmpeg-static`) for encoding — no system installs needed.

```bash
pnpm install
pnpm render examples/team.yaml                # five peg-doll friends walk in and introduce themselves
pnpm example                                  # examples/hello.yaml -> out/hello.mp4
pnpm preview examples/team.yaml               # live browser preview, reloads on save
npx tsx src/cli.ts still my-scene.yaml -t 4.5 # one frame as PNG, for quick checks
npx tsx src/cli.ts check my-scene.yaml        # validate + print duration
npx tsx src/cli.ts frames my-scene.yaml --every 5
```

## Character styles

`video.style` picks how every character in the scene looks and moves.

| style | look | motion |
|-------|------|--------|
| `peg` (default) | round head, tube body, thick ink outline; no neck, legs or arms — round hands float beside the body; 3/4 view facing right; no mouth unless talking or at an emotional peak | smooth; walking = bob + lean + slide |
| `classic` | jointed humanoid with arms and legs, soft outlines | smooth |

`video.hold` holds each pose for N frames (2 = "on twos", Animate-style choppy timing); default 1 = smooth.

Peg proportions are expressed in D = head width (60 px at scale 1): total height 2.2 D, body 1.1 D, outline 0.045 D.
The art direction board that led to this style is in `design/styles.html`; notes from the reference video are in `design/reference-notes.md`.

## Browser preview

`pnpm preview <script>` starts a Vite dev server and opens the player:

- the same renderer as the MP4 export, drawn on a browser canvas, so what you see is what you export
- play/pause (Space), frame step (←/→, Shift = 1 s), Home/End, speed, loop
- a timeline with one lane per character plus the camera; click a block to jump to that action
- saving the script reloads it in place, keeping the playhead; validation and YAML errors show over the stage
- a dropdown for the other scripts in the same folder, and **Export MP4** (writes `out/<name>.mp4`)

## Script format

```yaml
video: { width: 1280, height: 720, fps: 24, style: peg, background: { top: "#f8f3e9", bottom: "#efe6d4" } }
ground: { y: 600, color: "#dcebc6" }      # null for no ground; line: false hides the edge line
backdrop:                                  # drawn behind characters, in scene coordinates
  - { type: cloud, x: 260, y: 120, size: 1.1 }
  - { type: tree, x: 140, y: 600, size: 1.3 }
characters:
  - id: hoang
    x: -120                                # feet position; y defaults to the ground
    scale: 1.6
    facing: right                          # left | right
    build: round                           # slim | regular | round (body width; the head never changes)
    glasses: square                        # false | true (round) | round | square | oval
    hair: buzz                             # short | long | spiky | bun | buzz | side | bald
    outfit: jacket                         # plain | jacket | belted | dress
    expression: neutral
    colors: { skin: "#b9784f", hair: "#1f1a17", shirt: "#3d6fb6", pants: "#2b2f3a" }
actions:
  - { char: hoang, do: walk, to: 1040 }
  - { char: hoang, do: say, text: "Mình là Hoàng!", at: "with" }
```

In the peg style `pants` colours the band at the bottom of the body.

### Timing (`at`)

| value     | meaning                                                         |
|-----------|-----------------------------------------------------------------|
| omitted   | starts when the previous action (or `with` group) ends          |
| `"+0.5"`  | 0.5 s after the previous action/group ends                      |
| `"with"`  | starts together with the previous action (joins its group)      |
| `"with+0.3"` | 0.3 s after the current `with` group starts                  |
| `2.5`     | absolute time in seconds (starts a new group)                   |

Movement actions of one character are applied in list order.

### Actions

| `do`          | fields                                              | notes |
|---------------|-----------------------------------------------------|-------|
| `walk`, `run` | `to` (x or `{x, y}`), `speed?`, `duration?`          | turns toward the target; cycle phase follows distance |
| `move`        | `to {x?, y?}`, `duration`, `easing`                  | slide without walking |
| `jump`        | `duration` (1.1), `to?` (landing x)                  | |
| `wave` `nod` `shakeHead` `cheer` `think` `gesture` `sit` `tremble` `startle` | `duration` (2) | blended over the base pose; `startle` plays once |
| `turn`        | `facing?`                                            | flips when omitted |
| `expression`  | `value`, `duration?` (reverts after)                 | neutral, happy, sad, angry, surprised, scared, thinking, wink |
| `say`         | `text`, `duration?`, `gesture?`                      | speech bubble + mouth flap; duration from text length |
| `appear`, `disappear` | `duration` (0.4)                             | fade |
| `wait`        | `duration`                                           | spacer |
| `camera`      | `to {x?, y?, zoom?}`, `duration`, `easing` (no `char`) | pan / zoom |

Peg expressions carry symbols: angry = red vein mark, sad = tear, scared = purple gloom lines + sweat drop.
Easing: `linear`, `easeIn`, `easeOut`, `easeInOut`, `backOut`, `bounceOut`.
Backdrop shapes: `rect`, `circle`, `ellipse`, `polygon`, `tree`, `cloud`, `text`. Inked styles outline them unless a `stroke` is given.

## Library use

```ts
import { loadScript, renderVideo, renderStill } from 'toonscript';

const script = await loadScript('scene.yaml');   // or parseScript(object) for generated scripts
await renderVideo(script, 'out/scene.mp4', { onProgress: (i, n) => {} });
```

## Architecture

```
script/   zod schema + YAML/JSON loader
engine/   compile: actions -> per-character tracks (moves, clip layers, facing, expressions, speech)
          evaluate: tracks at time t -> held time -> pose -> placed parts
styles/   one folder per character style: rig + clips + part drawer (peg, classic)
rig/      bone matrix solver (+ the classic humanoid rig)
clips/    clip sampling/blending (+ the classic humanoid clips)
render/   scene drawing (backdrop, shadows, bubbles) + FFmpeg pipe
          platform.ts keeps the drawing code environment-neutral (Node canvas or browser DOM)
preview/  (src/preview/server.ts + /preview) Vite server and player page
design/   art direction board and reference notes
```

Rendering is deterministic: the same script always yields the same frames.
