#!/bin/bash
# hd.sh ENTRADA.mp4 SALIDA.mp4 : pasa un video 720x1280 a 1080x1920 con más bitrate (Instagram recomprime menos y se ve mejor).
# Mismo archivo para TODAS las redes. Para el banco: comprobar primero la huella del original (banco.py bajar) y luego ejecutar esto.
set -e
ffmpeg -y -hide_banner -loglevel error -i "$1" -vf "scale=1080:1920:flags=lanczos" -c:v libx264 -preset slow -crf 18 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -profile:v high -r 30 -c:a copy -movflags +faststart "$2.tmp.mp4"
# Portada (regla 2026-12-29): primer cuadro = un fotograma con contenido del propio video; deja también el JPG para YouTube
python3 -I "$(dirname "$0")/portada.py" "$2.tmp.mp4" "${2%.mp4}_portada.jpg" --incrustar "$2"
rm -f "$2.tmp.mp4"
ffprobe -v error -show_entries stream=width,height,bit_rate -of csv=p=0 "$2"; ls -l "$2"
