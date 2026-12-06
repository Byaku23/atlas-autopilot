#!/usr/bin/env python3
"""Banco de videos de reserva (datos/banco.json).
  python3 eng/banco.py siguiente          -> muestra el siguiente video 'disponible' (menor n), su texto y URLs; sale 3 si el banco está agotado
  python3 eng/banco.py bajar N DIR        -> descarga el MP4 y la portada del video N a DIR y comprueba su huella (IGUAL/DISTINTO)
  python3 eng/banco.py marcar N --fecha ISO --planner URL   -> estado 'publicado' (hacerlo y subir a git tras programar)
  python3 eng/banco.py estado             -> cuántos quedan
"""
import sys, json, os, hashlib, subprocess, urllib.request
P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'datos', 'banco.json')
d = json.load(open(P, encoding='utf-8')); V = d['videos']
def arg(n): return sys.argv[sys.argv.index(n) + 1] if n in sys.argv else None
def get(n): return next(v for v in V if v['n'] == int(n))
cmd = sys.argv[1] if len(sys.argv) > 1 else 'estado'
disp = [v for v in V if v['estado'] == 'disponible']
if cmd == 'estado': print(f"{len(disp)} disponibles de {len(V)}")
elif cmd == 'siguiente':
    if not disp: print('BANCO AGOTADO'); sys.exit(3)
    v = disp[0]; print(json.dumps(v, ensure_ascii=False, indent=1))
    print(urllib.request.urlopen(v['txt_url']).read().decode('utf-8'))
elif cmd == 'bajar':
    v = get(sys.argv[2]); os.makedirs(sys.argv[3], exist_ok=True)
    for k, ext in (('mp4_url', '.mp4'), ('portada_url', '_portada.jpg'), ('txt_url', '.txt')):
        urllib.request.urlretrieve(v[k], os.path.join(sys.argv[3], v['archivo'] + ext))
    h = hashlib.sha256(open(os.path.join(sys.argv[3], v['archivo'] + '.mp4'), 'rb').read()).hexdigest()
    print('IGUAL' if h == v['mp4_sha256'] else 'DISTINTO'); sys.exit(0 if h == v['mp4_sha256'] else 13)
elif cmd == 'marcar':
    v = get(sys.argv[2]); v['estado'] = 'publicado'; v['fecha_programada'] = arg('--fecha'); v['plannerUrl'] = arg('--planner')
    json.dump(d, open(P, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('marcado', v['archivo'])
