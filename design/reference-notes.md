# Reference: "Claude Làm Nhân Vật 2D?" (YouTube, channel "Đất", 20 min)

https://www.youtube.com/watch?v=mZvDTFSCq5M — notes taken from the video's transcript and frames.

## Tools mentioned

| Tool | Used for |
|------|----------|
| Claude Code (Code tab of the Claude app) | everything; one project folder per project |
| Python → SVG → PNG | each character is a Python script that reads the style rules and emits SVG |
| Adobe Animate motion plugin (preset buttons: shake, nod, head shake, startle, walk) | Claude read how each preset lays out frames and turned that into a timing table |
| Animate-made smoke effect file | sample for the brawl smoke cloud (redrawn, not copied) |
| HyperFrames | finding free sound effects and syncing them to impact frames |
| ElevenLabs (suggested) | higher quality sound |
| Claude Skill | the whole workflow packaged for reuse |

No MCP server is named in the video.

## Workflow (4 steps)

1. **Collect many samples**: 12 images / 29 characters of one style, so rules come from what repeats, not one picture.
2. **Make Claude measure, never "describe"**: small scripts count skin pixels, outline thickness, shading ratio → a numeric rule sheet (~2% error).
3. **Build, then compare side by side and critique**: short critiques ("try again") work; crop the exact detail and attach an image; avoid vague words like "improve" (they make the model add detail that breaks the style).
4. **Package as a Skill**: description (when to trigger), `skill.md` with two procedures (create character / make animation), reference docs (rule sheet, new-character guide, catalogue of moves, camera, effects, sounds), tool kit (character sources, motion library, export command with self-checks, sample scene), and **a list of past mistakes and fixes**.

## Style rules (unit D = head width)

- Total height ≈ 2.2 D, body ≈ 1.1 D, outline 0.045 D (D = 200 px → 9 px line).
- No neck (chin sits on the body), no legs, body is a closed tube; 24 of 29 samples have no arms.
- House rules added on top: 3/4 view facing right; never draw arms — hands float beside the body only when acting; no mouth by default; every human character has 6 expressions.
- Expressions: neutral, happy, angry, sad, surprised, scared — mostly eyes + brows; mouth only at peaks and kept tiny.
  Symbols: angry = red vein mark on the forehead, sad = tear, scared = three purple lines + sweat drop.
- Shared functions for head/body/hands/face; characters only change hair, outfit and held prop. Fixing one shared function updates the whole cast.
- Real people: humorous but never mocking; identify via well-known symbols (hair, outfit, prop).

## Motion timing (from the Animate presets, 24 fps)

- Shake: 5 positions, 2 frames apart, each a small random offset, **held** (no tweening).
- Nod: head rotates 20° around the neck pivot, each beat held 3 frames.
- Walk: 20-frame cycle, body bobs twice per cycle; without legs it becomes bob + slight lean + slide, hands/props sway slightly.
- Smoke: 4 drawings, each held 2 frames at 30 fps, looping; light grey fill, darker back edge, moving black streaks, small puffs flying out, black ink outline.

## Scene craft

- Fight scenes split into beats (face-off → attack → counter → finish), each with title text slams, trails, afterimages, white flash, stars, camera shake.
- Camera follows action: push in on wind-up, pan with dashes, jolt on impact, widen on jumps, small shake on landing.
- Layer order matters: body < impact star < hands < text; props must sit above hands.
- Bugs caught by eye, not tests: characters snapping back to their start positions between beats; check continuity across beats.
- Free sounds often need attribution — keep a credits list for the video description.
