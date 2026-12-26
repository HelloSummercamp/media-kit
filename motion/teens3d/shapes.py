# Writes shapes.json: the real logo outlines as clean polygons for Blender. Run: uv run --with skia-pathops --with svgpathtools motion/teens3d/shapes.py out/logo3d/stack.svg
import sys, re, json, math, os, pathops
svg = open(sys.argv[1]).read()
def polys(d):
    p = pathops.Path(); cur = (0, 0)
    for c, a in re.findall(r'([MLHVQCZ])([^MLHVQCZ]*)', d):
        n = [float(x) for x in re.findall(r'-?\d*\.?\d+', a)]
        if c == 'M': p.moveTo(*n[:2]); cur = n[:2]; n = n[2:]; c = 'L'
        if c == 'L':
            for i in range(0, len(n), 2): p.lineTo(*n[i:i+2]); cur = n[i:i+2]
        elif c == 'H': cur = (n[0], cur[1]); p.lineTo(*cur)
        elif c == 'V': cur = (cur[0], n[0]); p.lineTo(*cur)
        elif c == 'Q':
            for i in range(0, len(n), 4): p.quadTo(*n[i:i+4]); cur = n[i+2:i+4]
        elif c == 'C':
            for i in range(0, len(n), 6): p.cubicTo(*n[i:i+6]); cur = n[i+4:i+6]
        elif c == 'Z': p.close()
    p.simplify(fix_winding=True); out = []; pt = None; poly = []
    for v, a in p.segments:
        if v == 'moveTo': poly = [a[0]]; pt = a[0]
        elif v == 'lineTo': poly.append(a[0]); pt = a[0]
        elif v == 'qCurveTo':
            q = list(a); on = q.pop(); pts = []
            for i, o in enumerate(q): pts.append((o, on if i == len(q)-1 else ((o[0]+q[i+1][0])/2, (o[1]+q[i+1][1])/2)))
            for o, e in pts:
                for k in range(1, 11): t = k/10; poly.append(tuple((1-t)**2*pt[j]+2*t*(1-t)*o[j]+t*t*e[j] for j in (0, 1)))
                pt = e
        elif v == 'curveTo':
            o1, o2, e = a
            for k in range(1, 13): t = k/12; poly.append(tuple((1-t)**3*pt[j]+3*t*(1-t)**2*o1[j]+3*t*t*(1-t)*o2[j]+t**3*e[j] for j in (0, 1)))
            pt = e
        elif v in ('closePath', 'endPath'):
            q = [poly[0]]
            for x in poly[1:]:
                if math.dist(x, q[-1]) > .05: q.append(x)
            if math.dist(q[0], q[-1]) < .05: q.pop()
            if len(q) > 2: out.append(q)
    return out
tiles = [polys(d) for d in re.findall(r'<path d="([^"]*)"[^>]*fill="#15131F"', svg)]
word = json.loads(os.environ['WORD'])
json.dump({'word': [polys(d) for d in word], 'tiles': tiles}, open('out/logo3d/shapes.json', 'w'))
print(len(word), len(tiles), [len(x) for x in map(polys, word)], [len(x) for x in tiles])
