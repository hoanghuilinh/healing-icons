"""12 hình mẫu của style 1 (đồ chơi nhựa dán sticker): python hinh.py <tên> <ra.png> [cỡ=420] [mẫu=48] [luồng=2]

Mỗi hàm là một icon. Chạy node sticker.mjs một lần trước để có ảnh sticker. Bản cuối dùng cỡ 1024, mẫu 60 (kính 160).
"""
import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from kit3d import *
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, box as sbox
from shapely.ops import unary_union
def vien(g):
    """shapely -> danh sách vòng điểm"""
    gs = g.geoms if isinstance(g, MultiPolygon) else [g]; return [list(r.coords)[:-1] for p in gs for r in (p.exterior, *p.interiors)]
def bo2(g, r, q=16): return g.buffer(-r, quad_segs=q).buffer(2 * r, quad_segs=q).buffer(-r, quad_segs=q)
XANH, CAM, HONG, LUC, VANG, DO, TIM, CHANH = '#0f62f4', '#f45c1c', '#ec62bd', '#159a4b', '#f3b02a', '#e02d12', '#8450ee', '#c9dc14'

def chu(t, co, m, cha=None, day=.004, dam='Inter-Bold', **d):
    c = bpy.data.curves.new('c', 'FONT'); c.body, c.size, c.extrude, c.align_x, c.align_y = t, co, day, 'CENTER', 'CENTER'; c.font = bpy.data.fonts.load(f'/usr/share/fonts/opentype/inter/{dam}.otf', check_existing=True); o = dong(them(bpy.data.objects.new('c', c), m, cha)); o.data.transform(Matrix.Rotation(math.pi / 2, 4, 'X')); return dat(o, **d)
def day_bi(P, m, r=.028, buoc=.07, kin=False, cha=None):
    P = cong(P, 60, kin); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    for a in np.arange(0, L[-1], buoc): cau(r, m, 20, cha=cha, vi=tuple(np.interp(a, L, P[:, i]) for i in range(3)))

def gift():
    the(33, 23, -9); than, nap = nhua(TRANG), nhua(XANH, .36); vd = vai('#f1541c', 42, .55, uv_=False)
    b = hop((1.5, 1.5, 1.12), .07, than, vi=(0, 0, -.2)); l = hop((1.68, 1.68, .40), .09, nap, vi=(0, 0, .46))
    for k in ((1.53, .34, 1.13), (.34, 1.53, 1.13)): hop(k, .03, vd, vi=(0, 0, -.2))
    for k in ((1.715, .36, .435), (.36, 1.715, .435)): hop(k, .10, vd, vi=(0, 0, .46))
    vn = vai('#f1541c', 9, .5)
    for s, g, cao in ((1, 28, .0), (-1, 28, .03)):
        n = nhom((0, 0, .70), (0, 0, g)); dai([(0, 0, .02), (s * .26, 0, .20 + cao), (s * .60, 0, .40 + cao), (s * .90, 0, .30 + cao), (s * .88, 0, .10), (s * .56, 0, .03), (s * .22, 0, .035), (0, 0, .05)], (0, 1, 0), [.07, .13, .2, .23, .23, .2, .13, .07], .035, vn, cha=n)
    for d in ([(0, 0, .72), (.18, -.26, .745), (.40, -.52, .72), (.62, -.80, .70), (.72, -.96, .60)], [(0, 0, .72), (-.24, -.16, .75), (-.52, -.36, .715), (-.80, -.52, .70), (-.98, -.62, .56)]):
        h = V((d[-1][1] * -1, d[-1][0], 0)).normalized(); dai(d, tuple(h), [.07, .13, .17, .18, .18], .03, vn)
    hop((.27, .27, .22), .1, vn, vi=(0, 0, .80), xoay=(0, 0, 28))
    ct = nhua('#ffe9df', .6, 0)
    for d in ([(0, 0, .72), (.18, -.26, .745), (.40, -.52, .72), (.62, -.80, .70), (.72, -.96, .60)], [(0, 0, .72), (-.24, -.16, .75), (-.52, -.36, .715), (-.80, -.52, .70), (-.98, -.62, .56)]): h = V((d[-1][1] * -1, d[-1][0], 0)).normalized(); chi(d[1:], tuple(h), .125, ct, .0065, .05, .032, .016)
    g = nhom((-.93, -.40, .02), (4, 0, -84)); th = Polygon([(-.17, -.30), (.17, -.30), (.17, .14), (.08, .25), (-.08, .25), (-.17, .14)]); lo = Point(0, .16).buffer(.035, 24); the_ = tam(vien(bo2(th, .03).difference(lo)), .03, .008, nhua('#f7f3f0', .5, .2), cha=g); tien([(.034, -.022), (.058, -.022), (.058, .022), (.034, .022), (.034, -.022)], kim_loai('#efb65a', .2), .006, 40, cha=g, vi=(0, 0, .16), xoay=(90, 0, 0))
    day_bi([(-.93, -.40, .19), (-.98, -.38, .36), (-.90, -.33, .69), (-.62, -.22, .705), (-.2, -.1, .72)], kim_loai('#cfcccb', .18), .02, .05)
    dan('cuoi', b, (-.45, -.75, -.40), (0, -1, 0), .60, -14, (38, .35, .10), nhan=2, hat=3); dan('hoahong', b, (.46, -.75, -.10), (0, -1, 0), .50, 10, (-40, .5, .08), hat=5); dan('no', the_, (-.95, -.40, -.10), (-1, -.105, 0), .25, -8, sau=.1, nhan=0, ho=.002); dan('mon', b, (-.75, .44, -.44), (-1, 0, 0), .50, 8, (200, .45, .1), hat=2)
    dan('chuoi', b, (.60, -.75, -.52), (0, -1, 0), .52, 24, hat=7); dan('hanhtinh', l, (.43, -.84, .44), (0, -1, 0), .38, 10, (60, .5, .08), hat=4); dan('tia', l, (-.40, -.65, .66), (0, 0, 1), .34, 28, (250, .5, .08), hat=6); dan('co', b, (-.75, -.60, -.58), (-1, 0, 0), .34, -14, hat=9)

def gear():
    the(-24, 12, 10); m = nhua(TRANG); n = 8; q = []
    for i in range(n):
        a = 2 * math.pi * i / n
        for da, r in ((-.235, .73), (-.165, 1.0), (.165, 1.0), (.235, .73)): q.append((r * math.sin(a + da), r * math.cos(a + da)))
    g = bo2(Polygon(q), .055).difference(Point(0, 0).buffer(.30, 48)); o = tam(vien(g), .46, .055, m)
    ranh = tam([tron(.60), tron(.42)], .2, .015, None, vi=(0, -.23, 0)); o = khoet(o, ranh); o.data.materials.clear(); o.data.materials.append(nhua(TRANG, bo=.012))
    tam([tron(.595), tron(.425)],   .05, .012, nhua(CAM), vi=(0, -.125, 0)); k = kim_loai('#cfcccb', .26, xuoc=.7)
    tien([(.30, -.25), (.30, .27), (.385, .27), (.385, .245), (.33, .235), (.215, .235), (.215, -.25)], k, .02, xoay=(90, 0, 0))
    for i in range(4): a = math.radians(45 + 90 * i); oc((.51 * math.cos(a), -.158, .51 * math.sin(a)), (0, 20 * i, 0), .062)
    vk = nhua('#fbe9e0', .5, 0)
    for i in range(48):
        a = 2 * math.pi * i / 48; hop((.008, .006, .05 if i % 4 else .0), .001, vk, 1, vi=(.565 * math.cos(a), -.152, .565 * math.sin(a)), xoay=(0, 90 - math.degrees(a), 0)) if i % 4 else None
    dan('mui', o, (-.53, -.23, .60), (0, -1, 0), .56, 8, (60, .4, .1), nhan=2, hat=4); dan('ve', o, (.62, -.23, -.53), (0, -1, 0), .62, -42, (180, .5, .1), hat=6); dan('cau', o, (.80, -.23, .30), (0, -1, 0), .46, -20, (10, .5, .08)); dan('hanhtinh', o, (-.76, -.23, -.40), (0, -1, 0), .36, -8, hat=8); dan('tim', o, (.02, -.23, .88), (0, -1, 0), .34, 10, hat=9); dan('sao', o, (-.36, -.23, -.80), (0, -1, 0), .36, 14, (230, .5, .1), hat=10)

def face_grin():
    the(-14, 6, 9); m = nhua('#d3dd10', .34, .10); b = cau(1, m, 128, co=(1, .82, 1)); b = dong(b)
    b.data.transform(Matrix.Diagonal((1, .82, 1, 1))); b.scale = (1, 1, 1)
    pts = [(-.56, .02), (.56, .02)] + [(.56 * math.cos(-a), .02 - .60 * math.sin(a)) for a in np.linspace(.12, math.pi - .12, 40)]; mg = bo2(Polygon(pts), .05)
    dao = tam(vien(mg), .9, .01, None, vi=(0, -.86, -.12)); b = khoet(b, dao); b.data.materials.clear(); b.data.materials.append(nhua('#d3dd10', .34, .10, bo=.02))
    trong = cau(.93, chat('#4a0d12', .5), 96, co=(1, .72, 1)); xam = nhua('#f4f1ef', .25, 0)
    tr = tam(vien(bo2(mg.buffer(-.012).intersection(sbox(-1, -.17, 1, .1)), .03)), .9, .004, None, vi=(0, -.6, -.12)); vo = cau(1, None, 96); vo.data.transform(Matrix.Diagonal((.965, .785, .965, 1))); tr = khoet(tr, vo, kieu='INTERSECT', goc=40); tr.data.materials.clear(); tr.data.materials.append(nhua('#f6f3f1', .22, 0, bo=.035))
    luoi_ = cau(.3, nhua('#ee5f8f', .3, 0), 48, vi=(0, -.50, -.60), co=(1.1, .62, .5))
    for s in (-1, 1): cau(.12, nhua_bong('#161415', .12), 48, vi=(s * .34, -.755, .30), co=(.95, .42, 1.75), xoay=(18, s * -3, s * 8))
    k = kim_loai('#cfcccb', .2); tien([(.0, .06), (.11, .06), (.13, .02), (.13, -.08), (0, -.08)], k, .02, vi=(0, 0, 1.0)); vong(.075, .022, k, vi=(0, 0, 1.105), xoay=(0, 0, 90)); vong(.16, .026, k, vi=(.02, 0, 1.24), xoay=(20, 0, 12))
    dan('tim', b, (.70, -.50, .50), (.62, -.62, .46), .46, 14, (35, .35, .1), hat=3); dan('sao', b, (-.74, -.45, -.40), (-.66, -.62, -.40), .44, -10, (200, .4, .1), hat=6); dan('tenlua', b, (-.44, -.44, .72), (-.44, -.62, .72), .44, 8, (150, .45, .09), hat=5); dan('hanhtinh', b, (.86, -.34, -.20), (.86, -.52, -.20), .38, 12, (-20, .5, .08), hat=7)

def user():
    the(-22, 10, 7); d = cau(.50, nhua(TRANG, .38), 96, vi=(0, 0, .60)); m = nhua(HONG)
    pr = [(0, .30)] + [(.86 * math.sin(a), -.60 + .90 * math.cos(a)) for a in np.linspace(.06, math.pi / 2, 40)] + [(.86, -.68), (0, -.68)]
    b = tien(pr, m, [0] * 41 + [.06, 0], 128, goc=60, co=(1, .66, 1)); b.data.transform(Matrix.Diagonal((1, .66, 1, 1))); b.scale = (1, 1, 1)
    tien([(.20, -.02), (.33, -.02), (.33, .10), (.20, .10)], nhua(TRANG, .38), .04, vi=(0, 0, .16), co=(1, .8, 1))
    cay = bvh([b]); Gi = GOC.matrix_world.inverted(); G = GOC.matrix_world
    def bam(p, ho): h = cay.ray_cast(G @ V((p[0], -3, p[1])), (G.to_3x3() @ V((0, 1, 0))).normalized()); q = Gi @ h[0]; n = (Gi.to_3x3() @ h[1]).normalized(); return q - (n if n.y > 0 else -n) * ho, (-n if n.y > 0 else n)
    for s in (-1, 1):
        L = [bam((s * x, z), .012) for x, z in ((.30, .155), (.29, .08), (.25, -.02), (.18, -.13), (.09, -.25), (.025, -.335))]; P = [a for a, _ in L]; N = [n for _, n in L]
        T = [(P[min(i + 1, 5)] - P[max(i - 1, 0)]).normalized() for i in range(6)]; dai([tuple(a) for a in P], [tuple(t.cross(n)) for t, n in zip(T, N)], .058, .022, vai('#20a552', 12, .5))
    k = kim_loai('#cfcccb', .22); c, n0 = bam((0, -.37), .05); g = nhom(tuple(c), (-14, 0, 0)); hop((.13, .05, .10), .02, k, cha=g); vong(.05, .014, k, cha=g, vi=(0, -.005, -.075)); hop((.10, .03, .05), .012, k, cha=g, vi=(0, -.005, -.125))
    c, _ = bam((0, -.56), .10); g = nhom((0, c.y + .015, -.735), (-9, 5, 0)); t = tam(vien(Polygon(cn(.50, .62, .07)).difference(Polygon(cn(.13, .035, .016)).buffer(0).__class__([(x, y + .262) for x, y in cn(.13, .035, .016)]))), .045, .014, nhua(TRANG, .35), cha=g)
    luoi([(-.21, -.027, -.27), (.21, -.027, -.27), (.21, -.027, .215), (-.21, -.027, .215)], [(0, 1, 2, 3)], anh(O + '/st/the.png', .3, Coat_Weight=.6, Coat_Roughness=.08), cha=g, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    dan('tinnhan', d, (.30, -.32, .78), (.60, -.64, .36), .40, 10, (40, .45, .09), hat=3); dan('ve', b, (.36, -.50, -.54), (.3, -.95, .1), .38, -24, hat=8); dan('hanhtinh', b, (.58, -.42, -.27), (.5, -.8, .32), .38, 12, (40, .4, .1), hat=2); dan('tia', b, (-.60, -.42, -.32), (-.5, -.8, .32), .40, -16, (220, .5, .1), hat=5)

def trophy():
    the(-20, 15, 9); v = kim_loai('#fbc96c', .2); n = nhua(LUC)
    pr = [(0, -.62), (.31, -.62), (.31, -.54), (.12, -.46), (.085, -.30), (.17, -.22), (.17, -.15), (.09, -.09), (.36, .0), (.57, .24), (.62, .80), (.71, .87), (.71, .95), (.62, .97), (.565, .90), (.54, .34), (.36, .13), (0, .08)]
    r = [0, .03, .03, .05, .08, .035, .035, .04, .18, .30, .05, .03, .035, .03, .06, .2, .1, 0]; c = tien(pr, v, r, 128, goc=0)
    for s in (-1, 1): ong([(s * .56, 0, .74), (s * .80, 0, .85), (s * .99, 0, .74), (s * 1.0, 0, .48), (s * .84, 0, .25), (s * .50, 0, .16)], .06, v, tron=False)
    hop((.84, .68, .16), .055, n, vi=(0, 0, -.70)); d = hop((1.10, .90, .36), .09, nhua(TRANG), vi=(0, 0, -.95))
    hop((.56, .03, .19), .012, kim_loai('#d8d5d4', .3), vi=(0, -.452, -.95)); [oc((s * .235, -.475, -.95), (0, 30 * s, 0), .026) for s in (-1, 1)]
    chu('NO. 1', .13, cao_su('#262425', .5), vi=(0, -.470, -.95)); dan('vuong', c, (.05, -.66, .50), (.05, -1, 0), .64, -4, (40, .4, .08), nhan=2, hat=3); dan('cuoi', d, (.55, .05, -.93), (1, 0, 0), .36, 12, (30, .5, .1)); dan('tim', c, (-.46, -.44, .26), (-.68, -.70, -.12), .36, 14, hat=4); dan('sao', c, (.40, -.46, .70), (.58, -.80, .05), .36, 12, (30, .5, .08), hat=5); dan('hoahong', d, (-.42, -.45, -.97), (0, -1, 0), .27, -10, hat=6)
    vr = vai('#f0361a', 14, .5); dai([(1.02, -.05, .56), (1.08, -.16, .34), (.99, -.20, .10), (1.07, -.17, -.16)], (.9, .45, 0), [.05, .09, .10, .10], .02, vr); dai([(1.0, -.05, .56), (.93, -.18, .38), (.84, -.24, .20), (.85, -.24, .0)], (.85, -.5, .1), [.05, .09, .10, .10], .02, vr); hop((.17, .20, .15), .06, vr, vi=(1.0, -.04, .56), xoay=(0, 12, 20))

def xoan(p, R, r, so, m, cha=None, n=18):
    """dây xoắn lò xo quanh đường p"""
    q = cong(p, 60); t = np.linspace(0, len(q) - 1, so * n); i = np.clip(t.astype(int), 0, len(q) - 2); f = (t - i)[:, None]; c = q[i] * (1 - f) + q[i + 1] * f; T = q[i + 1] - q[i]; T /= np.linalg.norm(T, axis=1, keepdims=True); u = np.cross(T, (.13, .2, 1.)); u /= np.linalg.norm(u, axis=1, keepdims=True); w = np.cross(T, u); a = np.arange(len(t)) / n * 2 * math.pi
    return ong([tuple(x) for x in c + R * (u * np.cos(a)[:, None] + w * np.sin(a)[:, None])], r, m, cha=cha, muot=0)

def cat():
    the(-24, 10, 0); tr = nhua(TRANG); cm = nhua(CAM, .34); h = hop((1.50, 1.14, 1.12), .36, tr, 12, vi=(0, 0, .30))
    for s in (-1, 1):
        g = nhom((s * .47, .03, .80), (0, s * 13, 0)); khoi(bo2(Polygon([(-.33, -.16), (.33, -.16), (s * .10, .54)]), .09), .34, .11, tr, cha=g); tam(vien(bo2(Polygon([(-.17, -.02), (.17, -.02), (s * .055, .30)]), .045)), .04, .014, nhua(HONG, .34), cha=g, vi=(0, -.165, 0))
    tam(vien(Polygon(cn(1.20, .84, .26)).difference(Polygon(cn(1.0, .64, .18)))), .15, .05, cm, vi=(0, -.575, .29)); tam(cn(1.04, .68, .18), .06, .01, nhua_bong('#0b0a0b', .1), vi=(0, -.555, .29))
    N = 24; w, k = 1.03, .69; vs = [((i / N - .5) * w, -.605 - .035 * (1 - (2 * i / N - 1) ** 2) * (1 - (2 * j / N - 1) ** 2), .29 + (j / N - .5) * k) for i in range(N + 1) for j in range(N + 1)]
    luoi(vs, [(i * (N + 1) + j, (i + 1) * (N + 1) + j, (i + 1) * (N + 1) + j + 1, i * (N + 1) + j + 1) for i in range(N) for j in range(N)], anh(O + '/st/manmeo.png', .34, .85, Specular_IOR_Level=.22), uv=[(i / N, j / N) for i in range(N + 1) for j in range(N + 1)])
    rau = cao_su('#1b1a1b', .35)
    for s in (-1, 1):
        for z, z2 in ((.20, .25), (.10, .08), (.0, -.09)): ong([(s * .70, -.40, z), (s * .90, -.52, (z + z2) / 2 + .015), (s * 1.10, -.58, z2)], .017, rau)
    b = hop((.94, .80, .86), .30, tr, 10, vi=(0, .04, -.56))
    for s in (-1, 1): hop((.36, .46, .24), .10, tr, vi=(s * .25, -.26, -.93)); hop((.375, .475, .08), .03, cm, vi=(s * .25, -.26, -1.03))
    tien([(.37, -.05), (.47, -.05), (.47, .05), (.37, .05)], cm, .045, vi=(0, .02, -.24), co=(1, .92, 1)); v = kim_loai('#efb245', .2, bo=.01); c = cau(.115, v, 48, vi=(0, -.47, -.34)); khoet(c, hop((.3, .3, .022), .001, None, 1, vi=(0, -.47, -.375)), cau(.03, None, 24, vi=(0, -.58, -.375)), goc=0); tien([(.075, -.02), (.12, -.02), (.12, .02), (.075, .02)], v, .012, vi=(0, -.47, -.335))
    xoan([(.30, .30, -.80), (.66, .30, -.86), (.95, .16, -.62), (.99, .10, -.26)], .068, .027, 13, nhua('#6d43e6', .34, 0)); g = nhom((.99, .10, -.12), (0, 6, 0)); hop((.17, .11, .22), .035, tr, cha=g); hop((.115, .05, .13), .006, kim_loai('#cfcccb', .25), cha=g, vi=(0, 0, .155))
    [hop((.02, .24, .026), .009, cao_su('#141213'), 3, vi=(.744, .0, .21 - i * .055)) for i in range(3)]; [oc((s * .488, -.655, z), (0, 25 * s, 0), .026) for s in (-1, 1) for z in (-.018, .598)]
    for x, z, c in ((-.20, -.60, DO), (.0, -.63, VANG), (.20, -.60, XANH)): tien([(0, .035), (.04, .035), (.055, .015), (.055, -.03), (0, -.03)], nhua(c, .3, 0), .012, 32, vi=(x, -.375, z), xoay=(90, 0, 0))
    dan('cuoi', h, (.72, -.14, .72), (1, 0, .30), .50, -8, hat=2); dan('cau', h, (.75, .20, .46), (1, 0, .03), .46, 14, hat=4); dan('chan2', h, (.75, -.20, .36), (1, 0, 0), .34, 10, hat=3); dan('tinnhan', h, (.02, -.38, .86), (0, -.45, .9), .40, 8, (90, .5, .08), hat=6); dan('tim', b, (.30, -.36, -.43), (.1, -1, .05), .24, 12, hat=7); dan('sao', b, (.47, -.02, -.52), (1, -.1, 0), .40, -12, (30, .5, .1)); dan('mon', h, (-.44, -.42, .86), (-.1, -.55, .83), .34, 12, hat=5); san_bong(-1.07)

def hand_wave():
    the(14, 6, -12); m = nhua('#f7ac17', .4); L = []
    for x, a, d, r in ((-.375, -12, .72, .132), (-.12, -3.5, .85, .137), (.135, 5, .78, .132), (.375, 15, .60, .118)):
        t = math.radians(a); L.append(ong([(x, 0, .0), (x + math.sin(t) * d * .5, .012, .14 + .22 + d * .42), (x + math.sin(t) * d, -.06, .30 + d * .86)], r, None))
    L.append(ong([(-.14, 0, -.30), (-.44, -.03, -.13), (-.66, -.06, .10), (-.77, -.08, .32)], .135, None)); L.append(hop((1.0, .35, .84), .17, None, 8, vi=(0, 0, -.02))); L.append(ong([(.0, 0, -.2), (0, 0, -.7)], .27, None, muot=0)); o = nan(gop(L), .0175, 10, .5, m)
    vc = vai(TRANG, 34, .6, uv_=False); tien([(.24, -.98), (.40, -.98), (.41, -.60), (.25, -.60)], vc, .06, vi=(0, 0, .02), co=(1, .82, 1)); [tien([(.38, -.028), (.428, -.028), (.428, .028), (.38, .028)], vai(c, 34, .6, uv_=False), .02, vi=(0, 0, z), co=(1, .82, 1)) for z, c in ((-.70, XANH), (-.83, DO))]
    dan('sao', o, (.02, -.17, .02), (0, -1, 0), .60, 8, (38, .4, .09), nhan=2, hat=4); dan('tenlua', o, (.26, -.17, -.24), (.05, -1, 0), .32, 10, (-30, .5, .07), nhan=0, hat=6); dan('hoahong', o, (-.36, -.16, .24), (-.1, -1, .05), .32, -12, hat=8)
    x = nhua(XANH, .32, 0)
    for R, a0, a1 in ((1.17, 28, 52), (1.36, 32, 48)): ong([(R * math.cos(math.radians(a)), 0, .1 + R * math.sin(math.radians(a))) for a in np.linspace(a0, a1, 7)], .048, x)
    for R, a0, a1 in ((1.0, 200, 226),): ong([(R * math.cos(math.radians(a)), 0, .1 + R * math.sin(math.radians(a))) for a in np.linspace(a0, a1, 7)], .048, x)

def sun_cloud():
    the(-16, 9, -3); g = nhom((.42, .46, .37)); s = cau(.49, nhua('#fbb41c', .28, 0), 96, cha=g, co=(1, .68, 1)); rc = nhua(CAM, .32, 0)
    for i in (0, 1, 2, 3, 4, 9): a = 2 * math.pi * i / 10 + .16; ong([(.63 * math.cos(a), 0, .63 * math.sin(a)), (.80 * math.cos(a), 0, .80 * math.sin(a))], .066, rc, cha=g, muot=0)
    B = ((-.58, -.30, .35), (-.17, .02, .48), (.36, -.16, .41), (.70, -.36, .28)); L = [cau(r, None, 48, vi=(x, 0, z), co=(1, .82, 1)) for x, z, r in B] + [ong([(-.55, 0, -.36), (.68, 0, -.36)], .285, None, muot=0)]; m = nhua(TRANG, .27, .05); o = nan(gop(L), .02, 14, .5, m)
    def em(g, buoc=.07): L = g.exterior; n = int(L.length / buoc); return Polygon([tuple(p[:2]) for p in cong([(*L.interpolate(i / n, True).coords[0], 0) for i in range(n)], 8, True)])
    sh = em(lat_cat(o).buffer(.05, quad_segs=16).buffer(-.05, quad_segs=16)); tam(vien(sh.buffer(.055, quad_segs=16)), .022, .007, m); ong([(x, 0, z) for x, z in vien(sh.buffer(.012))[0]], .014, m, True, muot=0)
    k = nhom((.88, -.10, -.46), (0, 118, 0)); tien([(0, .10), (.045, .10), (.045, .06), (.03, .05), (.03, -.02), (.08, -.02), (.08, -.05), (0, -.05)], nhua('#dfe6ee', .25, 0), .008, 40, cha=k)
    dan('hoahong', o, (-.56, -.34, -.24), (-.3, -1, .1), .50, -8, (40, .4, .1), nhan=2, hat=3); dan('mui', o, (.36, -.42, -.22), (.1, -1, .1), .42, 6, (150, .4, .1), hat=5); dan('sao', o, (-.13, -.39, .20), (.05, -1, .3), .42, 10, (40, .45, .09), hat=6); dan('tia', o, (.76, -.22, -.34), (.3, -1, .05), .32, -8, hat=7)

def magnifier():
    the(-24, 10, 0); k = kim_loai('#cfcccb', .2); g = nhom((-.30, 0, .32)); tien([(.565, -.12), (.70, -.12), (.70, .12), (.565, .12), (.565, -.12)], k, .045, 128, cha=g, xoay=(90, 0, 0)); kh = [((.712 if i % 2 else .697) * math.cos(i * math.pi / 80), (.712 if i % 2 else .697) * math.sin(i * math.pi / 80)) for i in range(160)]; tam([kh, tron(.66)], .15, .006, k, cha=g); tien([(.52, -.055), (.575, -.055), (.575, .055), (.52, .055), (.52, -.055)], cao_su(), .015, 128, cha=g, xoay=(90, 0, 0))
    Rk = 1.72; tk = [(.535 * i / 48, math.sqrt(Rk ** 2 - (.535 * i / 48) ** 2) - Rk + .095) for i in range(49)]; tien(tk + [(r, -z) for r, z in tk[::-1]], kinh('#f4faff', 0, 1.45), seg=192, cha=g, goc=30, bo=False, xoay=(90, 0, 0))
    h = nhom((-.30, 0, .32), (0, 135, 0)); tien([(0, .66), (.085, .66), (.085, .74), (.135, .76), (.135, .87), (.10, .88), (0, .88)], k, .018, 64, cha=h); x = nhua(TRANG, .36); xn = nhua(XANH, .34, .1)
    pr = [(0, .86), (.12, .86), (.15, .90)] + [q for i in range(6) for q in ((.155 + .003 * i, .93 + i * .055), (.134 + .003 * i, .945 + i * .055), (.134 + .003 * i, .963 + i * .055), (.156 + .003 * i, .978 + i * .055))] + [(.185, 1.36), (.195, 1.56), (.185, 1.72), (0, 1.72)]; t = tien([(0, 1.268), (.180, 1.268), (.196, 1.50), (.187, 1.72), (0, 1.72)], x, [0, .022, .3, .01, 0], 96, cha=h, goc=60); tien([*pr[:27], (.172, 1.262), (0, 1.262)], xn, [0, .01, .02] + [.006] * 24 + [.01, 0], 80, cha=h, goc=60)
    tien([(0, 1.70), (.192, 1.70), (.192, 1.84), (.12, 1.92), (0, 1.92)], nhua(CAM, .36), [0, .015, .05, .05, 0], 80, cha=h); vong(.085, .024, k, cha=h, vi=(0, 0, 1.955))
    q = GOC.matrix_world.inverted() @ (h.matrix_world @ V((0, 0, 1.0))); p = lambda a, b=0: tuple(V((-.30, 0, .32)) + V((.7071, 0, -.7071)) * a + V((.7071, 0, .7071)) * b)
    e = V(p(1.98)); dai([tuple(e + V(d)) for d in ((0, -.02, .02), (-.05, -.08, -.10), (-.24, -.12, -.17), (-.50, -.13, -.10), (-.60, -.12, .06), (-.45, -.09, .11), (-.22, -.02, .05), (-.03, .06, .0))], (0, 1, .05), [.03, .055, .06, .06, .06, .06, .055, .03], .022, nhua(HONG, .45, .3))
    dan('cuoi', t, tuple(V(p(1.47)) + V((0, -.2, 0))), (.1, -1, .1), .38, 40, (30, .5, .08), sau=.4, hat=3); dan('tim', t, tuple(V(p(1.62, .1)) + V((0, -.12, 0))), (.5, -.7, .5), .24, -20, sau=.4, hat=2)

def calendar_plus():
    the(-27, 15, 7); d = nhua(DO, .36); b = tam(cn(1.56, 1.60, .20), .22, .07, d); tam(cn(1.34, 1.10, .05), .15, .008, giay(), vi=(0, -.165, -.17))
    for i in range(5): tam(cn(1.335, 1.095, .05), .004, .001, giay('#d9d3d0'), vi=(0, -.115 - i * .028, -.17), co=(1.004, 1, 1.004))
    N = 40; W, H = 1.33, 1.09; vs, uv = [], []
    for i in range(N + 1):
        for j in range(N + 1):
            u, w = i / N, j / N; s = max(0, (1 - u) * .75 + (1 - w) * .9 - 1.12); r = .20; a = min(s * .78 / r, 2.6); du = (s * .78 - r * math.sin(a)) if s else 0; y = r * (1 - math.cos(a)) if s else 0; vs.append(((u - .5) * W + du * .64, -.246 - y, -.17 + (w - .5) * H + du * .77)); uv.append((u, w))
    luoi(vs, [(i * (N + 1) + j, (i + 1) * (N + 1) + j, (i + 1) * (N + 1) + j + 1, i * (N + 1) + j + 1) for i in range(N) for j in range(N)], anh(O + '/st/lich.png', .8, alpha=False, sau_trang=True), uv=uv)
    t = tam(cn(1.58, .46, .17), .40, .08, d, vi=(0, -.11, .59)); k = kim_loai('#cfcccb', .2)
    for x in (-.40, .40):
        tien([(0, .012), (.085, .012), (.085, -.02), (0, -.02)], cao_su('#141213', .6), .008, 40, vi=(x, -.312, .58), xoay=(90, 0, 0)); ong([(x, -.27, .56), (x, -.40, .62), (x, -.44, .78), (x, -.33, .92), (x, -.13, .96), (x, .04, .88), (x, .10, .74)], .045, k)
    g = nhom((.60, -.46, -.66), (0, 0, -3)); tien([(0, .13), (.31, .13), (.385, .08), (.40, -.10), (0, -.10)], nhua('#12a04a', .34), [0, .05, .05, .04, 0], 96, cha=g, xoay=(90, 0, 0)); tien([(.38, -.12), (.435, -.12), (.435, .03), (.38, .03), (.38, -.12)], k, .02, 96, cha=g, xoay=(90, 0, 0))
    tam(vien(bo2(unary_union([sbox(-.215, -.062, .215, .062), sbox(-.062, -.215, .062, .215)]), .03)), .09, .03, nhua('#f7f4f3', .32, 0), cha=g, vi=(0, -.15, 0))
    dan('tim', t, (.02, -.32, .60), (0, -1, 0), .40, -10, (40, .4, .1), hat=3); dan('tia', b, (.78, -.02, .16), (1, 0, 0), .34, 8, sau=.3); dan('mui', b, (.78, .0, -.26), (1, 0, 0), .32, -10, sau=.3, hat=4); dan('sao', t, (-.68, -.31, .60), (-.05, -1, 0), .28, 12, hat=5)

def arrow_up_right():
    the(-30, 11, 3); q = [LineString([(-.66, -.66), (.60, .60)]), LineString([(-.20, .62), (.62, .62), (.62, -.20)])]; ng = unary_union([l.buffer(.245, quad_segs=24) for l in q]); ng = ng.buffer(.05, quad_segs=16).buffer(-.05, quad_segs=16); lo = Point(-.68, -.68).buffer(.075, 32); k = kim_loai('#cfcccb', .2)
    v = ng.difference(lo); tam(vien(v), .34, .045, k); t = ng.buffer(-.05).difference(lo.buffer(.06)); e = nhua(TIM, .22, 0, Coat_Weight=.7, Coat_Roughness=.05); o = tam(vien(t), .385, .025, e)
    vong(.20, .034, k, vi=(-.80, 0, -.86), xoay=(0, 0, 62)); day_bi([(-.94, -.03, -.94), (-1.12, -.12, -.62), (-1.14, -.15, -.22), (-.92, -.15, .06), (-.72, -.20, -.12), (-.78, -.24, -.46), (-.84, -.16, -.76)], k, .031, .078, True)
    dan('cuoi', o, (.52, -.2, .50), (0, -1, 0), .46, -6, (40, .4, .08), nhan=2, hat=3); dan('tim', o, (-.10, -.2, .62), (0, -1, 0), .36, 12, hat=2); dan('ve', o, (-.18, -.2, -.18), (0, -1, 0), .46, 45 + 90, (180, .5, .08), hat=4); dan('tia', o, (.60, -.2, -.04), (0, -1, 0), .36, 10, (-60, .5, .08), hat=6); dan('mon', o, (.12, -.2, .14), (0, -1, 0), .36, -14, hat=7)

def scooter_delivery():
    the(-40, 13, 0); la = nhua('#12a552', .3, .08); tr = nhua(TRANG); dn = cao_su(); k = kim_loai('#cfcccb', .2)
    for x in (-.66, .86):
        g = nhom((x, 0, -.62), (90, 0, 0)); tien([(.18, -.09), (.26, -.12), (.33, -.09), (.35, 0), (.33, .09), (.26, .12), (.18, .09)], dn, [0, .04, .05, .1, .05, .04, 0], 96, cha=g, goc=0); [tien([(.337, z - .008), (.352, z - .008), (.352, z + .008), (.337, z + .008)], cao_su('#0d0c0d'), .002, 96, cha=g) for z in (-.04, .04)]
        tien([(0, -.10), (.055, -.10), (.07, -.06), (.15, -.06), (.185, -.095), (.205, -.095), (.205, .095), (.185, .095), (.15, .06), (.07, .06), (.055, .10), (0, .10)], tr, .014, 96, cha=g)
        for i in range(5): a = 2 * math.pi * i / 5; tien([(0, .064), (.022, .064), (.022, .05), (0, .05)], cao_su('#2a2829'), .002, 24, cha=g, vi=(.11 * math.cos(a), .11 * math.sin(a), 0))
        cau(.032, k, 24, cha=g, vi=(0, 0, .10))
    th = Polygon([(-1.05, -.34), (-1.10, -.02), (-.92, .17), (-.30, .17), (-.10, .04), (.02, -.24), (.06, -.50), (-.22, -.52)]).difference(Point(-.66, -.62).buffer(.41, 48)); khoi(bo2(th, .11), .60, .19, la, .0125, lambda x, z: 1 - .22 * max(0, (-.55 - x)) - .25 * max(0, x + .25))
    tam(vien(bo2(Polygon([(-.18, -.53), (.56, -.53), (.56, -.42), (-.18, -.42)]), .04)), .54, .04, la); tam(vien(bo2(Polygon([(-.02, -.43), (.46, -.43), (.46, -.395), (-.02, -.395)]), .012)), .40, .01, dn)
    dai([(.48, 0, -.47), (.62, 0, -.36), (.68, 0, -.08), (.62, 0, .24), (.51, 0, .52)], (0, 1, 0), [.22, .29, .32, .30, .19], .10, la, canh=4); dai([(.555, 0, -.30), (.60, 0, -.08), (.55, 0, .20), (.47, 0, .42)], (0, 1, 0), [.20, .24, .23, .14], .05, tr, canh=4)
    for y in (-.155, .155): ong([(.55, y * .7, .10), (.72, y, -.26), (.86, y, -.62)], .034, k)
    dai([(.86 + .41 * math.cos(a), 0, -.62 + .41 * math.sin(a)) for a in np.radians(np.linspace(18, 158, 9))], (0, 1, 0), [.10, .15, .165, .165, .15, .11], .055, la, canh=4)
    ong([(.47, 0, .40), (.47, 0, .60)], .075, dn, muot=0); hop((.27, .36, .27), .11, la, 9, vi=(.49, 0, .67), xoay=(0, -12, 0)); g = nhom((.60, 0, .69), (0, 80, 0)); tien([(0, 0), (.145, 0), (.145, .075), (.11, .085), (.10, .05), (0, .05)], k, .014, 64, cha=g); tien([(0, .085), (.06, .078), (.10, .05), (0, .04)], chat('#fff3c4', .15, 0, Emission_Color='#ffe9a0', Emission_Strength=.75, Coat_Weight=1.0), [0, .05, .01, 0], 64, cha=g)
    ong([(.33, -.42, .84), (.45, -.24, .88), (.47, 0, .82), (.45, .24, .88), (.33, .42, .84)], .034, k)
    for s in (-1, 1):
        ong([(.34, s * .41, .842), (.27, s * .56, .82)], .052, dn, muot=0); ong([(.45, s * .24, .88), (.50, s * .34, 1.0), (.50, s * .40, 1.10)], .017, k); g = nhom((.50, s * .42, 1.17), (0, -84, 0)); tien([(0, -.035), (.07, -.03), (.115, .0), (.115, .02), (0, .02)], la, [0, .04, .02, .008, 0], 48, cha=g); tien([(0, .024), (.098, .024), (.098, .01), (0, .01)], kim_loai('#dfe3e6', .05), .003, 48, cha=g)
    tam(vien(bo2(Polygon([(-.56, .13), (-.10, .10), (-.02, .16), (-.12, .25), (-.56, .30)]), .035)), .44, .06, cao_su('#232021', .55), min_=7)
    for y in (-.2, .2): ong([(-1.10, y, .20), (-.44, y, .20)], .026, k, muot=0)
    hop((.78, .74, .05), .015, dn, vi=(-.79, 0, .245)); kr = kraft(); b = hop((.74, .72, .64), .03, kr, vi=(-.79, 0, .59)); bg = chat('#efe9e2', .35, 0, Alpha=.72); hop((.748, .17, .648), .031, bg, vi=(-.79, 0, .59)); hop((.75, .012, .02), .003, chat('#6d4822', .9), vi=(-.79, 0, .905))
    ong([(-1.20, 0, -.02), (-1.13, 0, .0)], .05, nhua_bong('#e0240f', .15), muot=0)
    xe = [o for o in GOC.children if o.type == 'MESH' and o.data.materials and o.data.materials[0] == la]
    dan('nhan', b, (-.74, -.36, .57), (0, -1, 0), .48, 0, (225, .5, .08)); dan('tim', b, (-.42, -.18, .74), (1, 0, 0), .32, 12); dan('gio', b, (-.42, .12, .47), (1, 0, 0), .36, -14); dan('tia', xe, (-.38, -.30, -.10), (0, -1, 0), .42, 10, (40, .5, .08), hat=3); dan('cuoi', xe, (.66, .0, .06), (1, 0, 0), .36, -10, hat=5); san_bong(-.97)


if __name__ == '__main__':
    ten, ra = sys.argv[1], sys.argv[2]; co, mau_, lu = (int(a) for a in (sys.argv[3:6] + ['420', '48', '2'][len(sys.argv) - 3:]))
    the_gioi(); den(); globals()[ten.replace('-', '_')](); canh(); canh_anh(os.path.abspath(ra)); xuat(os.path.abspath(ra), co, mau_, lu)
