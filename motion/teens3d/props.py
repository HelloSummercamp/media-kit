# Gets the Meshy models ready to act: lighter, headphones spread to fit the e, car cut into body, neck, head and four wheels.
# blender -b -P motion/teens3d/props.py   reads out/logo3d/meshy/*.glb, writes art/teens-props/*.glb
import bpy, math, numpy as np
def load(n, ratio):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f'out/logo3d/meshy/{n}.glb'); o = next(o for o in bpy.data.objects if o.type == 'MESH')
    bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply()
    d = o.modifiers.new('d', 'DECIMATE'); d.ratio = ratio; bpy.ops.object.modifier_apply(modifier='d')
    for i in bpy.data.images:
        if i.size[0] > 2048: i.scale(2048, 2048)
    return o
def pts(o): p = np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get('co', p); return p.reshape(-1, 3)
def put(o, p): o.data.vertices.foreach_set('co', p.ravel()); o.data.update()
def save(n): bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=f'art/teens-props/{n}.glb', export_image_format='JPEG', export_image_quality=90, use_selection=True, export_normals=False)
# headphones: open the band, turn the cups with it
o = load('phones', .12); p = pts(o); zc, R, k = .06, .80, .6; q = p.copy(); x, z = p[:, 0], p[:, 2]-zc; R2 = R/k; top = zc+R
up = z >= 0; a = np.arctan2(x, z); r = np.hypot(x, z); rr = R2+(r-R); q[up, 0] = (rr*np.sin(a*k))[up]; q[up, 2] = (top-R2+rr*np.cos(a*k))[up]
for s in (-1, 1):
    m = ~up & (x*s > 0); th = math.pi/2*(1-k); e = math.pi/2*k; hx, hz = R2*math.sin(e), top-R2+R2*math.cos(e); dx, dz = x[m]*s-R, z[m]; q[m, 0] = s*(hx+dx*math.cos(th)-dz*math.sin(th)); q[m, 2] = hz+dx*math.sin(th)+dz*math.cos(th)
put(o, q); o.name = 'phones'; print('PHONES', q.min(0).round(2), q.max(0).round(2)); save('phones')
# car
o = load('car', .14); o.name = 'body'; p = pts(o)
def cut(name, f):
    global o; me = o.data; p = pts(o); sel = f(p); fs = np.array([all(sel[v] for v in g.vertices) for g in me.polygons]); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT'); me.polygons.foreach_set('select', fs)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='SELECTED'); bpy.ops.object.mode_set(mode='OBJECT'); n = next(x for x in bpy.context.selected_objects if x != o); n.name = name; return n
bpy.context.tool_settings.mesh_select_mode = (False, False, True)
def pivot(n, c): q = pts(n); put(n, q-np.array(c)); n.location = c; print(n.name, len(q), np.round(c, 3), q.min(0).round(2), q.max(0).round(2))
for i, (sx, sy) in enumerate([(-1, -1), (-1, 1), (1, -1), (1, 1)]):
    w = cut(f'wheel{i}', lambda p: (p[:, 1]*sy > .475) & (p[:, 0]*sx > -.02) & (p[:, 2] < .0)); q = pts(w); pivot(w, ((q[:, 0].min()+q[:, 0].max())/2, 0, (q[:, 2].min()+q[:, 2].max())/2))
h = cut('head', lambda p: (p[:, 2] > .30) & (p[:, 0] < -.1)); n = cut('neck', lambda p: (p[:, 2] > .115) & (p[:, 0] < -.18)); q = pts(n); cx = (q[:, 0].min()+q[:, 0].max())/2; pivot(h, (cx, 0, .31)); pivot(n, (cx, 0, .11)); pivot(o, (0, 0, 0)); save('car')
