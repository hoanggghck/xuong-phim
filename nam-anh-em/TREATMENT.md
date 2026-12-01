# Năm anh em — Treatment

Style: **Mid-century Cartoon** (`midcentury-toon`). Language: Vietnamese (voice, captions, titles). 1920×1080, 24 fps, ~43 s.

Cast (from `E:\animation\examples\team.yaml`, redrawn as 1950s geometric figures):

| Who | Figure | Accent colour |
|---|---|---|
| Tú Trần | ox, pilot cap, the captain | mustard |
| Hoàng | pig, round glasses | coral |
| Đức | grey mouse, slim | turquoise |
| Hiếu Trần | chubby mouse in a suit, oval glasses | ink-navy suit, olive tie |
| Tài | calico cat, brown hoodie | tomato |

The jobs each one does in the film are placeholders chosen for an FE team (plan, UI, API, review, deploy); they are easy to swap.

## 1. Three structures

1. **Roll call.** A medallion per member, each says a line about themselves. Simple, but it is a list of portraits, not a use; the style wants a film that *performs* something.
2. **Set-up guide: "how a feature ships", one step per person.** Result first (the feature live on a screen), then five numbered steps, each one held figure doing one hand action on the beat, ending with a route through the five stations that reads as a pattern, and the five standing together.
3. **Do / don't split.** "Working alone" vs "working as five", in two colour blocks. Clever, but it needs a problem the user didn't give us.

**Chosen: 2.** It gives every person one clear action and one sound, keeps the style's "follow along" grammar, and the payoff (the route of five steps turning into one ornament) says "team" without saying it.

## 2. Logline and arc

A new feature goes live; here is how five friends got it there, one step each.

- **Setup**: a finished app card pops live inside a starburst (hook, 0–4 s).
- **Turn**: step five — a beat of total silence before Tài presses deploy.
- **Ending**: the camera pulls back from the button; the five stations, joined by one route, read as a single atomic-age pattern; then the five stand in a row, held still, iris-out on the team.

## 3. Benchmark

- **1950s classroom "how-to" films and UPA-era limited animation.** Learn: one sentence per picture, numbered cards, held bodies with moving hands, colour-plane rooms, cool-jazz combo. Don't take: any character, drawing, lettering, melody or shot.
- **Mid-century appliance manuals.** Learn: medallions, curved arrows, round call-outs. Don't take: any brand or layout.

## 4. Shot list

| # | t | Shot | Camera | Why |
|---|---|---|---|---|
| 1 | 0.0–4.0 | Insert: the app card on a turquoise plane, sunburst behind | slow push 4 % | result first; collect the eye on the thing that shipped |
| 2 | 4.0–8.0 | Title card: script kicker "Năm anh em" + slab "ĐỘI FE · 5 BƯỚC" | dead still, then colour-block wipe up | title ≥ 4 s, page-turn into the steps |
| 3 | 8.0–13.0 | Full: Tú on mustard-free sand plane, plan card on a stand; call-out on the stamp | iris through medallion 1 in; call-out at the action | the stamp is the step |
| 4 | 13.0–18.0 | Full: Hoàng at a big screen, slots a button block into the layout | iris through medallion 2; slow push | the hand placing the block is the step |
| 5 | 18.0–23.0 | Full: Đức plugs a cable into a socket; signal rings | iris through medallion 3; pan along the rings | person → cable → data |
| 6 | 23.0–28.0 | Medium: Hiếu adjusts his glasses, ticks a checklist | iris through medallion 4; tilt following the pen | the one detail-oriented beat |
| 7 | 28.0–33.0 | Full: Tài at a big round button | iris through medallion 5; dead still before the press; iris from the button | silence → click is the turn |
| 8 | 33.0–37.0 | Plan view: five medallions joined by a route that draws one region per beat | pull-back with counter-rotation | five steps become one pattern (native move) |
| 9 | 37.0–43.0 | Wide: the five in a row on cream, caption card, then iris-out | dead still ≥ 3 s, iris-out | the frame to screenshot |

Camera moves used: push, iris through medallion, call-out, pan, tilt, pull-back with counter-rotation, colour-block wipe, dead still, iris-out.

## 5. Beat sheet

| t (s) | Picture | Voice / caption |
|---|---|---|
| 0.3 | app card on plane, sunburst turning | "Một tính năng mới vừa lên production." |
| 1.5 | "LIVE" rubber stamp lands on the card | — |
| 4.0 | title slides in on twos | "Năm anh em. Năm bước. Một tính năng." (4.4) |
| 8.0 | medallion 1 stamps, iris through | "Bước một. Tú chốt kế hoạch." (8.4) |
| 10.5 | Tú stamps "OK" on the plan; tag "Cơ trưởng · lên kế hoạch" | — |
| 13.0 | medallion 2 | "Bước hai. Hoàng dựng giao diện." (13.4) |
| 15.5 | the button block clicks into the screen; tag "Giao diện" | — |
| 18.0 | medallion 3 | "Bước ba. Đức nối API." (18.4) |
| 20.5 | plug goes in; rings + pips; tag "API · 200 OK" | — |
| 23.0 | medallion 4 | "Bước bốn. Hiếu review từng dòng." (23.4) |
| 25.5 | tick lands; tag "Review ✓" | — |
| 28.0 | medallion 5 | "Bước năm. Tài bấm deploy." (28.4) |
| 30.0–30.5 | **silence** (music, room tone, everything) | — |
| 30.5 | press: click, sunburst | tag "Deploy" |
| 33.0 | pull-back, route draws through 5 stations | "Không ai làm một mình." (33.4) |
| 37.0 | five in a row, held | "Năm anh em. Một đội." (37.5) |
| 42.0–43.0 | iris-out on the row | — |

## 6. Cue map

- 120 bpm, 4/4, one bar = 2.0 s. Every step starts on a downbeat-pair (8, 13, 18, 23, 28 are bar-and-a-half boundaries: steps are 2.5 bars, the medallion stamp falls on beat 1 of each).
- Action beats at step + 2.5 s (beat 6 of the step).
- **Hook (0–4)**: vibraphone chord + flute pickup, brushes; stamp at 1.5 on a rim knock.
- **Title (4–8)**: full combo enters: walking pizzicato bass, brushes, vibes comp, flute melody.
- **Steps (8–33)**: each step its own vibraphone chord (I, vi, ii, V, then IV→V for deploy). Bass walks, brushes. Step 4 halves the feel. Step 5: drop-out at 30.0, full stop 30.0–30.5.
- **Payoff (33–37)**: move up a step; vibes arpeggio, the five step chords return one per station as the route reaches it; celesta sparkles.
- **End (37–43)**: flute melody resolves, sticks on ride to finish, final vibes glissando at 42.0, tail rings over the iris.

## 7. Sound design

| Section | Ambience | Foley | Music |
|---|---|---|---|
| Hook | warm room tone | rubber stamp thud (1.5) | vibes chord, flute pickup |
| Title | room tone | paper swish on wipe (7.6) | combo enters |
| Steps | room tone + mantel-clock tick on the beat | medallion stamp (each step), iris "shhk"; Tú: stamp; Hoàng: plastic click; Đức: plug + rising pips; Hiếu: pen scratch + tick; Tài: big button click | walking combo, one chord per step |
| Turn | **silence** 30.0–30.5 | the click is the first sound back | out, then back on 30.5 |
| Payoff | room tone | pen scratch as the route draws, ding per station | up a step, the five chords |
| End | room tone alone 37.0–37.5 | iris "shhk" at 42 | flute resolve, glissando |

J-cuts: each step's voice line starts 0.4 s after the medallion, while the iris is still opening; the hook's vibes tail rings over the title wipe (L-cut).

## 8. Titles and captions

- Kicker: **Lobster** (a 1950s-feeling script with Vietnamese glyphs; Oleo Script has none).
- Titles, numerals, headers: **Alfa Slab One** (has Vietnamese), ink over an offset colour plate.
- Body, tags, captions: **Lexend** 500/600 (geometric sans with Vietnamese; Jost has none).
- Caption card bottom-centre, ~40 px, paper slab with thin broken ink border, small turning stars at the ends. Captions follow the voice lines.
- Step header: ink disc with paper numeral, "BƯỚC n / 5", title on a cream plate, slides in on twos.

## 9. Voice

Microsoft neural Vietnamese voice via edge-tts (`vi-VN-NamMinhNeural`, calm classroom delivery, slightly slow). Online.
