# Chuyện tình Hoàng & Vân

Everything for the series lives in this folder: scripts, cast, sets, props, audio and the mixer.
Only the renderer itself (`src/`) is outside.

## Episodes

| Key | Title | Length | Sound |
|---|---|---|---|
| `tap-1` | Mẹ dắt đi xem mắt | 4:42 | Done |
| `tap-2` | Buổi hẹn đầu tiên | 4:23 | Done |
| `tap-3` | Để Vân suy nghĩ | 4:41 | Done |
| `tap-4` | Đèn xanh | 4:24 | Not recorded yet: no clips in `audio/tap-4`, no entry in `mix.mjs` |

## Layout

```
episodes/     tap-N.gen.mjs   the script you edit: dialogue, staging, shots
              tap-N.yaml      generated scene, do not edit
              tap-N.cues.json generated audio cue sheet, do not edit
kit/          index.mjs       import the core kit from here
              stage.mjs       shape primitives, sets
              props.mjs       plants, phones, icons, colour helpers
              cast.mjs        every character and outfit, and their heights
              sets.mjs        shared locations: cafe, bedrooms, restaurant, street, furniture
              timeline.mjs    time, camera, dialogue, subtitles, audio cues, output
kit/assets/   effects         emotion marks, strokes, fire, steam, helmet
              food-and-kitchen, trips, kite-park, night-gate, phone-chat, saigon, park-bench
audio/shared/ effects (s_*) and music (m_*) used by any episode
audio/tap-N/  voices of that episode: n* narrator, h* Hoàng, a* or v* Vân, m01... the mothers, t* aunt
mix.mjs       lays the audio under a silent render; per-episode levels are at the top
```

Files in `kit/assets/` are imported by name because some reuse a name (`park`, `pan`).
`tap-1` is self-contained: it predates the kit and keeps its own copy of the helpers.
Props that depend on one episode's own sets stay in that episode's script.

## Build (from the repo root)

```sh
node series/chuyen-tinh-hoang-van/episodes/tap-N.gen.mjs
pnpm render series/chuyen-tinh-hoang-van/episodes/tap-N.yaml -o out/chuyen-tinh-hoang-van/tap-N.mp4
node series/chuyen-tinh-hoang-van/mix.mjs tap-N
```

The final film is `out/chuyen-tinh-hoang-van/tap-N.final.mp4`. After adding or replacing clips run
`node series/chuyen-tinh-hoang-van/mix.mjs probe`, then the three steps again.

## Voices (ElevenLabs)

One voice per role for the whole series; never mix two voices for one role.

| Role | Voice | Id |
|---|---|---|
| Hoàng and narrator | Cuong, Southern Vietnamese Cinematic | `oDwTDN34TJi6YiaJ8uzb` |
| Vân | Trinh, Warm Friendly Southern Female | `wNIlvivdKWrH2EYecesx` |
| Both mothers | Phương Hằng | `DJShP9L4XVIxayLbFzlo` |

Approve the silent picture before recording any audio.

## New episode

1. Create `episodes/tap-N.gen.mjs`, importing from `../kit/index.mjs` and `../kit/assets/*.mjs`.
2. Start with `loadAudio('tap-N', { 'spoken line': 'clip key' })`, end with `writeFilm('tap-N', { title, outScale: 1.5 })`.
3. Put reusable characters in `kit/cast.mjs` and reusable places or props in `kit/`.
4. Once the picture is approved, add voices to `audio/tap-N/` and levels to `mix.mjs`.
5. Add the episode to the table above.
