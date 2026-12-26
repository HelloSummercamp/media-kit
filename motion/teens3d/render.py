# Renders frames from the built scene. See scene.py for how to run it.
import bpy, sys, os
O, PCT, SAMP, WHICH = sys.argv[sys.argv.index('--')+1:][:4]; S = bpy.context.scene; os.makedirs(O, exist_ok=True); fps = S.render.fps
P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
for d in P.devices: d.use = d.type == 'METAL'
S.render.resolution_percentage = int(PCT); S.cycles.samples = int(SAMP); n = S.frame_end+1
F = [round(float(v)*fps) for v in WHICH[2:].split(',')] if WHICH.startswith('t:') else range(0, n, int(WHICH[6:])) if WHICH.startswith('every:') else range(int(WHICH[5:]), n) if WHICH.startswith('from:') else [f for q in WHICH[7:].split(',') for f in range(int(q.split('-')[0]), int(q.split('-')[1])+1)] if WHICH.startswith('frames:') else range(n)
for f in F: S.frame_set(f); S.render.filepath = os.path.abspath(f'{O}/f{f:04d}.{"png" if S.render.film_transparent else "jpg"}'); bpy.ops.render.render(write_still=True)
print('RENDERED', len(list(F)))
