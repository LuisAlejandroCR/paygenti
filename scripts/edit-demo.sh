#!/usr/bin/env bash
# edit-demo.sh: adds "how it should look" stickers to the raw voice-box demo recording.
# Usage: bash scripts/edit-demo.sh <input.mp4> [output.mp4]
# Sticker text must not contain colons (ffmpeg filter syntax).
# Sticker timing is a fraction of the clip length, so it works without knowing exact cut points.
set -euo pipefail
IN="$1"; OUT="${2:-${IN%.*}-edit.mp4}"
FONT="C\\:/Windows/Fonts/arialbd.ttf"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
t() { awk -v d="$D" -v f="$1" 'BEGIN{printf "%.2f", d*f}'; }

sticker() { # text, x, y, color, start, end, size
  printf "drawtext=fontfile='%s':text='%s':x=%s:y=%s:fontsize=%s:fontcolor=white:box=1:boxcolor=%s@0.92:boxborderw=18:enable='between(t,%s,%s)'," \
    "$FONT" "$1" "$2" "$3" "$7" "$4" "$5" "$6"
}

VF="scale=1920:-2,"
VF+=$(sticker "Paygenti  -  la caja que cobra por voz" "(w-text_w)/2" "40" "0x0070BA" 0 "$(t 0.12)" 54)
VF+=$(sticker "1. Rosa dice  Cobrame 40 pesos" "60" "h-200" "0x003087" "$(t 0.05)" "$(t 0.35)" 46)
VF+=$(sticker "Pantalla  40 MXN  -  Escanea para pagar" "w-text_w-60" "140" "0x0070BA" "$(t 0.25)" "$(t 0.55)" 42)
VF+=$(sticker "El QR sale en la pantalla de la caja" "w-text_w-60" "260" "0xE07B00" "$(t 0.30)" "$(t 0.55)" 40)
VF+=$(sticker "2. El cliente escanea y paga con PayPal (sandbox real)" "60" "h-200" "0x003087" "$(t 0.40)" "$(t 0.75)" 44)
VF+=$(sticker "Version final  -  carcasa impresa 3D + pantalla a color" "60" "140" "0xE07B00" "$(t 0.55)" "$(t 0.80)" 40)
VF+=$(sticker "3. PAGADO  -  solo cuando PayPal captura el dinero" "(w-text_w)/2" "(h-text_h)/2" "0x1E9E4A" "$(t 0.78)" "$(t 1.0)" 60)
VF+="format=yuv420p"

ffmpeg -y -hide_banner -loglevel error -i "$IN" -vf "$VF" -c:v libx264 -preset veryfast -crf 21 -c:a aac -b:a 160k -movflags +faststart "$OUT"
echo "$OUT (${D}s)"
