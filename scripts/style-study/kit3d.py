"""Bộ dụng cụ dựng icon 3D bằng Blender (pip install bpy numpy pillow shapely scikit-image): vật liệu, đèn, khối cơ bản, sticker, kết xuất.

Trục: X sang phải, Z lên trên, máy ảnh nhìn từ -Y. Mọi khối là con của GOC và nằm gọn trong bán kính khoảng 1; canh() rồi canh_anh() tự đặt vừa khung.
Đèn mặc định đo ngược từ style 1 (thư mục style-1); style khác truyền đèn riêng vào den(). Ảnh sticker đọc ở <thư mục của kịch bản đang chạy>/ra/st/.
"""
import bpy, bmesh, math, os, sys, time, random
import numpy as np
from mathutils import Vector, Matrix, Euler, Quaternion
from mathutils.bvhtree import BVHTree
V = Vector
O = os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])), 'ra')

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; S.render.engine = 'CYCLES'; C = S.cycles
C.device, C.use_denoising, C.use_adaptive_sampling = 'CPU', True, True
C.max_bounces, C.transparent_max_bounces, C.transmission_bounces, C.glossy_bounces, C.diffuse_bounces = 12, 24, 12, 5, 5
C.caustics_refractive = C.caustics_reflective = False
C.film_transparent_glass, C.film_transparent_roughness = True, .1
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.image_settings.file_format, S.render.image_settings.color_mode = 'PNG', 'RGBA'
S.render.threads_mode = 'FIXED'
GOC = bpy.data.objects.new('goc', None); S.collection.objects.link(GOC)

def mau(h):
    if not isinstance(h, str): return (*h[:3], 1)
    v = [int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return (*((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in v), 1)

# ---------- đèn, máy ảnh ----------
# hướng (phải, lên, về phía máy ảnh), cỡ (ngang, dọc), độ rọi, xoay quanh trục chiếu; đo ngược từ hình mẫu
DEN = {
    'chinh': ((-.54, .50, .68), (3.2, 6.6), 3.35, 18),
    'dinh': ((-.20, .97, -.05), (7.5, 6.5), 1.2, 0),
    'phai': ((.88, -.30, .36), (7.0, 8.5), 1.15, -14),
    'vien': ((-.78, .30, -.55), (3.0, 6.0), .75, 0),
    'duoi': ((.05, -.99, .10), (14, 14), 1.0, 0),
}
def den(k=1.09, **sua):
    """mỗi đèn: hướng (phải, lên, về máy ảnh), cỡ ở cách 6 đơn vị, độ sáng, độ xoay, khoảng cách thật (càng gần thì mặt phẳng càng tối dần rõ)"""
    for ten, (h, co, e, xo, *xa) in {**DEN, **sua}.items():
        if not e: continue
        d = xa[0] if xa else 6.0; l = bpy.data.lights.new(ten, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = co[0] * d / 6, co[1] * d / 6; l.energy = e * k * math.pi * d * d
        o = bpy.data.objects.new(ten, l); S.collection.objects.link(o)
        w = V((h[0], -h[2], h[1])).normalized(); o.location = w * d
        o.rotation_euler = (w.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), math.radians(xo))).to_euler(); o.visible_camera = False; o.visible_glossy = ten != 'duoi'
def the_gioi(v=.05):
    """nền tối; riêng tia phản chiếu thấy nền xám (dưới tối, trên sáng) để kim loại không bị đen"""
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; t = w.node_tree; b = t.nodes['Background']; n = lambda k, **d: _gan(t.nodes.new(k), d)
    tc, sx, mr, cr, lp, mx = n('ShaderNodeTexCoord'), n('ShaderNodeSeparateXYZ'), n('ShaderNodeMapRange'), n('ShaderNodeValToRGB'), n('ShaderNodeLightPath'), n('ShaderNodeMix')
    t.links.new(tc.outputs['Generated'], sx.inputs[0]); t.links.new(sx.outputs[2], mr.inputs[0]); mr.inputs[1].default_value, mr.inputs[2].default_value = -1, 1; t.links.new(mr.outputs[0], cr.inputs[0]); e = cr.color_ramp.elements; e[0].position, e[1].position = 0, 1
    for vt, sg in ((.30, .07), (.44, .16), (.50, .46), (.57, .50), (.63, .13), (.78, .20), (.90, .5)): e.new(vt).color = (sg * 1.25, sg * 1.25, sg * 1.25, 1)
    e[0].color = (.05, .05, .05, 1); e[-1].color = (.62, .62, .62, 1)
    t.links.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); mx.inputs[2].default_value = v; t.links.new(cr.outputs[0], mx.inputs[3]); b.inputs[0].default_value = (1, 1, 1, 1); t.links.new(mx.outputs[0], b.inputs[1])
def _gan(n, d):
    for a, v in d.items(): setattr(n, a, v)
    return n
CAM = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); S.collection.objects.link(CAM); S.camera = CAM
CAM.location, CAM.rotation_euler = (0, -5.2, 0), (math.pi / 2, 0, 0); CAM.data.angle = math.radians(25)

# ---------- vật liệu ----------
def _node(m, t, **k):
    n = m.node_tree.nodes.new(t)
    for a, v in k.items(): setattr(n, a, v)
    return n
def chat(c='#ffffff', nham=.42, hat=0, hat_co=150, hat_sau=.004, bo=0, ten='chat', **k):
    """hat: độ sần hạt mịn; bo: bo mềm cạnh ngay trong vật liệu (cho khối đã khoét)."""
    m = bpy.data.materials.new(ten); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; I = b.inputs
    I['Base Color'].default_value = mau(c); I['Roughness'].default_value = nham
    for a, v in k.items(): I[a.replace('_', ' ')].default_value = mau(v) if isinstance(v, str) else v
    nn = None
    if bo:
        bv = _node(m, 'ShaderNodeBevel', samples=6); bv.inputs['Radius'].default_value = bo; nn = bv.outputs[0]
    if hat:
        tc = _node(m, 'ShaderNodeTexCoord'); no = _node(m, 'ShaderNodeTexNoise'); bu = _node(m, 'ShaderNodeBump')
        no.inputs['Scale'].default_value, no.inputs['Detail'].default_value = hat_co, 3
        bu.inputs['Strength'].default_value, bu.inputs['Distance'].default_value = hat, hat_sau
        t.links.new(tc.outputs['Object'], no.inputs['Vector']); t.links.new(no.outputs[0], bu.inputs['Height'])
        if nn: t.links.new(nn, bu.inputs['Normal'])
        nn = bu.outputs[0]
    if nn: t.links.new(nn, I['Normal'])
    return m
TRANG = '#efeae9'
def nhua(c=TRANG, nham=.4, hat=.13, bo=0, **k):
    return chat(c, nham, hat, 230, .003, bo=bo, **{'Subsurface_Weight': .08, 'Subsurface_Scale': .03, **k})
def nhua_bong(c, nham=.27, bo=0, **k): return chat(c, nham, 0, bo=bo, **k)
def kim_loai(c='#cfcdcc', nham=.24, bo=0, xuoc=0, **k):
    m = chat(c, nham, 0, bo=bo, Metallic=1.0, **k)
    if xuoc:
        b = m.node_tree.nodes['Principled BSDF']; b.inputs['Anisotropic'].default_value = xuoc; tg = _node(m, 'ShaderNodeTangent', direction_type='RADIAL', axis='Z'); m.node_tree.links.new(tg.outputs[0], b.inputs['Tangent'])
    return m
def cao_su(c='#1d1b1c', nham=.5, **k): return chat(c, nham, .12, **k)
def kinh(c='#ffffff', nham=0., ior=1.45, **k): return chat(c, nham, 0, Transmission_Weight=1.0, IOR=ior, **k)
def thach(c, nham=.22, **k): return chat(c, nham, 0, **{'Transmission_Weight': .75, 'IOR': 1.36, 'Subsurface_Weight': .5, 'Subsurface_Scale': .3, 'Coat_Weight': .6, 'Coat_Roughness': .12, **k})
def giay(c='#f3f0ee', **k): return chat(c, .85, .2, 90, .003, **k)
def kraft(c='#c98f4c', soc=9):
    m = chat(c, .82, .25, 70, .004); t = m.node_tree; b = t.nodes['Principled BSDF']; tc = _node(m, 'ShaderNodeTexCoord'); w = _node(m, 'ShaderNodeTexWave', wave_type='BANDS', bands_direction='X'); w.inputs['Scale'].default_value = soc; w.inputs['Distortion'].default_value = .4; mx = _node(m, 'ShaderNodeMix', data_type='RGBA'); q = mau(c)
    t.links.new(tc.outputs['Object'], w.inputs['Vector']); t.links.new(w.outputs[1], mx.inputs['Factor']); mx.inputs[6].default_value = q; mx.inputs[7].default_value = (q[0] * .84, q[1] * .82, q[2] * .78, 1); t.links.new(mx.outputs[2], b.inputs['Base Color']); return m
def vai(c, co=70, sau=.5, nham=.85, uv_=True, **k):
    """vải dệt: hai sóng vuông góc theo UV"""
    m = chat(c, nham, 0, Sheen_Weight=.25, Sheen_Roughness=.4, **k); t = m.node_tree
    uv = _node(m, 'ShaderNodeTexCoord'); hs = []
    for truc in (('X', 'Y') if uv_ else ('X', 'Y', 'Z')):
        w = _node(m, 'ShaderNodeTexWave', wave_type='BANDS', bands_direction=truc); w.inputs['Scale'].default_value = co; w.inputs['Distortion'].default_value = .6; w.inputs['Detail Scale'].default_value = 3; t.links.new(uv.outputs['UV' if uv_ else 'Object'], w.inputs['Vector']); hs.append(w.outputs[1])
    mx = _node(m, 'ShaderNodeMath', operation='MAXIMUM'); t.links.new(hs[0], mx.inputs[0]); t.links.new(hs[1], mx.inputs[1])
    if len(hs) > 2: m2 = _node(m, 'ShaderNodeMath', operation='MAXIMUM'); t.links.new(mx.outputs[0], m2.inputs[0]); t.links.new(hs[2], m2.inputs[1]); mx = m2
    bu = _node(m, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = sau; bu.inputs['Distance'].default_value = .006
    t.links.new(mx.outputs[0], bu.inputs['Height']); t.links.new(bu.outputs[0], t.nodes['Principled BSDF'].inputs['Normal']); return m
def anh(duong, nham=.4, phat=0, alpha=True, sau_trang=False, nen=None, **k):
    """vật liệu dùng ảnh theo UV; phat: tự phát sáng (màn hình); sau_trang: mặt sau là giấy trắng"""
    m = chat('#ffffff', nham, 0, **k); t = m.node_tree; b = t.nodes['Principled BSDF']; im = _node(m, 'ShaderNodeTexImage', extension='CLIP'); im.image = bpy.data.images.load(duong, check_existing=True); im.interpolation = 'Cubic'
    mc = im.outputs['Color']
    if sau_trang:
        g = _node(m, 'ShaderNodeNewGeometry'); mx = _node(m, 'ShaderNodeMix', data_type='RGBA'); t.links.new(g.outputs['Backfacing'], mx.inputs['Factor']); t.links.new(mc, mx.inputs[6]); mx.inputs[7].default_value = mau('#efeceb'); mc = mx.outputs[2]
    t.links.new(mc, b.inputs['Base Color'])
    if alpha: t.links.new(im.outputs['Alpha'], b.inputs['Alpha'])
    if phat: t.links.new(im.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = phat
    return m

def the(quay=0, ngua=0, nghieng=0):
    """tư thế: quay quanh trục đứng, ngửa cho thấy mặt trên, nghiêng theo chiều kim đồng hồ"""
    GOC.rotation_mode = 'QUATERNION'; q = lambda a, t: Quaternion(t, math.radians(a)); GOC.rotation_quaternion = q(nghieng, (0, 1, 0)) @ q(ngua, (1, 0, 0)) @ q(quay, (0, 0, 1))

# ---------- khối ----------
def them(o, m=None, cha=None):
    S.collection.objects.link(o); o.parent = cha or GOC
    if m is not None: o.data.materials.clear(); o.data.materials.append(m)
    return o
def dat(o, vi=None, xoay=None, co=None):
    if vi is not None: o.location = vi
    if xoay is not None: o.rotation_euler = [math.radians(a) for a in xoay]
    if co is not None: o.scale = (co,) * 3 if isinstance(co, (int, float)) else co
    return o
def nhom(vi=(0, 0, 0), xoay=(0, 0, 0), cha=None, co=1):
    e = bpy.data.objects.new('nhom', None); S.collection.objects.link(e); e.parent = cha or GOC; return dat(e, vi, xoay, co)
def luoi(v, f, m=None, muot=True, cha=None, uv=None, goc=None, **d):
    me = bpy.data.meshes.new('l'); me.from_pydata([tuple(p) for p in v], [], [tuple(q) for q in f]); me.update()
    if uv is not None:
        la = me.uv_layers.new(name='UVMap'); idx = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', idx); la.data.foreach_set('uv', np.asarray(uv, float)[idx].ravel())
    if muot: me.shade_smooth()
    if goc: me.set_sharp_from_angle(angle=math.radians(goc))
    return dat(them(bpy.data.objects.new('l', me), m, cha), **d)
def dong(o, goc=None):
    """áp mọi modifier thành lưới thật"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    n = bpy.data.objects.new(o.name, me); S.collection.objects.link(n); n.parent = o.parent; n.matrix_local = o.matrix_local.copy()
    bpy.data.objects.remove(o)
    if goc: n.data.shade_smooth(); n.data.set_sharp_from_angle(angle=math.radians(goc))
    return n
def hop(kt, r=.08, m=None, seg=7, cha=None, **d):
    x, y, z = (a / 2 for a in kt); v = [(a * x, b * y, c * z) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    f = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    o = luoi(v, f, m, cha=cha, **d); b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments, b.limit_method, b.harden_normals = min(r, min(kt) * .499), seg, 'NONE', True
    return dong(o)
def bo_goc(p, r, n=7, kin=False):
    """bo tròn góc của đường gấp khúc; r: một số hoặc danh sách theo đỉnh"""
    p = [np.asarray(a, float) for a in p]; N = len(p); r = [r] * N if isinstance(r, (int, float)) else list(r); ra = []
    for i in range(N):
        if (not kin and i in (0, N - 1)) or r[i] <= 0: ra.append(p[i]); continue
        a, b, c = p[i - 1], p[i], p[(i + 1) % N]; u, w = a - b, c - b; lu, lw = np.linalg.norm(u), np.linalg.norm(w)
        if lu < 1e-9 or lw < 1e-9: continue
        u, w = u / lu, w / lw; g = math.acos(max(-1, min(1, float(u @ w))))
        if g > math.pi - .02: ra.append(b); continue
        t = min(r[i] / math.tan(g / 2), lu * .499, lw * .499); rr = t * math.tan(g / 2); tam = b + (u + w) / np.linalg.norm(u + w) * rr / math.sin(g / 2)
        A, B = b + u * t - tam, b + w * t - tam; th = math.acos(max(-1, min(1, float(A @ B) / (rr * rr + 1e-12))))
        for k in range(n + 1):
            s = k / n; ra.append(tam + (A * math.sin((1 - s) * th) + B * math.sin(s * th)) / max(math.sin(th), 1e-6) if th > 1e-3 else tam + A)
    return ra
def tien(pr, m=None, r=.02, seg=96, cha=None, goc=50, bo=True, **d):
    """tiện tròn quanh trục Z: pr là (bán kính, cao)"""
    q = bo_goc(pr, r) if bo else [np.asarray(a, float) for a in pr]; n = len(q); a = np.arange(seg) / seg * 2 * math.pi
    v = [(c[0] * math.cos(t), c[0] * math.sin(t), c[1]) for c in q for t in a]; f = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(n - 1) for j in range(seg)]
    o = luoi(v, f, m, cha=cha, **d); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth()
    if goc: o.data.set_sharp_from_angle(angle=math.radians(goc))
    return o
def cau(r=1, m=None, seg=64, cha=None, **d):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r); me = bpy.data.meshes.new('c'); bm.to_mesh(me); bm.free(); me.shade_smooth()
    return dat(them(bpy.data.objects.new('c', me), m, cha), **d)
def cong(p, n=16, kin=False):
    """đường cong mềm đi qua các điểm (Catmull-Rom)"""
    p = np.asarray(p, float); N = len(p); q = []
    for i in range(N if kin else N - 1):
        a, b, c, e = (p[(i + k) % N] if kin else p[min(max(i + k, 0), N - 1)] for k in (-1, 0, 1, 2))
        for s in np.arange(n) / n: q.append(.5 * ((2 * b) + (c - a) * s + (2 * a - 5 * b + 4 * c - e) * s * s + (3 * b - a - 3 * c + e) * s ** 3))
    if not kin: q.append(p[-1])
    return np.array(q)
def ong(p, r=.05, m=None, kin=False, tron=True, cha=None, muot=16, **d):
    q = cong(p, muot, kin) if muot else np.asarray(p, float); cu = bpy.data.curves.new('o', 'CURVE'); cu.dimensions = '3D'; s = cu.splines.new('POLY'); s.points.add(len(q) - 1); s.points.foreach_set('co', np.c_[q, np.ones(len(q))].ravel()); s.use_cyclic_u = kin
    cu.bevel_depth, cu.bevel_resolution, cu.use_fill_caps = r, 7, True; o = dong(them(bpy.data.objects.new('o', cu), m, cha)); o.data.shade_smooth(); dat(o, **d)
    if tron and not kin:
        for e in (q[0], q[-1]): cau(r * .999, m, 32, cha=o, vi=e)
    return o
def dai(p, huong, w, day=.03, m=None, cha=None, kin=False, muot=10, canh=5, uvs=6, **d):
    """dải dẹt (ruy băng, quai): p đường giữa, huong hướng bề rộng (một vector hoặc theo điểm), w nửa bề rộng"""
    q = cong(p, muot, kin) if muot else np.asarray(p, float); n = len(q); H = np.asarray(huong, float); H = np.tile(H, (n, 1)) if H.ndim == 1 else cong(H, muot, kin)[:n]; W = np.full(n, w) if isinstance(w, (int, float)) else np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(w)), w)
    T = np.gradient(q, axis=0) if not kin else np.roll(q, -1, 0) - np.roll(q, 1, 0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; H = H - (H * T).sum(1, keepdims=True) * T; H /= np.linalg.norm(H, axis=1, keepdims=True) + 1e-9; N = np.cross(T, H)
    K = 28; a = np.arange(K) / K * 2 * math.pi; cx, cy = np.sign(np.cos(a)) * np.abs(np.cos(a)) ** (2 / canh), np.sign(np.sin(a)) * np.abs(np.sin(a)) ** (2 / canh)
    v = np.array([q[i] + H[i] * W[i] * cx[j] + N[i] * day / 2 * cy[j] for i in range(n) for j in range(K)]); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; uv = [(L[i] * uvs, (cx[j] + 1) * W[i] * uvs) for i in range(n) for j in range(K)]
    f = [(i * K + j, i * K + (j + 1) % K, (i + 1) % n * K + (j + 1) % K, (i + 1) % n * K + j) for i in range(n if kin else n - 1) for j in range(K)]
    if not kin: f += [tuple(range(K))[::-1], tuple((n - 1) * K + j for j in range(K))]
    o = luoi(v, f, m, cha=cha, uv=uv, **d); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); o.data.set_sharp_from_angle(angle=math.radians(60)); return o
def tam(vien, day=.2, bo=.04, m=None, cha=None, min_=5, **d):
    """tấm dày từ các đường viền 2D (danh sách vòng điểm), cạnh bo tròn; nằm trong mặt XZ, dày theo Y"""
    if not isinstance(vien[0][0], (list, tuple, np.ndarray)): vien = [vien]
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions, cu.fill_mode = '2D', 'BOTH'
    for q in vien:
        q = np.asarray(q, float); s = cu.splines.new('POLY'); s.points.add(len(q) - 1); s.points.foreach_set('co', np.c_[q, np.zeros(len(q)), np.ones(len(q))].ravel()); s.use_cyclic_u = True
    cu.extrude, cu.bevel_depth, cu.bevel_resolution, cu.offset = max(day / 2 - bo, .0005), bo, min_, -bo
    o = dong(them(bpy.data.objects.new('t', cu), m, cha)); o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'X')); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); o.data.set_sharp_from_angle(angle=math.radians(38)); return dat(o, **d)
def khoi(da, day, r, m=None, buoc=.0125, eo=None, cha=None, **d):
    """khối dày bo cạnh lớn, mượt cả ở góc lõm: dựng bằng trường khoảng cách. da: shapely trong mặt XZ; eo(x, z) -> hệ số bề dày"""
    import shapely; from skimage.measure import marching_cubes
    x0, z0, x1, z1 = da.bounds; k = buoc * 3; X = np.arange(x0 - k, x1 + k, buoc); Z = np.arange(z0 - k, z1 + k, buoc); Y = np.arange(-day / 2 - k, day / 2 + k, buoc); gx, gz = np.meshgrid(X, Z, indexing='ij'); pt = shapely.points(gx.ravel(), gz.ravel())
    d2 = shapely.distance(da.boundary, pt); d2 = np.where(shapely.contains(da, pt), -d2, d2).reshape(gx.shape); h = day / 2 * (np.vectorize(eo)(gx, gz) if eo else 1.0) * np.ones_like(gx)
    a = d2[:, :, None] + r; b = np.abs(Y)[None, None] - h[:, :, None] + r; f = np.hypot(np.maximum(a, 0), np.maximum(b, 0)) + np.minimum(np.maximum(a, b), 0) - r
    v, t, *_ = marching_cubes(f, 0, spacing=(buoc,) * 3); v = np.c_[v[:, 0] + X[0], v[:, 2] + Y[0], v[:, 1] + Z[0]]; o = luoi(v, t, m, cha=cha, **d); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); return o
def cn(w, h, r, n=8): return [tuple(a) for a in bo_goc([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)], r, n, True)]
def tron(r, n=72, cx=0, cy=0): return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]
def khoet(o, *dao, kieu='DIFFERENCE', goc=35):
    for k in dao:
        b = o.modifiers.new('b', 'BOOLEAN'); b.operation, b.object, b.solver = kieu, k, 'EXACT'; k.hide_render = True
    o = dong(o, goc)
    for k in dao: bpy.data.objects.remove(k)
    return o
def nan(o, o_vuong=.02, muot=12, manh=.5, m=None):
    """hợp mọi phần thành một khối liền, mềm (voxel remesh + làm mượt)"""
    r = o.modifiers.new('r', 'REMESH'); r.mode, r.voxel_size = 'VOXEL', o_vuong
    s = o.modifiers.new('s', 'SMOOTH'); s.iterations, s.factor = muot, manh; o = dong(o); o.data.shade_smooth()
    if m: o.data.materials.clear(); o.data.materials.append(m)
    return o
def gop(ds, m=None, cha=None):
    """gộp nhiều khối thành một lưới (toạ độ của nhóm cha)"""
    bpy.context.view_layer.update(); cha = cha or GOC; g = cha.matrix_world.inverted(); bm = bmesh.new()
    for o in [x for o in ds for x in (o, *o.children)]:
        me = o.data.copy(); me.transform(g @ o.matrix_world); bm.from_mesh(me); bpy.data.meshes.remove(me)
    me = bpy.data.meshes.new('g'); bm.to_mesh(me); bm.free(); me.shade_smooth()
    for o in ds:
        for c in list(o.children): bpy.data.objects.remove(c)
        bpy.data.objects.remove(o)
    return them(bpy.data.objects.new('g', me), m, cha)
def lat_cat(o):
    """đường viền thật của khối tại mặt y = 0 (shapely)"""
    from shapely.geometry import LineString; from shapely.ops import polygonize, unary_union
    bm = bmesh.new(); bm.from_mesh(o.data); g = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-6, plane_co=(0, 0, 0), plane_no=(0, 1, 0))
    L = [LineString([(round(v.co.x, 5), round(v.co.z, 5)) for v in e.verts]) for e in g['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]; bm.free(); return max(polygonize(unary_union(L)), key=lambda p: p.area)
def oc(vi, xoay=(0, 0, 0), r=.045, cha=None, m=None):
    """con ốc đầu tròn có khe chữ thập, mặt hướng -Y"""
    m = m or kim_loai('#b9b7b6', .3, bo=.004); g = nhom(vi, xoay, cha); o = tien([(0, r * .5), (r * .55, r * .46), (r * .95, r * .2), (r, 0), (r, -r * .3)], m, r * .1, 40, cha=g, xoay=(90, 0, 0)); a = hop((r * 1.1, r, r * .26), .001, None, 1, cha=g, vi=(0, -r * .62, 0)); b = hop((r * .26, r, r * 1.1), .001, None, 1, cha=g, vi=(0, -r * .62, 0)); khoet(o, a, b); return g
def vong(R, r, m, cha=None, seg=72, **d):
    a = np.arange(seg) / seg * 2 * math.pi; return ong([(R * math.cos(t), 0, R * math.sin(t)) for t in a], r, m, True, cha=cha, muot=0, **d)

# ---------- sticker ----------
def bvh(ds):
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); vs, fs = [], []
    for o in ds:
        e = o.evaluated_get(dg); me = e.to_mesh(); n = len(vs); vs += [o.matrix_world @ v.co for v in me.vertices]; fs += [[n + i for i in p.vertices] for p in me.polygons]; e.to_mesh_clear()
    return BVHTree.FromPolygons(vs, fs)
def dan(ten, vat, vi, huong, co=.5, xoay=0, bong=None, sau=.6, ho=.004, nham=.3, luoi_=64, nhan=1, hat=1, **vl):
    """dán sticker: vi điểm trong không gian của GOC, huong hướng nhìn ra ngoài; bong=(góc độ, bắt đầu 0..1, cao): chỗ bong mép; nhan: nhăn nhẹ"""
    vat = vat if isinstance(vat, (list, tuple)) else [vat]; cay = bvh(vat); G = GOC.matrix_world.copy(); Gi = G.inverted(); n = V(huong).normalized(); len_ = V((0, 0, 1)) if abs(n.z) < .95 else V((0, 1, 0)); x = len_.cross(n).normalized(); y = n.cross(x); a = math.radians(xoay); x, y = x * math.cos(a) + y * math.sin(a), y * math.cos(a) - x * math.sin(a)
    im = bpy.data.images.load(f'{O}/st/{ten}.png', check_existing=True); tl = im.size[0] / im.size[1]; hx, hy = (co / 2, co / 2 / tl) if tl > 1 else (co / 2 * tl, co / 2); g0 = V(vi); N = luoi_; ng = (G.to_3x3() @ n).normalized(); vs, uv = [], []; rn = random.Random(hat); p1, p2 = rn.random() * 6, rn.random() * 6
    H = np.full((N + 1, N + 1), np.nan)
    for i in range(N + 1):
        for j in range(N + 1):
            u, w = i / N * 2 - 1, j / N * 2 - 1; p = G @ (g0 + x * u * hx + y * w * hy + n * sau); h = cay.ray_cast(p, -ng, sau * 2)
            if h[0] is not None: H[i, j] = sau - h[3]
    if np.isnan(H).all(): raise SystemExit('sticker trượt khỏi vật: ' + ten)
    # chỗ hụt: kéo dài mặt gần nhất theo độ dốc, rồi làm mượt để giấy không gãy
    m0 = np.isnan(H); md = np.nanmedian(H); lo = np.nanmax(H) - .22 * co; F = np.where(m0, np.nan, np.maximum(H, lo))
    for _ in range(N * 2):
        if not np.isnan(F).any(): break
        P = np.pad(F, 1, constant_values=np.nan); nb = np.stack([P[:-2, 1:-1], P[2:, 1:-1], P[1:-1, :-2], P[1:-1, 2:]]); c = np.nansum(nb, 0) / np.maximum((~np.isnan(nb)).sum(0), 1); F = np.where(np.isnan(F) & (~np.isnan(nb)).any(0), c, F)
    K = F.copy(); san = np.where(m0 | (H < lo), -9, F)
    for _ in range(90):
        P = np.pad(K, 1, mode='edge'); K = np.maximum((P[:-2, 1:-1] + P[2:, 1:-1] + P[1:-1, :-2] + P[1:-1, 2:]) / 4, san)
    P = np.pad(K, 1, mode='edge'); K = np.maximum((P[:-2, 1:-1] + P[2:, 1:-1] + P[1:-1, :-2] + P[1:-1, 2:]) / 4, K)
    nep = [(rn.random() * 2 * math.pi, .22 + .5 * rn.random(), .07 + .07 * rn.random(), .6 + .6 * rn.random()) for _ in range(int(nhan))]
    for i in range(N + 1):
        for j in range(N + 1):
            u, w = i / N * 2 - 1, j / N * 2 - 1; cao = K[i, j] + ho
            for t, lech, rong, caon in nep:   # nếp gấp chạy từ mép vào giữa, nhỏ dần
                doc = u * math.cos(t) + w * math.sin(t); ngang = -u * math.sin(t) + w * math.cos(t) - (lech - .45) * .6; cao += co * .055 * caon * max(0, min(1, (doc + .15) / .9)) ** 1.5 * math.exp(-(ngang / rong) ** 2)
            dx = 0
            if bong:
                t = math.radians(bong[0]); s = u * math.cos(t) + w * math.sin(t); e = max(0, (s - bong[1]) / (1.25 - bong[1])); cao += bong[2] * co * e * e; dx = -bong[2] * co * .55 * e * e
            q = g0 + x * (u * hx + (dx * math.cos(math.radians(bong[0])) if bong else 0)) + y * (w * hy + (dx * math.sin(math.radians(bong[0])) if bong else 0)) + n * cao; vs.append(q); uv.append((i / N, j / N))
    f = [(i * (N + 1) + j, (i + 1) * (N + 1) + j, (i + 1) * (N + 1) + j + 1, i * (N + 1) + j + 1) for i in range(N) for j in range(N)]
    return luoi(vs, f, anh(f'{O}/st/{ten}.png', nham, sau_trang=True, **vl), uv=uv)

# ---------- canh khung, kết xuất ----------
def canh(phu=.94, lan=4, bo_qua=()):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    for _ in range(lan):
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); P = []
        for o in S.objects:
            if o.type != 'MESH' or o.hide_render or o in bo_qua or o in SAN: continue
            me = o.evaluated_get(dg).to_mesh(); n = len(me.vertices); a = np.empty(n * 3); me.vertices.foreach_get('co', a); M = np.array(o.matrix_world); P.append((np.c_[a.reshape(-1, 3), np.ones(n)] @ M.T)[:, :3])
        P = np.vstack(P); d = P[:, 1] + 5.2; k = 1 / math.tan(CAM.data.angle / 2); X, Y = P[:, 0] / d * k, P[:, 2] / d * k; x0, x1, y0, y1 = X.min(), X.max(), Y.min(), Y.max(); s = phu * 2 / max(x1 - x0, y1 - y0); D = P[:, 1].mean() + 5.2
        GOC.location.x -= (x0 + x1) / 2 * D / k; GOC.location.z -= (y0 + y1) / 2 * D / k; GOC.scale = [a * (1 + (s - 1) * .9) for a in GOC.scale]; GOC.location = [a * (1 + (s - 1) * .9) for a in GOC.location]
SAN = []
def san_bong(z):
    """sàn chỉ hứng bóng, đặt ở đáy vật (cao độ z trong GOC)"""
    o = luoi([(-9, -9, z), (9, -9, z), (9, 9, z), (-9, 9, z)], [(0, 1, 2, 3)], chat('#ffffff', .9)); o.is_shadow_catcher = True; SAN.append(o)
    o.visible_diffuse = o.visible_glossy = o.visible_transmission = o.visible_shadow = False; return o
def chi(p, huong, w, m, r=.008, dai_=.05, ho=.035, cao=.018, cha=None):
    """đường chỉ khâu dọc hai mép dải"""
    q = cong(p, 24); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; T = np.gradient(q, axis=0); H = np.tile(np.asarray(huong, float), (len(q), 1)); H -= (H * T).sum(1, keepdims=True) * T / (T * T).sum(1, keepdims=True); H /= np.linalg.norm(H, axis=1, keepdims=True); Nn = np.cross(T, H); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True); lay = lambda a, M: np.array([np.interp(a, L, M[:, i]) for i in range(3)])
    for s in (-1, 1):
        for a in np.arange(.02, L[-1] - dai_, dai_ + ho):
            A, B = (lay(x, q) + lay(x, H) * w * s for x in (a, a + dai_))
            for k in (-1, 1): ong([tuple(A + lay(a, Nn) * cao * k), tuple(B + lay(a + dai_, Nn) * cao * k)], r, m, muot=0, tron=False, cha=cha)
def sac(l, dam=1.07, tran=.93, goi=.62):
    """chỉnh màu cuối trên giá trị tuyến tính: rực hơn một chút, sáng quá thì ép êm về trần"""
    mx, mn = l.max(-1, keepdims=True), l.min(-1, keepdims=True); d = np.maximum(mx - mn, 1e-6); t = np.minimum(mn, .028 * np.clip(d / np.maximum(mx, 1e-6), 0, 1) ** 1.5 * np.clip(mx * 4, 0, 1)); l = l - (mx - l) / d * t   # bỏ lớp mờ trắng trên màu rực
    y = (l * (.2126, .7152, .0722)).sum(-1, keepdims=True); l = np.maximum(y + (l - y) * dam, 0); m = l.max(-1, keepdims=True); k = tran - goi; e = np.where(m > goi, goi + k * (1 - np.exp(-(m - goi) / k)), m); l = l * e / np.maximum(m, 1e-6)
    return np.where(l <= .0031308, l * 12.92, 1.055 * np.clip(l, 0, 1) ** (1 / 2.4) - .055)
def _ket(co, mau_, nguong, tam_):
    S.render.resolution_x = S.render.resolution_y = co; C.samples, C.adaptive_threshold = mau_, nguong; S.render.filepath = tam_; bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(tam_, check_existing=False); a = np.empty(co * co * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(co, co, 4)[::-1].copy(); bpy.data.images.remove(im); os.remove(tam_); return a
def canh_anh(ten, phu=.94, lan=2):
    """canh lại theo ảnh nháp: phần trong suốt của sticker không tính vào khung, nên mọi hình to bằng nhau"""
    I = S.render.image_settings; I.file_format = 'OPEN_EXR'; I.color_depth = '16'; I.color_mode = 'RGBA'; k = 1 / math.tan(CAM.data.angle / 2)
    for o in SAN: o.hide_render = True
    for _ in range(lan):
        al = _ket(192, 4, .2, ten[:-4] + '.nhap.exr')[..., 3]; y, x = np.where(al > .06); x0, x1, y0, y1 = x.min() / 96 - 1, (x.max() + 1) / 96 - 1, 1 - (y.max() + 1) / 96, 1 - y.min() / 96
        GOC.location.x -= (x0 + x1) / 2 * 5.2 / k; GOC.location.z -= (y0 + y1) / 2 * 5.2 / k; s = phu * 2 / max(x1 - x0, y1 - y0); GOC.scale = [a * s for a in GOC.scale]; GOC.location = [a * s for a in GOC.location]; bpy.context.view_layer.update()
def xuat(ten, co=512, mau_=96, luong=2, nguong=.03):
    """kết xuất vật; nếu có sàn thì kết xuất thêm lượt bóng cỡ nửa, ép bóng gọn lại sát chân rồi ghép dưới vật"""
    from PIL import Image
    I = S.render.image_settings; I.file_format = 'OPEN_EXR'; I.color_depth = '16'; I.color_mode = 'RGBA'; tam_ = ten[:-4] + '.exr'; S.render.threads = luong; t = time.time()
    for o in SAN: o.hide_render = True
    a = _ket(co, mau_, nguong, tam_); al = np.clip(a[..., 3:], 0, 1); l = sac(a[..., :3] / np.maximum(al, 1e-4))
    if SAN:
        n = co // 2; a0 = np.asarray(Image.fromarray((al[..., 0] * 255).astype(np.uint8)).resize((n, n), Image.BOX)).astype(float) / 255
        for o in SAN: o.hide_render = False
        b = _ket(n, max(mau_ // 2, 32), nguong, tam_)[..., 3]; h = np.where(a0 < .98, np.clip((b - a0) / np.maximum(1 - a0, .02), 0, 1), np.nan)
        for _ in range(60):   # lấp phần bị vật che bằng bóng lân cận
            if not np.isnan(h).any(): break
            P = np.pad(h, 1, constant_values=np.nan); nb = np.stack([P[:-2, 1:-1], P[2:, 1:-1], P[1:-1, :-2], P[1:-1, 2:]]); c = (~np.isnan(nb)).sum(0); h = np.where(np.isnan(h) & (c > 0), np.nansum(nb, 0) / np.maximum(c, 1), h)
        h = np.nan_to_num(h, nan=1.0); h = np.clip((h - .34) / .62, 0, 1) ** 1.35 * .86; x = np.arange(n) + .5; d = np.minimum(x, n - x) / n; em = lambda t: t * t * (3 - 2 * t); h = h * em(np.clip((d - .004) / .17, 0, 1))[None] * em(np.clip((d - .004) / .035, 0, 1))[:, None]   # tắt dần trước khi tới mép khung
        h = np.asarray(Image.fromarray((h * 65535).astype(np.uint16).astype(np.int32), 'I').resize((co, co), Image.BICUBIC)).astype(float)[..., None] / 65535; h = np.clip(h, 0, 1) * (1 - al); al2 = al + h; l = l * al / np.maximum(al2, 1e-4) + .05 * h / np.maximum(al2, 1e-4); al = al2
    Image.fromarray((np.concatenate([l, al], -1) * 255 + .5).clip(0, 255).astype(np.uint8), 'RGBA').save(ten, optimize=True); print('XONG', os.path.basename(ten), co, 'px', round(time.time() - t), 'giây', flush=True)
