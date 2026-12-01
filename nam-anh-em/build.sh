#!/bin/sh
# Rebuild "Năm anh em" from scratch: sh build.sh   (Git Bash on Windows, or any POSIX shell)
# Needs the Lemo-Opuscar library (LIB), Node 20+, ffmpeg 7+ on PATH, and a network connection for the voice.
set -e
LIB=${LIB:-/c/Users/PC10/lemo-opuscar}
export LIB PYTHONUTF8=1 HF_HUB_DISABLE_SYMLINKS_WARNING=1
HERE=$(cd "$(dirname "$0")" && pwd)
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }
PY="$LIB/.venv/Scripts/python.exe"; [ -x "$PY" ] || PY="$LIB/.venv/bin/python"
cd "$LIB"
"$PY" core/audio/sampler.py --need "$HERE/music/score.py"                                       # sample libraries first
"$PY" core/tts/tts_zh.py "$HERE/lines.json" "$HERE/voices" --voice vi-VN-NamMinhNeural --rate=-6%  # 1. voice (edge-tts, online)
WHISPER_MODEL=small "$PY" core/tts/asr_check.py "$HERE/lines.json" "$HERE/voices" --lang vi         # 2. every line transcribes back
"$PY" "$HERE/music/score.py"                                                                    # 3. score -> music/score.wav
node core/render/events.mjs "$HERE"                                                             # 4. picture events -> events.json
"$PY" "$HERE/mix.py"                                                                            # 5. foley + voice + ducking + silences
node "$HERE/tools/srt.mjs" > "$HERE/out/cues.json" && "$PY" core/render/srt.py "$HERE/out/cues.json" "$HERE/subtitles_vi.srt"   # 6. captions
node core/render/video.mjs "$HERE" --fps 24 --workers 4 --out "$HERE/out/video.mp4"              # 7. frames
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/nam-anh-em.mp4" 24 3      # 8. -14 LUFS, light grain
node core/render/still.mjs "$HERE" 40.5 --q nosubs=1 --prefix poster_ --out "$HERE/out/still" && cp "$HERE/out/still/poster_40.5.jpg" "$HERE/poster.jpg"
