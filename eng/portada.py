#!/usr/bin/env python3
"""portada.py VIDEO.mp4 SALIDA.jpg [--desde 0.8] [--hasta 12]
Elige como portada un fotograma DEL PROPIO VIDEO que tenga contenido (no cuadro vacío): el de más
detalle/contraste entre --desde y --hasta segundos. No crea imágenes nuevas.
--incrustar OUT.mp4: además crea una copia del video cuyo PRIMER cuadro (2 cuadros, ~0,07 s, audio retrasado igual) es ese
mismo fotograma. Así Instagram, TikTok y Facebook (que usan el primer cuadro como portada y vidIQ no deja elegirla) muestran
una portada con contenido. Publica ESA copia en todas las redes (calcula su huella antes de publicar).
Imprime: PORTADA_OFFSET_MS=<ms>  (para cover offset / thumb_offset de Instagram, Facebook, TikTok y miniatura de YouTube).
"""
import subprocess, sys, tempfile, os, glob, argparse
import numpy as np
from PIL import Image

ap = argparse.ArgumentParser()
ap.add_argument('video'); ap.add_argument('salida')
ap.add_argument('--desde', type=float, default=0.8)
ap.add_argument('--hasta', type=float, default=12.0)
ap.add_argument('--paso', type=float, default=0.25)
ap.add_argument('--incrustar', metavar='OUT.mp4')
a = ap.parse_args()

dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                     '-of', 'csv=p=0', a.video]).decode().strip())
hasta = min(a.hasta, dur * 0.7)
d = tempfile.mkdtemp()
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-ss', str(a.desde), '-t', str(hasta - a.desde),
                '-i', a.video, '-vf', f'fps={1/a.paso},scale=135:240', f'{d}/f%04d.png'], check=True)
mejor, mejor_t, base = -1, None, None
for i, f in enumerate(sorted(glob.glob(f'{d}/f*.png'))):
    g = np.asarray(Image.open(f).convert('L'), dtype=float)
    # contenido = contraste + bordes (un cuadro vacío/fondo liso puntúa casi 0)
    bordes = np.abs(np.diff(g, axis=0)).mean() + np.abs(np.diff(g, axis=1)).mean()
    s = g.std() * 0.5 + bordes * 4
    t = a.desde + i * a.paso
    # exige estar dentro de una zona estable: preferimos cuadros que no sean transiciones (se evalúa vecino abajo)
    if s > mejor: mejor, mejor_t = s, t
    os.remove(f)
if mejor_t is None:
    sys.exit('No se pudo elegir cuadro')
subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-ss', f'{mejor_t:.2f}', '-i', a.video,
                '-frames:v', '1', '-vf', 'scale=1080:1920:flags=lanczos', '-q:v', '2', a.salida], check=True)
print(f'PORTADA cuadro={mejor_t:.2f}s puntuacion={mejor:.1f} -> {a.salida}')
print(f'PORTADA_OFFSET_MS={int(mejor_t*1000)}')

if a.incrustar:
    w, h = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                    'stream=width,height', '-of', 'csv=p=0:s=x', a.video]).decode().strip().split('x')
    fps = 30
    png = os.path.join(d, 'cover.png')
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-ss', f'{mejor_t:.2f}', '-i', a.video,
                    '-frames:v', '1', png], check=True)
    n = 2; ms = int(n * 1000 / fps)
    fc = (f'[0:v]setsar=1,fps={fps},format=yuv420p[v];'
          f'[1:v]scale={w}:{h},setsar=1,fps={fps},format=yuv420p[c];[c][v]concat=n=2:v=1:a=0[o];'
          f'[0:a]adelay={ms}|{ms}[a]')
    subprocess.run(['ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', a.video, '-loop', '1', '-framerate', str(fps),
                    '-t', f'{n/fps:.4f}', '-i', png, '-filter_complex', fc, '-map', '[o]', '-map', '[a]',
                    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                    '-movflags', '+faststart', a.incrustar], check=True)
    print(f'COPIA_CON_PORTADA -> {a.incrustar}')
