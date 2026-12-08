# Chuyện tình Hoàng & Vân

Everything for the series lives in this folder: scripts, cast, sets, props, audio and the mixer.
Only the renderer itself (`src/`) is outside.

## Episodes

| Key | Title | Length | Sound |
|---|---|---|---|
| `tap-1` | Mẹ dắt đi xem mắt | 4:42 | Done |
| `tap-2` | Buổi hẹn đầu tiên | 4:23 | Done |
| `tap-3` | Để Vân suy nghĩ | 4:41 | Done |
| `tap-4` | Đèn xanh | 6:02 | Done |
| `tap-5` | Lắc tay chữ Love | 4:43 | Done |
| `tap-6` | Nón đôi và tin nhắn đã gửi | 6:39 | Done |

## Layout

```
episodes/     tap-N.gen.mjs   the script you edit: dialogue, staging, shots
              tap-N.yaml      generated scene, do not edit
              tap-N.cues.json generated audio cue sheet, do not edit
kit/          index.mjs       import the core kit from here
              stage.mjs       shape primitives, sets
              props.mjs       plants, phones, icons, colour helpers
              cast.mjs        every character and outfit, and their heights
              sets.mjs        shared locations: cafe, restaurant, street, furniture (bed, sofas)
              timeline.mjs    time, camera, dialogue, subtitles, audio cues, output
kit/places/   nha-hoang.mjs   Hoàng's home: front, facade, living, sofaCorner, diningRoom/dining, kitchen,
                              balcony, hoangRoom (desk), bedroomSick (bed), mirrorRoom
              nha-van.mjs     Vân's home: vanRoom (bedroom), living, front (lane and gate; day, night, rain)
kit/assets/   effects         emotion marks, strokes, fire, steam, helmet
              food-and-kitchen, trips, kite-park, night-gate, phone-chat, saigon, gia-dinh-park, quan-7
audio/shared/ effects (s_*) and music (m_*) used by any episode
audio/tap-N/  voices of that episode: n* narrator, h* Hoàng, a* or v* Vân, m01... the mothers, t* aunt
mix.mjs       lays the audio under a silent render; per-episode levels are at the top
```

Every episode, `tap-1` included, imports the kit. A room or front of either home is drawn only by
`kit/places/`, so it looks the same in every episode: import the file as a namespace
(`import * as nhaHoang from '../kit/places/nha-hoang.mjs'`, then `nhaHoang.living(S)`). The bedrooms
(`hoangRoom`, `mirrorRoom`, `vanRoom`) are also exported from `kit/index.mjs`. Change a home there, never in an
episode; wall and floor colours are in `LIVING` and `ROOM` at the top of `nha-hoang.mjs`.
Files in `kit/assets/` are imported by name because some reuse a name (`park`, `pan`).
Props that depend on one episode's own sets stay in that episode's script.

## Build (from the repo root)

```sh
node series/chuyen-tinh-hoang-van/episodes/tap-N.gen.mjs
pnpm render series/chuyen-tinh-hoang-van/episodes/tap-N.yaml -o out/chuyen-tinh-hoang-van/tap-N.mp4
node series/chuyen-tinh-hoang-van/mix.mjs tap-N
```

To join all episodes into one film (`out/chuyen-tinh-hoang-van/tron-bo.final.mp4`): `node series/chuyen-tinh-hoang-van/mix.mjs full`.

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
3. Put reusable characters in `kit/cast.mjs`, rooms of Hoàng's or Vân's home in `kit/places/`, other reusable
   places or props in `kit/`.
4. Once the picture is approved, add voices to `audio/tap-N/` and levels to `mix.mjs`.
5. Add the episode to the table above.
