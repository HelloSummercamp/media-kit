# Summercamp Teens logo animation in Blender: the five tiles are the characters. No faces, no words, just the logo.
# Build:  blender -b -P motion/teens3d/scene.py -- <wide|story> <outdir> [intro|loop] [violet|clear]   (loop = everyone stays in place; clear = see-through, floor shadows only)
# Render: blender -b out/logo3d/wide.blend -P motion/teens3d/render.py -- <outdir> <scale%> <samples> <all | every:3 | t:0.5,1.2>
import bpy, json, math, sys, os
from math import sin, cos, pi, exp, radians as R
A = sys.argv[sys.argv.index('--')+1:]; FMT, OUT = A[0], A[1]; PIECE = A[2] if len(A) > 2 else 'intro'; CLEAR = len(A) > 3 and A[3] == 'clear'
FPS, DUR = 30, 9.5 if PIECE == 'intro' else 6.0; N = int(FPS*DUR)
J = json.load(open('out/logo3d/shapes.json')); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; COL = S.collection
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
lin = lambda h: tuple((lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2], 16)/255) for i in (1, 3, 5)) + (1,)
INK, LIME, CYAN, CORAL, VIOLET, PINK, WHITE = '#15131F', '#C8F03C', '#4CC9F0', '#FF6F59', '#9B7BFF', '#FF9AD5', '#FFFFFF'
def mat(n, h, rough=.38, coat=.25, sss=.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for k, v in (('Base Color', lin(h)), ('Roughness', rough), ('Coat Weight', coat), ('Coat Roughness', .2), ('Subsurface Weight', sss), ('Subsurface Scale', .08)): b.inputs[k].default_value = v
    return m
M = {h: mat(h, h if h != WHITE else '#F6F4F8', sss=.12) for h in (LIME, CYAN, CORAL, PINK, WHITE)}; M[INK] = mat('ink', '#100E18', .42, .08); M['set'] = mat('set', '#8E70F6', .8, 0); M['purple'] = mat('purple', '#6A45E8'); M['glass'] = mat('glass', '#08070D', .08, 1)
# ---------- geometry
def link(o, parent=None, loc=(0, 0, 0)):
    if o.name not in COL.objects: COL.objects.link(o)
    o.parent = parent; o.location = loc; return o
def empty(n, parent=None, loc=(0, 0, 0)): return link(bpy.data.objects.new(n, None), parent, loc)
def slab(name, polys, depth, bev, material, voxel=None):  # outline standing up in XZ, facing the camera (-Y), centred on its depth
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = depth/2-bev; c.bevel_depth = bev; c.bevel_resolution = 5; c.offset = -bev
    for p in polys:
        s = c.splines.new('POLY'); s.points.add(len(p)-1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, p): q.co = (x, y, 0, 1)
    o = bpy.data.objects.new(name, c); COL.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    for v in me.vertices: x, y, z = v.co; v.co = (x, -z, y)
    o = bpy.data.objects.new(name, me); COL.objects.link(o)
    me.materials.clear(); me.materials.append(material)
    if voxel:
        w = o.modifiers.new('w', 'WELD'); w.merge_threshold = 1e-4
        r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; r.use_smooth_shade = True; s = o.modifiers.new('s', 'SMOOTH'); s.iterations = 4 if voxel > .01 else 2; s.factor = .5
        dg = bpy.context.evaluated_depsgraph_get(); me2 = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o.modifiers.clear(); o.data = me2; me2.materials.clear(); me2.materials.append(material)
    else:
        me.shade_smooth(); me.set_sharp_from_angle(angle=R(40))
    return o
def prim(kind, material, parent, loc, scale=(1, 1, 1), rot=(0, 0, 0), bev=0, **k):
    getattr(bpy.ops.mesh, f'primitive_{kind}_add')(**k); o = bpy.context.object; o.scale = scale; bpy.ops.object.transform_apply(scale=True, location=False, rotation=False)
    o.parent = parent; o.location = loc; o.rotation_euler = rot; o.data.materials.append(material); o.data.shade_smooth()
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 5; b.limit_method = 'ANGLE'; o.data.set_sharp_from_angle(angle=R(180))
    return o
def tube(pts, r, material, parent):
    c = bpy.data.curves.new('tube', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; c.use_fill_caps = True; s = c.splines.new('NURBS'); s.points.add(len(pts)-1); s.use_endpoint_u = True; s.order_u = 3
    for q, p in zip(s.points, pts): q.co = (*p, 1)
    c.materials.append(material); return link(bpy.data.objects.new('tube', c), parent)
# The set: one violet sweep, floor into wall
WALL, CR = 2.6, 2.3; prof = [(-60, 0)]+[(WALL-CR+CR*sin(a), CR-CR*cos(a)) for a in [i/64*pi/2 for i in range(65)]]+[(WALL, 40)]
me = bpy.data.meshes.new('set'); n = len(prof); me.from_pydata([(x, y, z) for x in (-60, 60) for y, z in prof], [], [(i, i+n, i+n+1, i+1) for i in range(n-1)]); me.shade_smooth(); me.materials.append(M['set']); link(bpy.data.objects.new('set', me)); me.flip_normals(); bpy.data.objects['set'].visible_diffuse = False  # keeps the brand colours clean: no violet light bouncing onto them
# Tiles, exactly as in the stacked logo (100 logo units = 1), a touch smaller so neighbours stand side by side
KS = 8.683/6.07; TS = 1.27*KS*.93; STEP = 1.2*KS; X = [-4.3415+.635*KS+i*STEP for i in range(5)]; HALF = TS/2
SPEC = [(LIME, (41, 41, 41, 41), -6), (CYAN, (63.5,)*4, 5), (CORAL, (63.5, 63.5, 32, 32), -3), (WHITE, (32, 63.5, 63.5, 63.5), 6), (PINK, (70, 18, 70, 18), -5)]
LH = {0: .66, 1: .545, 2: .545, 3: .54, 4: .545}
def rounded(rs):
    r = [min(q, 63.5)/127*TS if q < 63.5 else q/127*TS for q in rs]; h = HALF; out = []
    for (cx, cz, a0), q in zip(((-1, 1, 180), (1, 1, 90), (1, -1, 0), (-1, -1, -90)), r):
        ox, oz = cx*(h-q), cz*(h-q)
        for k in range(25): a = R(a0-90*k/24); out.append((ox+q*cos(a), oz+q*sin(a)))
    return out
class Tile: pass
T = []
for i, (c, rs, tilt) in enumerate(SPEC):
    o = Tile(); o.poly = rounded(rs); o.tilt = R(tilt); o.base = empty(f'base{i}'); o.mid = empty(f'mid{i}', o.base)
    k = KS*.93/100; ps = J['tiles'][i]; xs = [p[0] for q in ps for p in q]; ys = [p[1] for q in ps for p in q]; mx, my = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2
    body = slab(f'tile{i}', [o.poly], .52, .13, M[c], .022); face = slab(f'letter{i}', [[((x-mx)*k, -(y-my)*k) for x, y in q] for q in ps], .11, .012, M[INK], .008)
    for v in face.data.vertices: v.co.y -= .245
    with bpy.context.temp_override(active_object=body, selected_editable_objects=[body, face]): bpy.ops.object.join()  # one piece, so body and letter bend together
    link(body, o.mid)
    o.bends = []
    for ax, rz in ((0, 0), (0, pi/2)):  # nod (towards camera), then side bend
        e = empty(f'bend{i}{ax}{rz:.0f}', o.mid, (0, 0, -HALF)); e.rotation_euler = (0, 0, rz); ms = []
        for g in (body,): m = g.modifiers.new('bend', 'SIMPLE_DEFORM'); m.deform_method = 'BEND'; m.deform_axis = 'X'; m.origin = e; m.angle = 0; ms.append(m)
        o.bends.append(ms)
    o.floor = lambda a, P=o.poly: -min(-x*sin(a)+z*cos(a) for x, z in P); T.append(o)
# The word, one object per letter, mounted on the wall above
WZ = 2.215; PK = 1+(WALL-.4)/25; W = []
for i, ps in enumerate(J['word']):
    pts = [((x/100-4.3415), -y/100) for q in ps for x, y in q]; cx = (min(p[0] for p in pts)+max(p[0] for p in pts))/2; cz = .28
    o = slab(f'word{i}', [[(x/100-4.3415-cx, -y/100-cz) for x, y in q] for q in ps], .42, .028, M[WHITE]); o.location = (cx, WALL-.2, WZ+cz); W.append((o, cx*PK, 4.92+(WZ+cz-4.92)*PK))
# Props, made with Meshy from our own stickers (see meshy.mjs and props.py)
def prop(n):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f'art/teens-props/{n}.glb'); got = {o.name.split('.')[0]: o for o in set(bpy.data.objects)-before if o.type == 'MESH'}
    for o in got.values(): o.rotation_mode = 'XYZ'; o.data.shade_smooth()
    return got
def fit(o, parent, loc, k): o.parent = parent; o.location = loc; o.rotation_euler = (0, 0, 0); o.scale = (k, k, k)
HP = empty('headphones', T[2].base); fit(prop('phones')['phones'], HP, (0, 0, .02), .70)
CK = 1.35; CAR = empty('car'); PC = prop('car'); at = lambda n: PC[n].location.copy(); A_ = {n: at(n) for n in PC}; GZ = .707*CK; DECK = .13*CK+GZ
CB = empty('carbody', CAR, (0, 0, GZ)); fit(PC['body'], CB, (0, 0, 0), CK); NECK = empty('neck', CB, A_['neck']*CK); fit(PC['neck'], NECK, (0, 0, 0), CK); HEAD = empty('head', NECK, (A_['head']-A_['neck'])*CK); fit(PC['head'], HEAD, (0, 0, 0), CK)
WH = []
for i in range(4): g = empty('wheel', CAR, A_[f'wheel{i}']*CK+__import__('mathutils').Vector((0, 0, GZ))); fit(PC[f'wheel{i}'], g, (0, 0, 0), CK); WH.append(g)
# ---------- acting
ss = lambda q: (lambda u: u*u*(3-2*u))(max(0, min(1, q))); mix = lambda a, b, q: a+(b-a)*q
def kf(t, ks):  # eased track
    if t <= ks[0][0]: return ks[0][1]
    for (a, x), (b, y) in zip(ks, ks[1:]):
        if t < b: return mix(x, y, ss((t-a)/(b-a)))
    return ks[-1][1]
ring = lambda t, t0, amp, d=6, w=17: 0 if t < t0 else amp*exp(-d*(t-t0))*sin(w*(t-t0))  # a knock that wobbles out
class Hop:
    def __init__(s, a, b, x0, x1, h, sq=.26, ant=.13, flip=0): s.__dict__.update(a=a, b=b, x0=x0, x1=x1, h=h, sq=sq, ant=ant, flip=flip)
def hops(t, L, x):  # -> x, z, stretch, lean, flip
    z, s, lean, flip = 0, 1, 0, 0
    for p in L:
        if t >= p.b: q = t-p.b; x = p.x1; flip += p.flip; s = mix(1.12, 1-p.sq, q/.05) if q < .05 else 1-p.sq*exp(-7*(q-.05))*cos(18*(q-.05)); lean = -.10*math.copysign(1, p.x1-p.x0)*exp(-8*q)*cos(15*q) if abs(p.x1-p.x0) > .3 else 0
        elif t >= p.a: u = (t-p.a)/(p.b-p.a); x = mix(p.x0, p.x1, u); z = p.h*4*u*(1-u); s = (mix(.76, 1.2, u/.18) if u < .18 else mix(1.2, .98, ss((u-.18)/.32)) if u < .5 else mix(.98, 1.12, ss((u-.5)/.5))); d = max(-1, min(1, (p.x1-p.x0)/2.5)); lean = .26*d*(1-2*u); flip += p.flip*(.35*u+.65*ss(u))
        elif t >= p.a-p.ant: q = ss((t-p.a+p.ant)/p.ant); s = mix(s, .76, q); d = max(-1, min(1, (p.x1-p.x0)/2.5)); lean = mix(lean, .2*d, q)
    return x, z, s, lean, flip
JUMP = [Hop(7.36+i*.035, 7.80+i*.035, X[i], X[i], .62, .3, .24) for i in range(5)]
def look(i, t): return kf(t, [(5.62+i*.05, 0), (5.85+i*.05, .55-.05*i), (6.45, .5-.05*i), (6.95, 0)]) if i < 4 else 0  # everyone looks for the late one
def domino(i, t): return ring(t, 6.80+(3-i)*.07, -.22+.035*(3-i), 5.5, 13) if i < 4 else 0
def pose(i, t):  # x y z stretch lean yaw nod spin sidebend
    y = yaw = nod = spin = side = 0
    if i == 0:
        # the gymnast: somersault in, bounce, double somersault, stick the landing; later a backflip out of e's way
        x, z, s, lean, spin = hops(t, [Hop(.10, .62, -7.0, -2.7, 1.5, .3, .13, 2*pi), Hop(.70, 1.42, -2.7, 0, 2.0, .36, .06, 4*pi), Hop(2.42, 2.60, 0, 0, .45, .16, .06), Hop(2.78, 3.24, 0, X[0], 1.9, .3, .15, -2*pi), Hop(4.2, 4.46, X[0], X[0], .4, .2, 0)]+JUMP[:1], -6.6)
        lean += ring(t, 1.47, .34, 5.5, 15); yaw = kf(t, [(1.76, 0), (1.92, -.7), (2.07, -.7), (2.27, .8), (2.66, .8), (2.95, 0)]); nod = kf(t, [(1.76, 0), (1.92, .2), (2.05, .22), (2.2, -.1), (2.38, .3), (2.5, -.25), (2.75, 0)]); side = kf(t, [(1.76, 0), (1.93, -.22), (2.05, -.25), (2.3, .3), (2.5, 0)])
        lean += ring(t, 3.34, -.30, 5, 13)+ring(t, 8.42, .16, 5, 12); yaw += kf(t, [(8.2, 0), (8.38, .38), (8.62, .38), (8.86, 0)])
    if i == 1:
        x = 10 if t < 2.35 else mix(10, X[1], ((t-2.35)/.98)**.9) if t < 3.33 else kf(t, [(3.33, X[1]), (3.62, X[1]+.62), (3.98, X[1]-.06), (4.16, X[1])])
        _, z, s, lean, _ = hops(t, [Hop(4.19, 4.47, 0, 0, .5, .22, 0)]+JUMP[1:2], 0); spin = (x-X[1])/HALF
        if 3.33 <= t < 4.1: s *= 1-.2*exp(-9*(t-3.33))*cos(20*(t-3.33))
        yaw = ring(t, 4.1, 0, 5)
    if i == 2:
        x = X[2]; q = (t-3.5)/.65; z = 13 if q < 0 else 13*(1-q*q) if q < 1 else 0; _, z2, s, lean, _ = hops(t, JUMP[2:3], 0); z += z2
        if t < 4.15: s = 1.14
        elif t < 5.4: u = t-4.15; s = mix(1.14, .55, u/.06) if u < .06 else 1-.45*exp(-6*(u-.06))*cos(17*(u-.06))
        g = ss((t-4.75)/.2)*(1-ss((t-5.75)/.3)); b = (t-4.75)/.36*pi; side = .32*g*sin(b); s *= 1-.075*g*abs(cos(b)); yaw = .3*g*sin(b)  # grooving to the headphones
    if i == 3:
        cx = carx(t); x, z, s, lean, f = hops(t, [Hop(5.12, 5.60, 0, 1, 0, .34, .1, -2*pi)]+JUMP[3:4], 0); 
        if t < 5.12: x, y, z = cx+.49, -1.75, DECK+.03*sin(t*50); lean = -kf(t, [(4.6, 0), (4.8, -.12), (5.0, .22), (5.12, .1)])
        elif t < 5.6: u = (t-5.12)/.48; x = mix(carx(5.12)+.49, X[3], u); y = mix(-1.75, 0, ss(u)); z = DECK*(1-u)+2.3*4*u*(1-u); lean = 0
        else: x = X[3]
        spin = f
    if i == 4:
        q = max(0, min(1, (t-5.95)/.87)); x = mix(10.5, X[4], 1-(1-q)**1.5); _, z, s, lean, _ = hops(t, JUMP[4:], 0); u = max(0, 1-(t-5.95)/1.22); yaw = -2*pi*5*u**1.7; k = ss(u*3.5); lean += .2*k*sin(t*26); nod = .15*k*cos(t*26); lean += ring(t, 6.80, .13, 6, 14)
        lean += ring(t, 8.55, -.05, 6, 14)
    if t > 5.5: yaw += look(i, t); lean += domino(i, t); side += .3*look(i, t)
    return x, y, z, s, lean, yaw, nod, spin, side
def carx(t): return 11 if t < 4.25 else mix(11, 3.6, 1-(1-(t-4.25)/.8)**2.2) if t < 5.05 else mix(3.6, 12.5, max(0, (t-5.72)/.72)**2.2)
# The loop: the logo stays put and each tile takes a turn, on a half-second beat. Every move is repeated one loop earlier and later so the ends join.
LP = 6.0; rep = lambda f, t: sum(f(t+k*LP) for k in (-1, 0, 1))
def lhops(t, L): return hops(t, [Hop(p.a+k*LP, p.b+k*LP, p.x0, p.x1, p.h, p.sq, p.ant, p.flip) for k in (-1, 0, 1) for p in L], L[0].x0)
def lpose(i, t):
    G = [Hop(5.16+i*.05, 5.52+i*.05, X[i], X[i], .42, .26, .16)]; own = {0: [Hop(.60, 1.16, X[0], X[0], 1.25, .32, .2, 2*pi)], 3: [Hop(3.10, 3.66, X[3], X[3], 1.25, .32, .2, -2*pi)]}.get(i, [])
    x, z, s, lean, spin = lhops(t, own+G); air = z > .01; yaw = nod = 0; y = 0
    beat = .5+.5*cos(2*pi*t/.5); s *= 1-(0 if air else .055*beat); side = 0 if air else .10*sin(2*pi*t)*(-1)**i
    if i == 1: spin += -2*pi*rep(lambda u: ss((u-1.5)/.95), t); s *= 1-.12*rep(lambda u: exp(-((u-1.5)/.09)**2), t); lean += rep(lambda u: ring(u, 2.45, .2, 6, 15), t)
    if i == 2: side += rep(lambda u: .26*sin(2*pi*u)*ss((u-1.9)/.3)*(1-ss((u-3.0)/.3)), t); yaw += rep(lambda u: .35*sin(2*pi*u)*ss((u-1.9)/.3)*(1-ss((u-3.0)/.3)), t)
    if i == 4: yaw += 2*pi*3*rep(lambda u: (lambda q: 1-(1-q)**2.2)(max(0, min(1, (u-3.95)/1.0))), t); k = rep(lambda u: ss((u-3.95)/.15)*(1-ss((u-4.5)/.45)), t); lean += .13*k*sin(t*24); s *= 1-.14*rep(lambda u: exp(-((u-3.92)/.08)**2), t)
    who = [(.55, 1.3, 0), (1.5, 2.5, 1), (2.0, 3.0, 2), (3.05, 3.8, 3), (3.95, 4.9, 4)]  # the others turn to watch
    for a, b, j in who:
        if j != i: yaw += rep(lambda u: math.copysign(.30, j-i)*ss((u-a)/.18)*(1-ss((u-b)/.2)), t)*(.5 if i == 2 else 1)
    return x, y, z, s, lean, yaw, nod, spin, side
if PIECE == 'loop': pose = lpose; carx = lambda t: 60
cam_w = {'wide': [(0, 9.4), (1.7, 9.0), (2.95, 13.6), (7.3, 14.2), (9.5, 13.2)], 'story': [(0, 8.6), (1.7, 8.2), (2.95, 10.7), (7.3, 10.7), (9.5, 10.2)]}[FMT]; cam_z = [(0, 1.25), (1.7, 1.2), (2.95, 1.45), (9.5, 1.52)]
if PIECE == 'loop': cam_w = [(0, 13.2 if FMT == 'wide' else 10.2)]; cam_z = [(0, 1.52)]
# ---------- camera, light, render
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); COL.objects.link(cam); S.camera = cam; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.clip_end = 200; D, UP = 25, 3.4; cam.rotation_euler = (pi/2-math.atan2(UP, D), 0, 0)
def area(n, loc, tgt, size, power, col=(1, 1, 1)):
    l = bpy.data.lights.new(n, 'AREA'); l.shape = 'DISK'; l.size = size; l.energy = power; l.color = col; o = bpy.data.objects.new(n, l); COL.objects.link(o); o.location = loc
    from mathutils import Vector; o.rotation_euler = (Vector(tgt)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area('key', (-11, -16, 17), (0, 0, .8), 4.5, 5200, (1, .95, .88)); area('fill', (14, -16, 6), (0, 0, 1.5), 9, 420, (.88, .92, 1))
sp = bpy.data.lights.new('pool', 'SPOT'); sp.energy = 1500; sp.spot_size = R(46); sp.spot_blend = 1; sp.shadow_soft_size = 1.2; so = bpy.data.objects.new('pool', sp); COL.objects.link(so); so.location = (-1, -9, 13)
from mathutils import Vector
so.rotation_euler = (Vector((0, .6, 1.2))-Vector(so.location)).to_track_quat('-Z', 'Y').to_euler()
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.96, .95, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .36
def key(o, f, **k):
    for a, v in k.items(): setattr(o, a, v); o.keyframe_insert(a, frame=f)
for f in range(-1, N+2):
    t = f/FPS
    for i, o in enumerate(T):
        x, y, z, s, lean, yaw, nod, spin, side = pose(i, t); a = o.tilt*ss(1)+spin; off = math.remainder(spin, 2*pi); h = mix(o.floor(o.tilt+(off if abs(off) < .3 else 0)), HALF, ss(abs(off)/.3)) if i != 1 else HALF
        w_ = s**-.5; key(o.base, f, location=(x, y, z), rotation_euler=(0, lean, yaw), scale=(w_, w_, s)); key(o.mid, f, location=(0, 0, h), rotation_euler=(0, a, 0))
        for ms, v in zip(o.bends, (nod, side)):
            for m in ms: m.angle = v; m.keyframe_insert('angle', frame=f)
    for i, (o, cx, cz) in enumerate(W):
        q = t-7.56-i*.032; k = 0.001 if q <= 0 else 1-exp(-8*q)*cos(17*q); k = max(.001, k); 
        if PIECE == 'loop': b = rep(lambda u: max(0, sin(pi*(u-5.22-i*.045)/.3)) if 0 < u-5.22-i*.045 < .3 else 0, t); k = 1+.03*cos(2*pi*t/.5); key(o, f, scale=(k*PK, 1, k*PK*(1+.12*b)), location=(cx, WALL-.2-.5*b, cz+.34*b), rotation_euler=(0, .05*sin(2*pi*t+i*.6), 0)); continue
        key(o, f, scale=(k*PK, max(.001, min(1.3, k)), k*PK), location=(cx, WALL-.2-.25*max(0, k-1)*3, cz+.12*ring(t, 7.56+i*.032, 1, 7, 15)), rotation_euler=(0, ring(t, 7.6+i*.032, .16*(-1)**i, 6, 16), 0)); o.hide_render = q <= 0; o.keyframe_insert('hide_render', frame=f)
    hz = 0; hx = 0; hr_ = -.05; hyaw = 0; L = 4.17
    if L < t < 4.6: u = (t-L)/.43; hz = .75*4*u*(1-u); hr_ -= .28*sin(u*pi)
    if PIECE == 'loop': hr_ = -.05; hz = .10*max(0, rep(lambda u: 4*((u-5.30)/.4)*(1-(u-5.30)/.4) if 0 < u-5.30 < .4 else 0, t))
    elif t > 7.5: u = t-7.5; hz = 17*u; hx = .8*u; hr_ += 9*u
    sideb = pose(2, t)[8]; key(HP, f, location=(hx+.45*sideb, -.02, HALF+.50+hz), rotation_euler=(0, hr_+.7*sideb, hyaw)); HPV = t < 8.4 or PIECE == 'loop'
    for c in HP.children_recursive: c.hide_render = not HPV; c.keyframe_insert('hide_render', frame=f)
    cx = carx(t); v = (carx(t+.01)-carx(t-.01))/.02; ac = (carx(t+.03)-2*carx(t)+carx(t-.03))/.0009; pitch = max(-.13, min(.16, -ac*.004)) if 4.2 < t < 5.05 else ring(t, 5.05, -.16, 6, 14)+(.13*ss((t-5.66)/.12) if t > 5.6 else 0)
    key(CAR, f, location=(cx, -1.75, 0)); key(CB, f, location=(0, 0, GZ+.02*sin(t*47)*(abs(v) > .5)-ring(t, 5.12, .12, 7, 17)), rotation_euler=(0, pitch, 0))
    for g in WH: key(g, f, rotation_euler=(0, cx/(.31*CK), 0))
    key(NECK, f, rotation_euler=(0, -ring(t, 5.03, .5, 5, 13)+pitch, 0)); key(HEAD, f, rotation_euler=(0, 0, kf(t, [(5.1, 0), (5.3, 1.15), (5.55, 1.15), (5.72, .5)])))
    wd = kf(t, cam_w); cz = kf(t, cam_z)+(ring(t, 4.16, .07, 9, 34) if PIECE == 'intro' else 0); key(cam, f, location=(0, -D, cz+UP)); cam.data.lens = 36*D/wd; cam.data.keyframe_insert('lens', frame=f)
S.render.engine = 'CYCLES'; P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
for d in P.devices: d.use = d.type == 'METAL'
C = S.cycles; C.device = 'GPU'; C.samples = 96; C.use_adaptive_sampling = True; C.adaptive_threshold = .02; C.use_denoising = True; C.denoiser = 'OPENIMAGEDENOISE'; C.denoising_use_gpu = True; C.max_bounces = 5; C.diffuse_bounces = 3; C.glossy_bounces = 2; C.sample_clamp_indirect = 4
S.render.use_motion_blur = True; S.render.motion_blur_shutter = .45; S.render.use_persistent_data = True; S.frame_start = 0; S.frame_end = N-1
S.render.resolution_x, S.render.resolution_y = (1920, 1080) if FMT == 'wide' else (1080, 1920); S.render.fps = FPS; S.view_settings.view_transform = 'Standard'
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 96; os.makedirs(OUT, exist_ok=True)
if CLEAR:  # no set; an invisible floor that only catches shadows
    bpy.data.objects.remove(bpy.data.objects['set']); bpy.ops.mesh.primitive_plane_add(size=120); fl = bpy.context.object; fl.is_shadow_catcher = True
    for o, _, _ in W: o.visible_shadow = False  # the word has no wall behind it here
    S.render.film_transparent = True
    S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'; S.render.image_settings.compression = 30
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(f"{OUT}/{FMT}{'-loop' if PIECE == 'loop' else ''}{'-clear' if CLEAR else ''}.blend")); print('BUILT')
