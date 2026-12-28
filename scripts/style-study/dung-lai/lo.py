"""Lò dựng lại mẫu gốc. Dùng: trong ct/<tên>.py viết def dung(L): ... ; chạy bằng lam.py.
L.khop(...) giải góc máy; v = L.vat(kq) tạo vật theo tư thế; v.tren(uv, z=..) đổi điểm ảnh thành điểm trên vật; L.in_len(...) dán hình in phẳng theo phép chiếu."""
import sys, os, json, math, time, warnings
warnings.filterwarnings('ignore')
D = (__import__('os').environ.get('HOC', './') + '')
sys.path[:0] = [D + 's1', D + 'goc']
import hl3d as K
from hl3d import *
from khop import *
from khop import R as Xoay
from types import SimpleNamespace as NS
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, binary_erosion, binary_dilation, distance_transform_edt, label
import OpenEXR

def nhua(c=TRANG, nham=.42, hat=.13, bo=0, **k): return chat(c, nham, hat, 230, .003, bo=bo, **k)   # đo trên mẫu: nhựa gốc không xuyên sáng

# ---------- đèn: bầu ánh sáng chia ô + vài đèn gần; độ sáng từng ô do máy giải từ mẫu ----------
GAN = {'g0': (-.70, .60, .40), 'g1': (-.25, .92, .30), 'g2': (0, .50, .87), 'g3': (.70, .60, .40), 'g4': (-.90, 0, .45), 'g5': (.90, .05, .45)}
KHO_DEN = {}
KIM = {'vang': (1., .305, .03, 1.), 'crom': (1., 1., 1., .95, .55)}   # màu kim loại đã đo: giữ tỉ lệ màu, chỉ giải độ sáng (số cuối: trần)
GIU_DEN = float(os.environ.get('GIU_DEN', '.05'))   # mức kéo 4 đèn về độ sáng chung của bộ
BO_DEN = ['', 'real']   # bộ và kiểu đang dựng, để chọn dàn đèn
def doc_dan():
    """dàn đèn của bộ đang dựng: den/<bộ>.<kiểu>.dan.json, chưa có thì dùng dàn chung den/dan.<kiểu>.json"""
    if 'DAN' in os.environ: return json.loads(os.environ['DAN'])
    for f in (f'{D}goc/den/{BO_DEN[0]}.{BO_DEN[1]}.dan.json', f'{D}goc/den/dan.{BO_DEN[1]}.json', f'{D}goc/den/dan.real.json'):
        if os.path.exists(f): return json.load(open(f))
KHONG_BONG = set()   # đèn không soi hình lên mặt bóng (den_sat)
DEN_HOP = {}   # hộp đèn có cạnh rõ, thêm vào bầu ánh sáng tự do (đo từ vệt phản chiếu trên một vật tròn của bộ): tên -> h, co (nửa góc), xoay, w
def dat_o(n):
    """chia bầu ánh sáng thành n ô (nhiều ô: phản chiếu nét hơn, giải lâu hơn)"""
    global N_O, HUONG; N_O = n
    if n == 4:   # dàn đèn thật của bộ mới: 4 hộp đèn, nền đen
        KHO_DEN.clear(); xa = 5.; q = doc_dan(); KHO_DEN.update({'d_' + k: (tuple(v['h']), tuple(2 * xa * math.tan(math.radians(a)) for a in v['co']), v['xoay'], v['w'], xa) for k, v in q.items() if isinstance(v, dict)}); return
    i = np.arange(n) + .5; ph, th = np.arccos(1 - 2 * i / n), math.pi * (1 + 5 ** .5) * i; HUONG = np.c_[np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)]   # (phải, lên, về máy ảnh)
    s = 2 * 8 * math.tan(math.sqrt(4 / n) * .98); KHO_DEN.clear(); KHO_DEN.update({f'o{k:03d}': (tuple(h), (s, s), 0, .25 * 64 / n, 8.) for k, h in enumerate(HUONG)}); KHO_DEN.update({k: (h, (1.5, 1.5), 0, .06, 2.4) for k, h in GAN.items()}); KHO_DEN.update({'h_' + k: (tuple(v['h']), tuple(v['canh_']) if 'canh_' in v else tuple(2 * 7. * math.tan(math.radians(a)) for a in v['co']), v.get('xoay', 0), v.get('w', 1.), v.get('xa', 7.)) for k, v in DEN_HOP.items()})
dat_o(int(os.environ.get('SO_O', '64')))
def bau_anh(w, d=8., co=(512, 256), nhon=.55):
    """độ sáng từng ô -> ảnh bầu trời trải phẳng, loang mềm giữa các ô (giữ nguyên tổng ánh sáng)"""
    W, H = co; u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); f, t = (.5 - u) * 2 * math.pi, (v - .5) * math.pi; D_ = np.stack([np.cos(f) * np.cos(t), np.sin(t), -np.sin(f) * np.cos(t)], -1); K_ = np.exp((np.tensordot(D_, HUONG, ([2], [1])) - 1) * N_O * nhon); return (K_ @ np.asarray(w)) / K_.sum(-1) * N_O / (4 * math.pi)
GOI, TRAN, DAM = .62, .945, float(os.environ.get('DAM', '1.0'))   # vai sáng, trần sáng, độ rực thêm ở khâu cuối
YL = np.array([.2126, .7152, .0722])
EP = ['goc']   # cách ép sáng: 'goc' (bộ mẫu số 1) hoặc 'phim' (các bộ mới: từng kênh x/(1+x), đo từ đường màu của vàng)
W2 = float(os.environ.get('W2', '0')) or 1e9   # điểm trắng (bình phương) của đường cong nén sáng; 1e9: không có điểm trắng
TR = 1.004 if W2 > 1e8 else .9937
BANG = [None]   # đường ép sáng đo được của riêng một bộ: (ánh sáng thật, độ sáng hiện) tăng dần; None: dùng x/(1+x)
BANG_Q = [None]   # bậc q của họ đường y = x / (1 + x^q)^(1/q): q = 1 là x/(1+x), q lớn dần thành cắt thẳng ở trần
def dat_ep(ten='goc', q=None):
    """chọn đường ép sáng: 'goc', 'cat', hoặc 'phim' với bậc q (None: x/(1+x) hay bảng đang có)"""
    EP[0] = ten; BANG_Q[0] = q; BANG[0] = None
    if q and ten == 'phim': x = np.r_[0, np.geomspace(1e-5, 3e2, 5000)]; y = np.minimum(1.004 * x / (1 + x ** q) ** (1 / q), 1); y = np.maximum.accumulate(y + np.arange(len(y)) * 1e-12); BANG[0] = np.c_[x, y]
def _cong(l): return np.minimum(TR * l * (1 + l / W2) / (1 + l), 1) if BANG[0] is None else np.interp(l, BANG[0][:, 0], BANG[0][:, 1])
def len_anh(l):
    """tuyến tính -> sRGB, ép êm phần quá sáng (đảo ngược được)"""
    if EP[0] == 'phim': return _gam(_cong(np.maximum(l, 0)))
    if EP[0] == 'cat': return _gam(np.clip(l, 0, 1))   # cắt thẳng ở trần: kênh nào quá sáng thì cháy 255
    k = TRAN - GOI; l = np.maximum(l, 0); y_ = (l * YL).sum(-1, keepdims=True); l = np.maximum(y_ + (l - y_) * DAM, 0); m = l.max(-1, keepdims=True); e = np.where(m > GOI, GOI + k * (1 - np.exp(-(m - GOI) / k)), m); l = l * e / np.maximum(m, 1e-6); return np.where(l <= .0031308, l * 12.92, 1.055 * np.clip(l, 0, 1) ** (1 / 2.4) - .055)
def tuyen(s): s = np.asarray(s, float); return np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4)
def ve_tuyen(s):
    """sRGB của mẫu -> ánh sáng tuyến tính trước khi ép"""
    if EP[0] == 'phim':
        if BANG[0] is not None: return np.interp(np.minimum(tuyen(s), .988 if BANG_Q[0] else 1.), BANG[0][:, 1], BANG[0][:, 0])
        if W2 > 1e8: s = np.minimum(tuyen(s), .988); return s / (TR - s)
        s = np.minimum(tuyen(s), .9995); b = TR - s; return (-b + np.sqrt(b * b + 4 * TR * s / W2)) / (2 * TR / W2)
    if EP[0] == 'cat': return tuyen(s)
    k = TRAN - GOI; l = tuyen(s); m = l.max(-1, keepdims=True); g = np.where(m > GOI, GOI - k * np.log(np.maximum(1 - (np.minimum(m, TRAN) - GOI) / k, .03)), m); l = l * g / np.maximum(m, 1e-6); y_ = (l * YL).sum(-1, keepdims=True); return np.maximum(y_ + (l - y_) / DAM, 0)
def _nhay(T):
    """độ nhạy của màn hình theo ánh sáng tuyến tính (trọng số khi giải)"""
    if EP[0] == 'phim' and BANG[0] is not None: h = .01 * T + 1e-3; return (_cong(T + h) - _cong(np.maximum(T - h, 0))) / (T + h - np.maximum(T - h, 0)) / (.03 + np.sqrt(_cong(T)))
    if EP[0] == 'phim': return (1 + 2 * T / W2 + T * T / W2) / (1 + T) ** 2 / (.03 + np.sqrt(_cong(T)))
    return np.repeat(1 / (.03 + np.sqrt(T.mean(-1, keepdims=True))), 3, -1)
def _doc(p, T):
    """độ dốc từ ánh sáng tuyến tính sang màn hình giữa giá trị đang có và đích"""
    if EP[0] != 'phim': return _nhay(T)
    d = p - T; g = np.abs(d) > 1e-3 * T + 1e-4; return np.where(g, (_hien(p) - _hien(T)) / np.where(g, d, 1), _nhay(T))
def _hien(T): return np.sqrt(np.maximum(_cong(np.maximum(T, 0)) if EP[0] == 'phim' else T, 1e-5))
def _gam(l): l = np.asarray(l, float); return np.where(l <= .0031308, l * 12.92, 1.055 * np.maximum(l, 1e-9) ** (1 / 2.4) - .055)
def hexrgb(h): return np.array([int(h.lstrip('#')[i:i + 2], 16) for i in (0, 2, 4)]) / 255
def rgbhex(c): return '#' + ''.join('%02x' % int(round(max(0, min(1, float(x))) * 255)) for x in c)

class Vat:
    """một vật với tư thế đã khớp; mọi khối tạo sau đó nằm trong toạ độ của nó"""
    def __init__(s, L, kq):
        s.L, s.kq, s.k = L, kq, kq.k; s.s = float(getattr(kq, 's', 1.)); e = bpy.data.objects.new('vat', None); S.collection.objects.link(e); e.matrix_world = Matrix.Translation(kq.t) @ Matrix(kq.R.as_matrix().tolist()).to_4x4() @ Matrix.Scale(s.s, 4); s.o = e; K.GOC = e; s.M = np.array(kq.R.as_matrix()); s.t = np.array(kq.t); L.vats.append(s)
    def dung(s): K.GOC = s.o; return s
    def anh_the_gioi(s, P): return np.asarray(P) * s.s @ s.M.T + s.t
    def _tia(s, g, uv):
        q = s.nhin[g]; uv = np.array(uv, float); h = math.tan(math.radians(q.fov) / 2); d = np.array([(uv[0] - 512) / 512 * h, 1, -(uv[1] - 512) / 512 * h]); M = q.R.as_matrix(); d = d @ M; return M.T @ (np.array([0, -q.d, 0]) - q.t) / q.s, d / np.linalg.norm(d)
    def p3(s, noi=True, **uv):
        """điểm 3D trên vật từ chỗ của nó ở hai góc nhìn: v.p3(basic=(u, v), alt=(u, v)); in ra độ hở nếu hai tia không gặp nhau (px)"""
        T = [(g, *s._tia(g, p)) for g, p in uv.items()]; A = sum(np.eye(3) - np.outer(d, d) for _, _, d in T); b = sum((np.eye(3) - np.outer(d, d)) @ o for _, o, d in T); P = np.linalg.solve(A, b); e = max(float(np.linalg.norm((np.eye(3) - np.outer(d, d)) @ (P - o))) for _, o, d in T) * 488
        if noi and e > 4: print(f'  HỞ {e:.0f} px tại {uv}', flush=True)
        return P
    def rz(s, noi=True, tam_=(0, 0), sau=False, **uv):
        """(bán kính, cao) của một cạnh tròn quanh trục z: cho một điểm bất kỳ trên cạnh đó ở mỗi góc nhìn (sau=True: điểm nằm ở nửa vòng phía sau)"""
        (g1, p1), (g2, p2) = uv.items(); (o1, d1), (o2, d2) = s._tia(g1, p1), s._tia(g2, p2); c = np.array([*tam_, 0]); o1, o2 = o1 - c, o2 - c; tot = None
        for h1 in (-1, 1):
            for h2 in (-1, 1):
                def f(x): P, Q = o1 + d1 * x[0], o2 + d2 * x[1]; return [P[2] - Q[2], np.hypot(P[0], P[1]) - np.hypot(Q[0], Q[1])]
                m1, m2 = -(o1 @ d1), -(o2 @ d2); q = least_squares(f, [m1 + h1 * .8, m2 + h2 * .8]); P = o1 + d1 * q.x[0]; Q = o2 + d2 * q.x[1]; dung_ = (P[:2] @ d1[:2] > 0) == sau and (Q[:2] @ d2[:2] > 0) == sau
                if q.cost < 1e-6 and dung_: tot = ((float(np.hypot(P[0], P[1])), float(P[2])), dung_)
        if noi: print('  rz', uv, None if tot is None else (round(tot[0][0], 3), round(tot[0][1], 3)), flush=True)
        return tot and tot[0]
    def p3s(s, *ds, **k): return np.array([s.p3(**{g: p for g, p in zip(s.nhin, d)}, **k) for d in ds])
    def anh_g(s, g, P): q = s.nhin[g]; return chieu(q.R.apply(np.atleast_2d(P) * q.s) + q.t, q.d, math.radians(q.fov))
    def tia(s, uv):
        uv = np.atleast_2d(np.array(uv, float)); k = 1 / math.tan(math.radians(s.L.fov) / 2); d = np.c_[(uv[:, 0] - 512) / 512 / k, np.ones(len(uv)), -(uv[:, 1] - 512) / 512 / k]; return s.M.T @ (np.array([0, -s.L.d, 0]) - s.t) / s.s, d @ s.M
    def tren(s, uv, **mp):
        """điểm trên mặt phẳng x=.. / y=.. / z=.. ứng với điểm ảnh"""
        (tr, gt), = mp.items(); i = 'xyz'.index(tr); o, d = s.tia(uv); P = o + d * ((gt - o[i]) / d[:, i])[:, None]; return P[0] if np.ndim(uv[0]) == 0 else P
    def cham(s, uv, *vat):
        """điểm trên bề mặt các khối ứng với điểm ảnh (và pháp tuyến), theo toạ độ của vật"""
        cay = bvh(list(vat)); o, d = s.tia(uv); ra = []
        for a in d:
            w = s.o.matrix_world; h = cay.ray_cast(w @ V(o), (w.to_3x3() @ V(a)).normalized()); ra.append(None if h[0] is None else (np.array(w.inverted() @ h[0]), np.array((w.to_3x3().inverted() @ h[1]).normalized())))
        return ra[0] if np.ndim(uv[0]) == 0 else ra
    def dat_uv(s, P, uv):
        """dời điểm P của vật tới đúng điểm ảnh uv, giữ nguyên độ sâu so với máy ảnh"""
        P = np.atleast_2d(np.array(P, float)); uv = np.atleast_2d(np.array(uv, float)); W = P * s.s @ s.M.T + s.t; k = 1 / math.tan(math.radians(s.L.fov) / 2); y = W[:, 1] + s.L.d; W2 = np.c_[(uv[:, 0] - 512) / 512 / k * y, W[:, 1], -(uv[:, 1] - 512) / 512 / k * y]; r = (W2 - s.t) @ s.M / s.s; return r[0] if len(r) == 1 else r
    def bien_dang(s, uv, tam_=(0, 0)):
        """điểm trên đường viền của khối tiện quanh trục z -> [(bán kính, cao)]"""
        o, d = s.tia(uv); o = o - np.array([*tam_, 0]); ra = []
        for e in d:
            e = e / np.linalg.norm(e); n = np.cross(e, [0, 0, 1.]); ln = np.linalg.norm(n); r = abs(o @ n) / ln; A = np.array([[e @ e, -e[2]], [e[2], -1.]]); t_, z = np.linalg.solve(A, [-(o @ e), -o[2]]); ra.append((float(r), float(z)))
        return ra
    def anh(s, P): return chieu(np.atleast_2d(P) * s.s @ s.M.T + s.t, s.L.d, math.radians(s.L.fov))
    def vien(s, mat_na, **mp):
        """đường viền của vùng ảnh, đưa về mặt phẳng của vật; trả danh sách vòng 2D (hai trục còn lại)"""
        (tr, _), = mp.items(); i = 'xyz'.index(tr); return [np.delete(s.tren(q, **mp), i, 1) for q in vien_anh(mat_na)]

GOC_NHIN = ('-basic', '-alt', '-angle-1', '-angle-2', '-angle-3', '-1', '-2', '-3')
TEN_LA = {('piano', 'basic'): 'quadcopter-basic'}   # mẫu bị đặt nhầm tên
def tach_ten(q):
    """tên mẫu -> (tên vật, góc nhìn)"""
    for (v, g), n in TEN_LA.items():
        if q == n: return v, g
    for h in GOC_NHIN:
        if q.endswith(h): return q[:-len(h)], h[1:]
    return q, ''
def ten_mau(v, g): return TEN_LA.get((v, g), v + ('-' + g if g else ''))
def may_bo(cat): h = cat * math.tan(math.radians(5.6)); return 1.05 / h, math.degrees(2 * math.atan(h))   # ống kính bộ mới: góc nhìn 11,2 độ trên khung gốc
def vien_anh(m, min_=60, muot=1.2, thua=.35):
    """mặt nạ 2048 -> các vòng điểm (toạ độ 1024), vòng ngoài trước"""
    from skimage.measure import find_contours, approximate_polygon
    f = gaussian_filter(np.pad(m.astype(np.float32), 2), muot); ra = []
    for c in find_contours(f, .5):
        if len(c) < 12 or np.hypot(*(c[0] - c[-1])) > 2: continue
        q = approximate_polygon(c, thua); x, y = q[:, 1], q[:, 0]; dt = abs(np.dot(x[:-1], y[1:]) - np.dot(y[:-1], x[1:])) / 2
        if dt >= min_ and len(q) > 4: ra.append((dt, np.c_[(x[:-1] - 2 + .5) / 2, (y[:-1] - 2 + .5) / 2]))
    return [q for _, q in sorted(ra, key=lambda t: -t[0])]
def vung(v):
    """đa giác / Elip / mặt nạ -> mặt nạ bool 2048"""
    if isinstance(v, np.ndarray) and v.ndim == 2 and v.shape[0] == 2048: return v.astype(bool)
    if isinstance(v, Elip): v = v.diem(np.linspace(0, 2 * math.pi, 180, endpoint=False))
    im = Image.new('L', (2048, 2048), 0); ImageDraw.Draw(im).polygon([(float(a) * 2, float(b) * 2) for a, b in v], fill=255); return np.asarray(im) > 0
def phan(px, bang, mu=.02, s0=.42, s1=1.75):
    """khoảng cách từng điểm ảnh (sRGB) tới từng màu phẳng, bỏ qua đậm nhạt do bóng"""
    p = np.sqrt(tuyen(px)); ra = []
    for h in bang:
        mm = mu
        if isinstance(h, tuple): h, mm = h
        c = np.sqrt(tuyen(hexrgb(h))); b = None
        for s in np.geomspace(s0, s1, 9): d = ((p - c * math.sqrt(s)) ** 2).sum(-1) + mm * math.log(s) ** 2; b = d if b is None else np.minimum(b, d)
        ra.append(b)
    return np.stack(ra, -1)

def to_tam_giac(im, uv, q, gt=1):
    """tô đặc các tam giác (chỉ số q) vào ảnh im; uv theo toạ độ ảnh"""
    import cv2; p = np.rint((uv[q] - .5) * 16).astype(np.int32); n = (p[:, 1, 0] - p[:, 0, 0]) * (p[:, 2, 1] - p[:, 0, 1]) - (p[:, 1, 1] - p[:, 0, 1]) * (p[:, 2, 0] - p[:, 0, 0])
    for t3 in p[n != 0]: cv2.fillConvexPoly(im, t3, gt, cv2.LINE_8, 4)
def _bvh(ds):
    """cây dò tia dùng đúng các tam giác mà bộ dựng dùng"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); vs, fs = [], []
    for o in ds:
        e = o.evaluated_get(dg); me = e.to_mesh(); me.calc_loop_triangles(); n = len(vs); a = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', a); M = np.array(o.matrix_world); a = a.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; q = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('vertices', q); vs += a.tolist(); fs += (q.reshape(-1, 3) + n).tolist(); e.to_mesh_clear()
    return BVHTree.FromPolygons(vs, fs)
bvh = K.bvh = _bvh
def _vien_mau(a, nguong=.5):
    if not hasattr(a, '_vm'): a._vm = vien_anh(a.m[..., 3] > nguong, 200, 1., .15)
    return a._vm
def _doan_vien(c0, p, q, n=40, qua=None):
    b = None
    for c in c0:
        d = np.linalg.norm(c - np.array(p), axis=1).min() + np.linalg.norm(c - np.array(q), axis=1).min()
        if b is None or d < b[0]: b = (d, c)
    c = b[1]; L_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.vstack([c, c[:1]]), axis=0), axis=1))]; T = L_[-1]; m = int(T * 2); u = np.arange(m) / m * T; cc = np.vstack([c, c[:1]]); C2 = np.c_[np.interp(u, L_, cc[:, 0]), np.interp(u, L_, cc[:, 1])]; i, j = (int(np.linalg.norm(C2 - np.array(x), axis=1).argmin()) for x in (p, q)); A = C2[np.arange(i, i + (j - i) % m + 1) % m]; B = C2[np.arange(i, i - (i - j) % m - 1, -1) % m]
    r = (A if len(A) <= len(B) else B) if qua is None else (A if np.linalg.norm(A - np.array(qua), axis=1).min() < np.linalg.norm(B - np.array(qua), axis=1).min() else B); return r[np.linspace(0, len(r) - 1, n).round().astype(int)]
Anh.vien = lambda s, p, q, n=40, qua=None: Cung(_doan_vien(_vien_mau(s), p, q, n, qua))   # đoạn viền ngoài của mẫu từ gần p tới gần q
MAU_BONG = int(os.environ.get('MAU_BONG', '1')); SAC_TU = int(os.environ.get('SAC_TU', '1')); SAC_GO = (1.37, .86, .77)
class Lo:
    def __init__(s, ten):
        s.ten, s.a = ten, Anh(ten); s.kieu, s.goc, s.vat_ = 'goc', '', ten
        EP[0] = 'goc'
        if ten.count('.') == 2: s.bo_, s.kieu, q = ten.split('.'); s.vat_, s.goc = tach_ten(q); EP[0] = 'phim'; s.dam = 1.; BO_DEN[:] = [s.bo_, s.kieu]; s.so_o = 4
        s.d, s.fov, s.vats, s.decal, s.bong, s.kinh, s.khong_can, s.den_giu = 5.2, 25., [], [], None, False, [], {}; the_gioi(0); s.alpha = s.a.m[..., 3]; s.trong_suot = False; s.nguong = .5; s.san = None; s.den_mau = float(os.environ.get('DEN_MAU', '.01')); s.ben = float(os.environ.get('BEN', '.09'));   # ben: sai lệch (sRGB) từ đâu thì coi là nhiễu, không cố khớp
        s.so_o = 4 if s.kieu != 'goc' else 0; s.loang = {}; s.tron = .0006
    canh = lambda s, *a, **k: s.a.canh(*a, **k); elip = lambda s, *a, **k: s.a.elip(*a, **k)
    def khop(s, *a, **k):
        k.setdefault('ten', s.ten)
        if s.vats and 'may' not in k: k['may'] = (s.d, s.fov)
        q = giai(*a, **k)
        if 'may' not in k: s.d, s.fov = q.d, q.fov; CAM.location = (0, -q.d, 0); CAM.data.angle = math.radians(q.fov)
        return q
    def may(s, d=None, fov=None):
        """đặt máy ảnh chung của cả bộ mẫu (đo trên nhiều mẫu: ống kính rất dài)"""
        if d is None: d, fov = (12., 10.) if s.kieu == 'goc' else may_bo(s.a.cat)
        s.d, s.fov = d, fov; CAM.location = (0, -d, 0); CAM.data.angle = math.radians(fov); s._may = True; return s
    def khop_may(s, diem, kt=None, **k):
        """khớp tư thế khi máy ảnh đã cố định (chỉ cần 3 mốc trở lên, hoặc một elip)"""
        if not getattr(s, '_may', 0) and not s.vats: s.may()
        return s.khop(diem, kt, may=(s.d, s.fov), **k)
    def _chay(s):
        """mẫu có để cháy trần không: nhiều điểm đúng 255 hơn hẳn các mức ngay dưới"""
        a = np.asarray(s.a.im.resize((512, 512), 0)); m = a[..., 3] > 250; h = np.bincount(a[..., :3][m].max(-1).ravel(), minlength=256) / max(m.sum(), 1); return h[255] > .015 and h[255] > 2.5 * h[249:254].mean()
    def hinh_le(s, o=64, mau_den=.3, ep=None, bang=None, hop=None):
        """hình lẻ (một góc nhìn, không dùng dàn đèn chung của bộ): bầu sáng tự do nhiều ô, đèn có màu; bang: tên đường ép sáng đo riêng của bộ (den/cong_<tên>.npy); hop: tên bộ hộp đèn cạnh rõ (den/<tên>.hop.json). Gọi ở dòng đầu của dung(L)"""
        global GOI, TRAN; GOI, TRAN = .72, .998; s.le_ = True; s.bong_rieng = 1; s.ben = float(os.environ.get('BEN', '.2')); s.so_o = o; s.den_mau = mau_den; ep_ = os.environ.get('EP_THU') or ep; ep = ep_ or 'goc'; print('đường sáng', 'phim' if bang else ep, flush=True); s.tu_ep = not bang and not ep_; dat_ep('phim' if bang else ep); BANG[0] = np.load(f'{D}goc/den/cong_{bang}.npy') if bang else None; DEN_HOP.clear(); DEN_HOP.update(json.load(open(f'{D}goc/den/{hop}.hop.json')) if hop else {}); return s
    def hop(s, v, vat, ds):
        """đo hộp đèn từ vệt phản chiếu trên chính vật đang dựng: ds {tên: [bốn góc của vệt, theo vòng, khung 1024]}; vat: các khối bóng. Gọi sau khi dựng khối (trước hay sau nắn viền đều được)"""
        import hop_cau
        for ten, goc in ds.items():
            H_ = []
            for uv, q in zip(goc, v.cham(goc, *vat)):
                if q is None: print('  hộp', ten, 'trượt ngoài vật tại', uv, flush=True); continue
                P = np.asarray(v.anh_the_gioi(q[0])); n = np.asarray(v.M) @ q[1]; e = P - np.array([0, -s.d, 0]); e /= np.linalg.norm(e); r_ = e - 2 * (e @ n) * n; H_.append(np.array([r_[0], r_[2], -r_[1]]))
            if len(H_) == 4: DEN_HOP[ten] = hop_cau.hop_huong(np.array(H_)); print('  hộp', ten, DEN_HOP[ten], flush=True)
        return s
    def den_sat(s, ten, vi, canh=(.3, .3), w=.05, bong=False):
        """thêm một đèn nhỏ đặt sát vật (vd. quầng sáng của tia sét hắt lên mây): vi = (phải, lên, về phía máy) theo đơn vị vật, luôn chiếu về giữa khung; canh: cỡ đèn. Độ sáng và màu do bộ giải tìm; bong=False: chỉ chiếu khuếch tán, không soi hình đèn lên mặt bóng"""
        d = float(np.linalg.norm(vi)); DEN_HOP[ten] = dict(h=[float(a) / d for a in vi], canh_=list(canh), xoay=0, w=w, xa=d); bong or KHONG_BONG.add('h_' + ten); return s
    def nam(s, quay=0, ngua=0, nghieng=0, vi=(0, 0, 0), **kt):
        """vật với tư thế cho sẵn, không cần giải (vd. nam() = nhìn thẳng mặt trước)"""
        if not getattr(s, '_may', 0) and not s.vats: s.may()
        return Vat(s, NS(R=goc_xoay(quay, ngua, nghieng), t=np.array(vi, float), k=NS(**kt), d=s.d, fov=s.fov))
    def vat(s, kq): return Vat(s, kq)
    def tham(s, mac_dinh):
        """số đo tự tinh chỉnh: mac_dinh {tên: (giá trị đầu, bước thử)}; lấy số đã khớp trong tham/<bộ>.<vật>.json nếu có (toi_uu.py ghi)"""
        f = f'{D}goc/tham/{getattr(s, "bo_", "")}.{s.vat_}.json'; q = json.loads(os.environ['THAM']) if 'THAM' in os.environ else json.load(open(f)) if os.path.exists(f) else {}
        return NS(**{k: float(q.get(k, v[0] if isinstance(v, (tuple, list)) else v)) for k, v in mac_dinh.items()})
    def doi(s, moc, kt, gan, giu=(), do_kt=.35, ten='than'):
        """giải tư thế của một vật cùng lúc ở mọi góc nhìn rồi tạo vật theo góc của hình đang dựng. moc(goc, A) -> danh sách mốc (hàm của góc nhìn và ảnh mẫu A); gan {goc: (quay, ngửa, nghiêng)}.
        Kết quả nhớ trong tu/ (đổi mốc thì tự giải lại)"""
        import hashlib, inspect; key = hashlib.md5((open(inspect.getsourcefile(moc)).read().split('\ndef dung(')[0] + inspect.getsource(moc) + repr((kt, gan, giu, do_kt, 5))).encode()).hexdigest(); f = f'{D}goc/tu/{s.bo_}.{s.vat_}.{ten}.json'; os.makedirs(D + 'goc/tu', exist_ok=True); q = json.load(open(f)) if os.path.exists(f) else {}
        if q.get('key') != key:
            M_, my = {}, {}
            for g in gan: n_ = next(x for x in (f'{s.bo_}.{k__}.' + ten_mau(s.vat_, g) for k__ in ('real', s.kieu)) if os.path.exists(f'{D}goc/mau/{x}.png')); A_ = s.a if n_ == s.ten else Anh(n_); M_[g] = moc(g, A_); my[g] = may_bo(A_.cat)
            r = giai_doi(M_, kt, gan, my, giu, do_kt, f'{s.vat_}.{ten}'); q = dict(key=key, k={a: float(getattr(next(iter(r.values())).k, a)) for a in kt}, g={g: dict(R=x.R.as_quat().tolist(), t=x.t.tolist(), s=x.s, d=x.d, fov=x.fov) for g, x in r.items()}); json.dump(q, open(f, 'w'))
        k_ = NS(**q['k']); s.goc_nhin = {g: NS(R=Xoay.from_quat(x['R']), t=np.array(x['t']), s=x['s'], k=k_, d=x['d'], fov=x['fov']) for g, x in q['g'].items()}; s.may(); v = Vat(s, s.goc_nhin[s.goc]); v.nhin = s.goc_nhin; return v
    def mau_tai(s, u, v, r=4): b = s.a.t[int((v - r) * 2):int((v + r) * 2) + 1, int((u - r) * 2):int((u + r) * 2) + 1].reshape(-1, 3); return rgbhex(np.median(b, 0))
    def vien_mau(s):
        if not hasattr(s, '_vm'): s._vm = vien_anh(s.a.m[..., 3] > s.nguong, 200, 1., .15)
        return s._vm
    def doan_vien(s, p, q, n=40, qua=None):
        """đoạn viền ngoài của mẫu từ gần p tới gần q (đi đường ngắn, hoặc đường qua điểm 'qua'), chia n điểm đều"""
        return _doan_vien(s.vien_mau(), p, q, n, qua)
    def om(s, da, r=6, buoc=6, mem=1.5, kin=True, cong_=True):
        """đa giác vẽ tay -> đường bao khít mép màu gần nhất"""
        q = cong(da, 12, kin) if cong_ else np.array(da, float); c = np.vstack([q, q[:1]]) if kin else q; L_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; n = max(12, int(L_[-1] / buoc)); u = np.linspace(0, L_[-1], n, endpoint=not kin); P = np.c_[np.interp(u, L_, c[:, 0]), np.interp(u, L_, c[:, 1])]
        T = np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; N = np.c_[-T[:, 1], T[:, 0]]; d = np.array([(s.a.mep(p_, n_, r) - p_) @ n_ for p_, n_ in zip(P, N)]); md = 'wrap' if kin else 'nearest'; from scipy.ndimage import median_filter, gaussian_filter1d; d = gaussian_filter1d(median_filter(d, 5, mode=md), mem, mode=md); return P + N * d[:, None]
    def tach(s, v, giu, bo=(), muot=1.2, **k):
        """phần của vùng v có màu gần các màu 'giu' hơn các màu 'bo'"""
        m = vung(v); y, x = np.where(m); y0, y1, x0, x1 = max(y.min() - 6, 0), min(y.max() + 7, 2048), max(x.min() - 6, 0), min(x.max() + 7, 2048); E = phan(s.a.t[y0:y1, x0:x1], [*giu, *bo], **k); d = E[..., len(giu):].min(-1) - E[..., :len(giu)].min(-1) if bo else np.ones(E.shape[:2]); d = gaussian_filter(np.clip(d * 40, -1, 1), muot); ra = np.zeros((2048, 2048), bool); ra[y0:y1, x0:x1] = d > 0; return ra & m
    def mau_quanh(s, m, k=5, day=6):
        """các màu nền ngay ngoài vùng m"""
        v = binary_dilation(m, iterations=day) & ~m & (s.a.m[..., 3] > .95); p = s.a.t[v]
        if len(p) < 30: return []
        rs = np.random.RandomState(1); c = p[rs.choice(len(p), k)]; p = p[rs.choice(len(p), min(len(p), 4000))]
        for _ in range(12): d = ((p[:, None] - c) ** 2).sum(-1).argmin(1); c = np.array([np.median(p[d == i], 0) if (d == i).any() else c[i] for i in range(k)])
        return [rgbhex(a) for a in c]
    def nan_vien(s, ds, diem=(), xa=18, luoi_=10, lan=4, cung=.6, giu=.004, noi=True, tron=False):
        """nắn nhẹ các khối theo mặt phẳng ảnh để đường viền trùng viền mẫu (giữ nguyên độ sâu); diem: [(điểm ảnh của mình, điểm ảnh mẫu)] cho mốc bên trong"""
        if os.environ.get('KHONG_NAN'): return
        ds = ds if isinstance(ds, (list, tuple)) else [ds]; bpy.context.view_layer.update(); k = 1 / math.tan(math.radians(s.fov) / 2); VS = []; am = gaussian_filter(s.a.m[..., 3][::2, ::2] > s.nguong, .1) if False else (s.a.m[..., 3][::2, ::2] > s.nguong)
        from skimage.measure import find_contours
        def dg(m): r = []; f = gaussian_filter(np.pad(m.astype(np.float32), 3), 1.); return [np.c_[c[:, 1] - 2.5, c[:, 0] - 2.5] for c in find_contours(f, .5) if len(c) > 60]
        def phap(c): t = np.roll(c, -4, 0) - np.roll(c, 4, 0); t /= np.linalg.norm(t, axis=1, keepdims=True) + 1e-9; return np.c_[-t[:, 1], t[:, 0]]
        Cm = dg(am); Qm, Nm = np.vstack(Cm), np.vstack([phap(c) for c in Cm]); from scipy.spatial import cKDTree; cay = cKDTree(Qm)
        for o in ds:
            me = o.data; a = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', a); M = np.array(o.matrix_world); a = a.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; me.calc_loop_triangles(); q = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('vertices', q); VS.append([o, a, q.reshape(-1, 3), np.linalg.inv(M)])
        g = np.linspace(-60, 1084, luoi_); n = luoi_
        def co_so(uv):
            x, y = [np.clip((uv[:, i] + 60) / 1144 * (n - 1), 0, n - 1 - 1e-6) for i in (0, 1)]; i, j = x.astype(int), y.astype(int); fx, fy = x - i, y - j
            if tron:   # lưới B-spline bậc ba: đường viền nắn ra trơn, không gợn theo ô lưới
                w = lambda t: ((1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t ** 2 + 4) / 6, (-3 * t ** 3 + 3 * t ** 2 + 3 * t + 1) / 6, t ** 3 / 6); wx, wy = w(fx), w(fy); B = np.zeros((len(uv), n * n)); r = np.arange(len(uv))
                for a in range(4):
                    for b in range(4): np.add.at(B, (r, np.clip(j + b - 1, 0, n - 1) * n + np.clip(i + a - 1, 0, n - 1)), wy[b] * wx[a])
                return B
            fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy); B = np.zeros((len(uv), n * n)); r = np.arange(len(uv)); B[r, j * n + i] = (1 - fx) * (1 - fy); B[r, j * n + i + 1] = fx * (1 - fy); B[r, (j + 1) * n + i] = (1 - fx) * fy; B[r, (j + 1) * n + i + 1] = fx * fy; return B
        Lp = []
        for j in range(n):
            for i in range(n):
                for a, b in ((1, 0), (0, 1)):
                    if 0 <= i - a and i + a < n and 0 <= j - b and j + b < n: r = np.zeros(n * n); r[j * n + i] = -2; r[(j - b) * n + i - a] = 1; r[(j + b) * n + i + a] = 1; Lp.append(r)
        Lp = np.array(Lp); tr = []; D0 = [(np.array(a, float), np.array(b, float)) for a, b in diem]
        for v in range(lan + 1):
            im = np.zeros((1024, 1024), np.uint8)
            for o, a, q, _ in VS: y = a[:, 1] + s.d; uv = np.c_[512 + 512 * k * a[:, 0] / y, 512 - 512 * k * a[:, 2] / y]; to_tam_giac(im, uv, q)
            Cc = dg(im > 0); P = np.vstack([c[::3] for c in Cc]); N = np.vstack([phap(c)[::3] for c in Cc]); e = np.zeros(len(P)); w = np.zeros(len(P))
            for i, (dd, ii) in enumerate(zip(*cay.query(P, k=24, distance_upper_bound=xa))):
                ok = np.isfinite(dd); jj = ii[ok]; jj = jj[(Nm[jj] @ N[i]) > .86]
                if len(jj): h = Qm[jj] - P[i]; x = h @ N[i]; z = np.abs(h @ np.array([-N[i][1], N[i][0]])) + .15 * np.abs(x); b = z.argmin(); e[i] = x[b]; w[i] = 1
            tr.append((float(np.abs(e[w > 0]).mean()) if (w > 0).any() else 0, float(w.mean())))
            if v == lan: break
            B = co_so(P); A = np.c_[B * N[:, :1], B * N[:, 1:]]; W = w.copy(); D_ = np.zeros(2 * n * n); Z = np.zeros_like(Lp)
            for _ in range(6):
                Aw = A * W[:, None]; M_ = Aw.T @ A / len(P) + cung * .02 * np.block([[Lp.T @ Lp, np.zeros((n * n, n * n))], [np.zeros((n * n, n * n)), Lp.T @ Lp]]) / n + giu * .02 * np.eye(2 * n * n); b = Aw.T @ e / len(P)
                for a_, b_ in D0: Bd = co_so(a_[None])[0]; 
                if D0:
                    Bd = co_so(np.array([a for a, _ in D0])); dd = np.array([b - a for a, b in D0]); M_ += .05 * np.block([[Bd.T @ Bd, np.zeros((n * n, n * n))], [np.zeros((n * n, n * n)), Bd.T @ Bd]]); b = b + .05 * np.r_[Bd.T @ dd[:, 0], Bd.T @ dd[:, 1]]
                D_ = np.linalg.solve(M_, b); r = A @ D_ - e; W = w / (1 + (r / 3.) ** 2)
            for it in VS:
                a = it[1]; y = a[:, 1] + s.d; uv = np.c_[512 + 512 * k * a[:, 0] / y, 512 - 512 * k * a[:, 2] / y]; B = co_so(uv); uv = uv + np.c_[B @ D_[:n * n], B @ D_[n * n:]]; it[1] = np.c_[(uv[:, 0] - 512) / 512 / k * y, a[:, 1], -(uv[:, 1] - 512) / 512 / k * y]
            if D0: Bd = co_so(np.array([a for a, _ in D0])); D0 = [(a + np.array([x @ D_[:n * n], x @ D_[n * n:]]), b) for (a, b), x in zip(D0, Bd)]
        for o, a, q, Mi in VS: b = a @ Mi[:3, :3].T + Mi[:3, 3]; o.data.vertices.foreach_set('co', b.ravel()); o.data.update()
        if noi: print('NẮN VIỀN: lệch TB', ' -> '.join(f'{a:.1f}' for a, _ in tr), f'px; khớp được {tr[-1][1] * 100:.0f}% viền', flush=True)
    def in_len(s, tren, v, bang, nen=(), ho=.004, nham=.34, buoc=9, muot=.8, ten='in', mu=.02, day=0, bao=0, chi_mat=None, giu_mau=False, them=None, chuyen=None, **vl):
        """dán hình in phẳng: cắt theo vùng v của mẫu, quy về bảng màu phẳng 'bang' (màu 'nen' thành trong suốt), chiếu từ máy ảnh lên các khối 'tren'."""
        m = vung(v); y, x = np.where(m); y0, y1, x0, x1 = max(y.min() - 8, 0), min(y.max() + 9, 2048), max(x.min() - 8, 0), min(x.max() + 9, 2048); mm = m[y0:y1, x0:x1]; px = s.a.t[y0:y1, x0:x1]
        if isinstance(nen, str): nen = s.mau_quanh(m); bg_ = [oklab(hexrgb(b if isinstance(b, str) else b[0])[None])[0] for b in bang]; nen = [h for h in nen if min(np.linalg.norm((oklab(hexrgb(h)[None])[0] - b) * [.6, 1, 1]) for b in bg_) > .06]   # bỏ màu nền trùng màu hình
        E = phan(px, [*bang, *nen], mu)
        if them:   # màu phụ: vùng loá, vùng tối của một màu chính
            for h, c in them.items(): e = phan(px, [h], mu)[..., 0]; E[..., c] = np.minimum(E[..., c], e)
        W = np.exp(-(E - E.min(-1, keepdims=True)) * 60); W /= W.sum(-1, keepdims=True); W = np.stack([gaussian_filter(W[..., i], muot) for i in range(W.shape[-1])], -1) ** 5; W /= W.sum(-1, keepdims=True) + 1e-9
        n = len(bang); al = W[..., :n].sum(-1) * np.clip(s.a.m[y0:y1, x0:x1, 3] * 2 - .6, 0, 1); C_ = W[..., :n] / np.maximum(W[..., :n].sum(-1, keepdims=True), 1e-6); mk = gaussian_filter(mm.astype(np.float32), .7); al = al * np.clip((mk - .5) * 3 + .5, 0, 1) if not bao else np.clip((mk - .5) * 3 + .5, 0, 1)
        # loang màu ra chỗ trong suốt để mép không bẩn
        if bao: al = al * np.clip(s.a.m[y0:y1, x0:x1, 3] * 2 - .6, 0, 1)
        idx = distance_transform_edt(al < .5, return_distances=False, return_indices=True); C_ = np.where((al < .5)[..., None], C_[idx[0], idx[1]], C_)
        bang_ = [hexrgb(b if isinstance(b, str) else b[0]) for b in bang]
        if not giu_mau:
            T_ = [];
            for c in range(n):
                q = (C_[..., c] > .985) & (al > .9); q2 = binary_erosion(q, iterations=3); q = q2 if q2.sum() > 40 else q
                T_.append(np.median(ve_tuyen(px[q]), 0) if q.sum() > 12 else tuyen(bang_[c]))
            k_ = min(.86 / max(max(a.max() for a in T_), .3), 1.25); bang_ = [_gam(np.clip(a * k_, .002, .95)) for a in T_]
        H, Wd = al.shape; im = bpy.data.images.new(ten, Wd, H, alpha=True); dk = NS(im=im, W=(C_ * 255).astype(np.uint8), al=al, bang=bang_, o=(y0, x0), ten=ten, truong={}); s.decal.append(dk)
        for c, ds in (chuyen or {}).items():   # màu chuyển: nội suy mềm giữa các điểm màu đặt tay
            P = np.array([d[:2] for d in ds], float); K_ = np.array([tuyen(hexrgb(d[2] if len(d) > 2 else s.mau_tai(*d))) for d in ds]); yy, xx = np.mgrid[0:H:4, 0:Wd:4]; q = np.stack([(xx + x0) / 2, (yy + y0) / 2], -1); d2 = ((q[..., None, :] - P) ** 2).sum(-1); sg = np.median(np.sort(((P[:, None] - P) ** 2).sum(-1), 1)[:, min(1, len(P) - 1)]) * .45 + 1; w_ = np.exp(-(d2 - d2.min(-1, keepdims=True)) / (2 * sg)); w_ /= w_.sum(-1, keepdims=True); F = w_ @ K_; F = np.stack([np.asarray(Image.fromarray(F[..., i].astype(np.float32)).resize((Wd, H), Image.BICUBIC)) for i in range(3)], -1); dk.truong[c] = np.clip(F / np.maximum(K_.mean(0), 1e-3), 0, 6); dk.bang[c] = _gam(np.clip(K_.mean(0), .002, .95))
        s._to(dk)
        mt = chat('#ffffff', nham, 0, ten=f'{ten}_{len(s.decal)}', **{'Specular_IOR_Level': .3, **vl}); t = mt.node_tree; b = t.nodes['Principled BSDF']; ti = t.nodes.new('ShaderNodeTexImage'); ti.image = im; ti.extension = 'EXTEND'; ti.interpolation = 'Cubic'; t.links.new(ti.outputs[0], b.inputs['Base Color']); t.links.new(ti.outputs[1], b.inputs['Alpha']); dk.vl = mt
        o = s.mieng(tren, (x0 / 2, y0 / 2, x1 / 2, y1 / 2), ho, buoc, mt, chi_mat, al=al); dk.obj = o; return o
    def _to(s, dk):
        w_ = dk.W.astype(np.float32) / 255; c = w_ @ np.array(dk.bang, np.float32)
        for i, F in getattr(dk, 'truong', {}).items(): c = c + w_[..., i:i + 1] * (_gam(np.clip(tuyen(dk.bang[i]) * F, 0, .95)) - np.array(dk.bang[i], np.float32))
        a = np.concatenate([np.clip(c, 0, 1), dk.al[..., None]], -1).astype(np.float32)[::-1]; dk.im.pixels.foreach_set(a.ravel()); dk.im.update()
    def mieng(s, tren, hop_, ho, buoc, mt, chi_mat=None, al=None):
        """lưới mảnh phủ khung ảnh hop_ (toạ độ 1024), nằm sát mặt các khối 'tren', UV theo ảnh"""
        x0, y0, x1, y1 = hop_; tren = tren if isinstance(tren, (list, tuple)) else [tren]; cay = bvh(tren); nx, ny = max(4, int((x1 - x0) / buoc)), max(4, int((y1 - y0) / buoc)); k = 1 / math.tan(math.radians(s.fov) / 2); O_ = V((0, -s.d, 0)); T = np.full((ny + 1, nx + 1), np.nan); N = np.zeros((ny + 1, nx + 1, 3)); DD = np.zeros((ny + 1, nx + 1, 3))
        for j in range(ny + 1):
            for i in range(nx + 1):
                u, v = x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny; d = V(((u - 512) / 512 / k, 1, -(v - 512) / 512 / k)); DD[j, i] = d; h = cay.ray_cast(O_, d.normalized())
                if h[0] is not None and (chi_mat is None or h[1].dot(V(chi_mat)) > .3): T[j, i] = h[0].y + s.d; n = h[1] if h[1].dot(d) < 0 else -h[1]; N[j, i] = n
        if np.isnan(T).all(): raise SystemExit('hình in trượt khỏi vật')
        # chỗ hụt ra ngoài vật: kéo dài theo mặt gần nhất
        Q = 1 / T; hut = np.isnan(Q)
        if hut.any():
            y, x = np.where(~hut); idx = distance_transform_edt(hut, return_distances=False, return_indices=True); gan = [(j, i) for j, i in zip(*np.where(hut))]; Q2 = Q.copy()
            for j, i in gan:
                a, b = idx[0][j, i], idx[1][j, i]; w = np.exp(-((y - a) ** 2 + (x - b) ** 2) / 18.); A = np.c_[np.ones(len(y)), y - a, x - b] * w[:, None] ** .5; c = np.linalg.lstsq(A.T @ A + np.diag([1e-9, 1e-3, 1e-3]), A.T @ (Q[y, x] * w ** .5), rcond=None)[0]; Q2[j, i] = max(c[0] + c[1] * (j - a) + c[2] * (i - b), Q[a, b] * .8); N[j, i] = N[a, b]
            Q = Q2
        P = np.array([0, -s.d, 0]) + DD * (1 / Q)[..., None]; dn = DD / np.linalg.norm(DD, axis=-1, keepdims=True); c = np.maximum(-(dn * N).sum(-1, keepdims=True), .35); P = P - dn * ho / c   # nhấc về phía máy ảnh để vẫn trùng khít ảnh
        g = K.GOC.matrix_world.inverted(); vs = [g @ V(p) for p in P.reshape(-1, 3)]; uv = [(i / nx, 1 - j / ny) for j in range(ny + 1) for i in range(nx + 1)]
        f = [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)]
        if al is not None:
            h, w = al.shape; giu = []
            for q in range(len(f)):
                j, i = divmod(q, nx); a = al[int(j * h / ny):int((j + 1) * h / ny) + 1, int(i * w / nx):int((i + 1) * w / nx) + 1]
                if a.size and a.max() > .02: giu.append(f[q])
            f = giu
        return luoi(vs, f[:], mt, uv=uv)
    # ---------- tự cân đèn, màu ----------
    def _den(s):
        s.den = {}
        for ten, (h, co, xo, e, *xa) in KHO_DEN.items():
            xa = xa[0] if xa else 6.; l = bpy.data.lights.new(ten, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = co; l.energy = l['g'] = math.pi * xa * xa; o = bpy.data.objects.new(ten, l); S.collection.objects.link(o); w = V((h[0], -h[2], h[1])).normalized(); o.location = w * xa; o.rotation_euler = (w.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), math.radians(xo))).to_euler(); o.visible_glossy = ten not in KHONG_BONG; o.visible_camera = False; s.den[ten] = o
        s.w0 = {k: v[3] for k, v in KHO_DEN.items()}; f = f'{D}goc/den_tb.json'
        if os.path.exists(f) and N_O == 64: s.w0.update(json.load(open(f)))
        for k, e in s.den_giu.items(): s.w0[k] = e
    def _vl(s):
        """đánh số vật liệu đang dùng"""
        ds = []
        for o in S.objects:
            if o.type == 'MESH' and o not in SAN:
                for m in o.data.materials:
                    if m and m not in ds: ds.append(m)
        for i, m in enumerate(ds): m.pass_index = i + 1
        return ds
    def nhap(s, co=208, mau_=48, luong=4):
        """hai lượt dựng nháp tách từng đèn (lượt hai: chỉ ánh bóng) -> tự giải độ sáng đèn, màu gốc, độ bóng -> ảnh nháp đã cân"""
        dat_o(int(os.environ['SO_O']) if 'SO_O' in os.environ else s.so_o or N_O); s._den(); vl = s._vl(); [beck(m) for m in vl if s.kieu != 'goc' and doc_dan().get('beck')]; vy = S.view_layers[0]; ten = [*s.den]; b = S.world.node_tree.nodes['Background']; [S.world.node_tree.links.remove(x) for x in list(b.inputs[1].links)]; b.inputs[1].default_value = 0
        if os.environ.get('TU_LOP'):   # thử bộ giải trên các lớp đã dựng (không dựng lại): TU_LOP='lam,tron,ben;...'
            q = np.load(f'{D}goc/lop/{s.ten}.npz'); s.co_bong = {m.pass_index: bool(c) for m, c in zip(vl, q['cb'])}; s.lop_ = NS(G=q['G'].astype(np.float32), B=q['B'].astype(np.float32), E=q['E'].astype(np.float32) if 'E' in q else np.zeros(q['G'].shape, np.float32), M=q['M'].astype(np.float32) if 'M' in q else np.zeros(q['G'].shape, np.float32), phat=q['phat'], al=q['al'], mi=q['mi'], nm=None, ten=[str(x) for x in q['ten']], vl=vl); s.dam = 1.; global DAM; DAM = 1.; b0 = s.ben
            for x in os.environ['TU_LOP'].split(';'):
                l_, t_, b_ = [float(y) if y else None for y in (x.split(',') + ['', ''])[:3]]; s.ben = b_ or b0; e4 = (x.split(',') + [''] * 3)[3]; e4 and dat_ep(e4.split(':')[0], float(e4.split(':')[1]) if ':' in e4 else None); t9 = time.time(); r = s.giai_mau(lam=l_ or None, tron_=t_ if t_ is not None else None); d_ = s.so(r, f'{D}goc/thu/{s.ten}.png' if x == os.environ['TU_LOP'].split(';')[-1] else None, 208); print('THỬ', x, d_, 'bóng', {k: round(v, 2) for k, v in s.kq.b.items()}, 'sắc', {k: [round(a, 2) for a in v] for k, v in s.kq.bm.items()}, 'đèn', round(sum(max(v) for v in s.kq.w.values()), 2), round(time.time() - t9, 1), 'giây', flush=True)
            os._exit(0)
        for n in ten: g = vy.lightgroups.add(); g.name = n
        for n, o in s.den.items(): o.lightgroup = n
        vy.use_pass_material_index = vy.use_pass_normal = True; vy.pass_alpha_threshold = .4
        for o in SAN: o.hide_render = True
        I = S.render.image_settings; I.media_type = 'MULTI_LAYER_IMAGE'; I.file_format = 'OPEN_EXR_MULTILAYER'; I.color_depth = '16'; S.render.resolution_x = S.render.resolution_y = co; C.adaptive_threshold = .02; S.render.threads = luong; C.use_denoising = False; t = time.time()
        def dung_(m_):
            C.samples = m_; f = f'{D}goc/ra/{s.ten}.lop.exr'; S.render.filepath = f; bpy.ops.render.render(write_still=True); tep = OpenEXR.File(f, separate_channels=True); ch = {k: c for p_ in tep.parts for k, c in p_.channels.items()}; os.remove(f)
            def lay(k, kenh='RGB'): return np.stack([np.asarray(next(ch[x].pixels for x in ch if x.endswith(f'{k}.{c}')), np.float32) for c in kenh], -1)
            return ch, lay
        ch, lay = dung_(mau_); G = np.stack([lay('Combined_' + n) for n in ten]); tong = lay('Combined'); al = lay('Combined', 'A')[..., 0]; mi = np.rint(np.asarray(next(ch[x].pixels for x in ch if 'Material Index' in x), np.float32)).astype(int); nm = lay('Normal', 'XYZ'); phat = np.maximum(tong - G.sum(0), 0); phat[phat < .02] = 0
        # lượt chỉ có ánh bóng: tô đen màu gốc
        nho = []; s.co_bong = {}
        for m in vl:
            b = m.node_tree.nodes.get('Principled BSDF'); co_ = b and b.inputs['Metallic'].default_value < .5 and b.inputs['Transmission Weight'].default_value < .05; s.co_bong[m.pass_index] = bool(co_)
            if co_: i = b.inputs['Base Color']; l = i.links[0].from_socket if i.is_linked else None; nho.append((m, i, l, tuple(i.default_value), b.inputs['Subsurface Weight'].default_value)); [m.node_tree.links.remove(x) for x in list(i.links)]; i.default_value = (0, 0, 0, 1); b.inputs['Subsurface Weight'].default_value = 0
        _, lay = dung_(max(16, mau_ // 2)); B = np.stack([lay('Combined_' + n) for n in ten])
        for m, i, l, c, ss in nho: i.default_value = c; m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value = ss; l and m.node_tree.links.new(l, i)
        cb = np.isin(mi, [k for k, v in s.co_bong.items() if v]); kep_ = (lambda x, y: x) if os.environ.get('LOP_THANG', '1') == '1' else np.minimum; Mk = np.where((~cb & (mi > 0))[None, ..., None], kep_(B, G), 0); B = np.where(cb[None, ..., None], kep_(B, G), 0)   # Mk: kim loại, kính soi thẳng ra đèn (tia bóng), phần còn lại là soi vật bên cạnh
        G = G - B; E = np.zeros(G.shape, np.float32)   # E: ánh bóng soi vật bên cạnh, không nhân với màu gốc của mặt này
        for i_, m in enumerate(vl):   # màu rất đậm: kênh yếu gần như chỉ còn nhiễu của ánh bóng, làm màu gốc giải về 0 -> lấy theo kênh mạnh nhất nhân tỉ lệ màu gốc
            b = m.node_tree.nodes.get('Principled BSDF')
            if not s.co_bong.get(m.pass_index) or not b or b.inputs['Base Color'].is_linked: continue
            g_ = s._goc_mau(i_ + 1, vl); c_ = int(np.argmax(g_)); k_ = mi == m.pass_index
            for c in range(3):
                if g_[c] < .15 * g_[c_]: x_ = G[:, k_, c_] * (g_[c] / g_[c_]); E[:, k_, c] = G[:, k_, c] - x_; G[:, k_, c] = x_
        s.lop_ = NS(G=G, B=B, E=E, M=Mk, phat=phat, al=al, mi=mi, nm=nm, ten=ten, vl=vl); os.makedirs(D + 'goc/lop', exist_ok=True); np.savez(f'{D}goc/lop/{s.ten}.npz', G=G.astype(np.float16), B=B.astype(np.float16), E=E.astype(np.float16), M=Mk.astype(np.float16), phat=phat, al=al, mi=mi, ten=np.array(ten), vl=np.array([m.name for m in vl]), goc=np.array([s._goc_mau(i + 1, vl) for i in range(len(vl))]), cb=np.array([bool(s.co_bong.get(m.pass_index)) for m in vl]), so_o=N_O)
        if os.environ.get('CHI_LOP'): print('LOP', s.ten, 'xong', flush=True); os._exit(0)
        print(f'dựng nháp {co}px {time.time() - t:.0f} giây, {len(vl)} vật liệu', flush=True); 
        t = time.time(); tot = None
        if getattr(s, 'tu_ep', False):   # thử nhiều đường ép sáng, giữ đường khớp mẫu nhất
            ghi = []; hang_ep = []
            for e_, q_, d_ in getattr(s, 'ep_nhat', None) or (('phim', .75, 1.), ('phim', 1., 1.), ('phim', 1.4, 1.), ('phim', 2.2, 1.), ('phim', 4., 1.), ('cat', None, 1.), ('goc', None, 1.), ('goc', None, 1.15)):
                dat_ep(e_, q_); DAM = d_; k_ = s.so(s.giai_mau(4), None, 208); f = k_['lech'] - .02 * k_['net']; ghi.append(f"{e_}{q_ or ''}{'' if d_ == 1 else '*'} {k_['lech']}/{k_['net']:.0f}")
                hang_ep.append((f, e_, q_, d_)); tot = tot if tot is not None and f >= tot[0] - 1e-6 else (f, e_, q_, d_)
            s.ep_nhat = [x[1:] for x in sorted(hang_ep, key=lambda x: x[0])[:3]]   # vòng dựng sau chỉ thử lại ba đường tốt nhất
            dat_ep(*tot[1:3]); DAM = s.dam = tot[3]; print('ĐƯỜNG SÁNG', s.ten, tot[1], tot[2], tot[3], '|', ', '.join(ghi), flush=True); open(f'{D}goc/nk/duong_sang.txt', 'a').write(f'{s.ten} {tot[1]} {tot[2]} {tot[3]} | ' + ', '.join(ghi) + '\n'); print(f'giải sáng màu {time.time() - t:.0f} giây', flush=True); return s.giai_mau()
        for d_ in ((s.dam,) if getattr(s, 'dam', None) else (1., 1.12, 1.26)):
            DAM = d_; r = s.giai_mau(int(os.environ.get('V1', '4'))); q = s.so(r, None, 208); f = q['lech'] - .02 * q['net']
            if tot is None or f < tot[0]: tot = (f, d_)
        DAM = s.dam = tot[1]; print(f'giải sáng màu {time.time() - t:.0f} giây, độ rực {DAM}', flush=True); return s.giai_mau()
    def giai_mau(s, vong=int(os.environ.get('V2', '10')), lam=None, tron_=None):
        lam = getattr(s, 'lam', .0006) if lam is None else lam   # L.lam: mức kéo đèn về đều (vật một màu: .1 tới .3 khớp hơn)
        tron_ = s.tron if tron_ is None else tron_; L = s.lop_; co = L.al.shape[0]; im = np.asarray(s.a.im.resize((co, co), Image.BOX)).astype(np.float32) / 255; T = ve_tuyen(im[..., :3]); ta = im[..., 3]; nh = L.mi.copy(); s.nh_dk = {}; k0 = 1000
        for q, dk in enumerate(s.decal):
            m = L.mi == dk.vl.pass_index
            if m.any(): nh[m] = k0 + q; s.nh_dk[k0 + q] = dk
        em = np.zeros_like(nh, bool)
        for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)): em |= np.roll(nh, (dy, dx), (0, 1)) != nh
        ok = (L.al > .985) & (ta > .985) & ~em & (nh > 0) & (L.phat.max(-1) < .05); khong = [m.pass_index for m in L.vl if m.name in s.khong_can or m in s.khong_can]; ok &= ~np.isin(L.mi, khong)
        if ok.sum() < 400: ok = (L.al > .9) & (ta > .9) & (nh > 0)
        if ok.sum() > 14000:   # lấy mẫu ngẫu nhiên cho nhanh, vùng nhỏ vẫn giữ đủ
            y, x = np.where(ok); c_ = np.bincount(nh[ok] % 5000, minlength=5000)[nh[ok] % 5000]; pr_ = np.minimum(1, 14000 / ok.sum() * np.sqrt(ok.sum() / 12 / np.maximum(c_, 1))); g_ = np.random.RandomState(0).rand(len(y)) < pr_; ok = np.zeros_like(ok); ok[y[g_], x[g_]] = True
        LG, LB, LT = L.G, L.B, T; van_ = float(os.environ.get('VAN', '0')) * co / 208
        def _co_van(m):   # vật liệu có vân (gỗ, vải...): màu gốc đi qua dây nối
            b = m.node_tree.nodes.get('Principled BSDF'); return bool(b) and b.inputs['Base Color'].is_linked and 'goc' not in m and m not in s.loang
        vs = [m.pass_index for m in L.vl if van_ and _co_van(m)] if len(L.ten) < 200 else []
        if vs:   # vân của mình và của mẫu không trùng từng nét: làm mờ trong từng vùng trước khi so, nếu không bình phương tối thiểu kéo màu tối và đỏ đi
            LG, LB, LT = L.G.astype(np.float32).copy(), L.B.astype(np.float32).copy(), T.astype(np.float32).copy(); sach = (L.al > .985) & (ta > .985) & ~em
            for i in vs:
                m = (nh == i) & sach
                if m.sum() < 30: continue
                yy, xx = np.where(m); k = int(3 * van_) + 1; o_ = (slice(max(yy.min() - k, 0), yy.max() + k + 1), slice(max(xx.min() - k, 0), xx.max() + k + 1)); m_ = m[o_]; tr_ = gaussian_filter(m_.astype(np.float32), van_)[m_][:, None] + 1e-6
                def mo(A): return np.stack([gaussian_filter(np.where(m_, A[..., c], 0).astype(np.float32), van_)[m_] for c in range(3)], -1) / tr_
                for A in [LT, *LG, *LB]: q_ = A[o_]; q_[m_] = mo(q_)
        ids, inv = np.unique(nh[ok], return_inverse=True); G, B, E = LG[:, ok], LB[:, ok], L.E[:, ok] if getattr(L, 'E', None) is not None else np.zeros((len(L.ten), int(ok.sum()), 3), np.float32); Tm = LT[ok]; n = len(L.ten); w0 = np.array([s.w0[t] for t in L.ten]); w0 = w0 * (np.median(Tm.mean(-1)) / max(float(np.median(np.tensordot(w0, G, 1).mean(-1))), 1e-4) if EP[0] == 'phim' and N_O != 4 else 1); w = w0.copy(); r = np.ones((len(ids), 3)); sb = np.ones(len(ids)); s3 = np.ones((len(ids), 3))
        for j, i in enumerate(ids):   # ánh bóng của gỗ ngả ấm (đo trên cán chuông và hông đàn): nhuộm lớp bóng trước khi giải; vòng sau cảnh đã mang sắc này rồi thì thôi
            if i < 1000 and MAU_BONG and L.vl[int(i) - 1].name.startswith('go') and _co_van(L.vl[int(i) - 1]) and not L.vl[int(i) - 1].get('sac'): s3[j] = SAC_GO; B[:, inv == j] *= np.asarray(SAC_GO, B.dtype)
        P = ok.sum(); goc = np.array([s._goc_mau(i, L.vl) for i in ids]); from scipy.optimize import nnls; Tr = np.zeros((n, n)); io = [i for i, x in enumerate(L.ten) if x[0] == 'o']; gan_ = (HUONG @ HUONG.T > math.cos(1.35 * math.sqrt(4 * math.pi / N_O))) & ~np.eye(N_O, dtype=bool) if N_O > 4 else None
        for a_ in range(N_O if N_O > 4 else 0): 
            for b_ in np.where(gan_[a_])[0]: Tr[io[a_], io[a_]] += .5; Tr[io[a_], io[b_]] -= .5
        lo_ = {j: s.loang[L.vl[int(i) - 1]] for j, i in enumerate(ids) if i < 1000 and L.vl[int(i) - 1] in s.loang}; yx = np.argwhere(ok); luoi_ = {}; rp = None; CS = {j: _co_so((yx[inv == j][:, ::-1] + .5) / co, o_) for j, o_ in lo_.items()}
        f_ = f'{D}goc/den/{s.bo_}.{s.kieu}.json' if s.kieu != 'goc' else ''; den_c = None; s.den_chung = False
        if f_ and os.path.exists(f_) and not os.environ.get('DEN_RIENG'):
            q_ = json.load(open(f_))
            if q_['so_o'] == N_O: den_c = np.array([q_['w'].get(x, 0.) for x in L.ten]); s.den_chung = True; w = den_c.copy()
        cb = np.array([s.co_bong.get(int(i if i < 1000 else s.nh_dk[i].vl.pass_index), False) for i in ids])
        T0_ = Tm; chay = Tm > .985 if EP[0] == 'cat' else None   # kênh cháy trần: sáng hơn nữa cũng không tính là sai
        EB_ = E + B
        for v in range(vong):
            rp = (r[inv] if rp is None else rp).astype(np.float32); A = G * rp[None] + EB_ * sb[inv].astype(np.float32)[None, :, None]; pr = np.tensordot(w.astype(np.float32), A, 1).astype(np.float64); Tm = T0_ if chay is None else np.where(chay, np.clip(pr, T0_, 3.), T0_); e = np.sqrt(((_hien(pr) - _hien(Tm)) ** 2).mean(-1)); hb = _doc(pr, Tm) / (1 + (e / (max(s.ben, .5 * .66 ** v) if EP[0] == 'phim' or getattr(s, 'le_', 0) else .09)) ** 2)[:, None]
            A *= hb.astype(np.float32)[None]; Aw = A.reshape(n, -1); bw = (Tm * hb).ravel().astype(np.float32); M_ = (Aw @ Aw.T).astype(np.float64) / P; q = (Aw @ bw).astype(np.float64) / P; sc = np.trace(M_) / n; dgl = lam * sc * (.3 / (w0 + .15)) if N_O > 4 else GIU_DEN * np.trace(M_ * np.outer(w0, w0)) / n / w0 ** 2; Lc = np.linalg.cholesky(M_ + np.diag(dgl) + tron_ * sc * Tr + 1e-9 * np.eye(n)); w = nnls(Lc.T, np.linalg.solve(Lc, q + dgl * w0))[0] if den_c is None and (N_O > 4 or v > 2) else den_c if den_c is not None else w; w4_ = w.astype(np.float32); d0, b0, T1 = np.tensordot(w4_, G, 1).astype(np.float64), np.tensordot(w4_, EB_, 1).astype(np.float64), Tm
            for j in range(len(ids)):
                m = inv == j; h = hb[m] ** 2; x, y, t_ = d0[m], b0[m], T1[m]
                if cb[j] and m.sum() > 60 and v > 1:   # giải cùng lúc màu gốc và độ bóng
                    yy = (y * y * h).sum(); num, den = (y * t_ * h).sum(), yy + 1e-6 * h.sum()
                    for c in range(3): xx = (x[:, c] ** 2 * h[:, c]).sum() + 1e-9; xy = (x[:, c] * y[:, c] * h[:, c]).sum(); num -= xy * (x[:, c] * t_[:, c] * h[:, c]).sum() / xx; den -= xy * xy / xx
                    k_ = (.08 if N_O > 4 else .01) * yy; sb[j] = np.clip((num + k_) / max(den + k_, 1e-9), .25 if N_O > 4 else .03, 5); tr_b = L.vl[int(ids[j]) - 1].get('bong_tran') if ids[j] < 1000 else None; sb[j] = sb[j] if tr_b is None else min(sb[j], tr_b)   # bong_tran: trần độ bóng ghi trên chất liệu (gỗ sẫm: vân lệch nét làm bộ giải bù nhầm bằng bóng)
                u = np.maximum(t_ - y * sb[j], 0); a = (x * u * h).sum(0) / np.maximum((x * x * h).sum(0), 1e-9)
                kl = KIM.get(L.vl[int(ids[j]) - 1].name.split('.')[0].split('_')[0]) if ids[j] < 1000 and s.kieu != 'goc' and not getattr(s, 'le_', 0) else None
                if kl is not None: k_ = np.array(kl[:3]) / np.maximum(goc[j], 1e-4); r[j] = k_ * np.clip((x * k_ * t_ * h).sum() / max(((x * k_) ** 2 * h).sum(), 1e-9), kl[4] if len(kl) > 4 else .05, kl[3]); continue
                if ids[j] >= 1000: a = np.repeat((x * u * h).sum() / max((x * x * h).sum(), 1e-9), 3)
                elif m.sum() < 12: a = np.clip(a, .6, 1.6)
                elif s.kieu != 'goc' and ids[j] < 1000 and _co_van(L.vl[int(ids[j]) - 1]) and not getattr(s, 'le_', 0): a[1] = max(a[1], .42 * a[0]); a[2] = max(a[2], .24 * a[0])   # gỗ sẫm bóng: kênh lục, lam yếu chỉ còn nhiễu của lớp bóng, giữ tỉ lệ đo được ở các mẫu gỗ khác
                if j in lo_:   # trường màu mềm: bình phương tối thiểu có ràng buộc trơn
                    o_ = lo_[j]; Cb = CS[j]; F = np.zeros((o_ * o_, 3)); Tl = _tron_luoi(o_); a0 = np.clip(a, .01, 3)
                    for c in range(3): hh = h[:, c]; X_ = Cb * (x[:, c] * np.sqrt(hh))[:, None]; M2 = X_.T @ X_; sc2 = np.trace(M2) / o_ ** 2 + 1e-12; F[:, c] = np.linalg.solve(M2 + sc2 * (.06 * Tl + .004 * np.eye(o_ * o_)), X_.T @ (u[:, c] * np.sqrt(hh)) + sc2 * .004 * a0[c])
                    F = np.clip(F, .004 / np.maximum(goc[j], 1e-4), .93 / np.maximum(goc[j], 1e-4)); luoi_[j] = F.reshape(o_, o_, 3)
                r[j] = np.clip(a, .003 / np.maximum(goc[j], 1e-4), .93 / np.maximum(goc[j], 1e-4)) if ids[j] < 1000 else np.clip(a, .3, 1.1)
            if v in (3, 5, 7) and SAC_TU and getattr(s, 'le_', 0):   # hình lẻ: vệt sáng của mẫu hay ngả theo màu vật (cà chua, nấm): tìm sắc riêng cho lớp bóng
                for j in range(len(ids)):
                    vj = L.vl[int(ids[j]) - 1] if ids[j] < 1000 else None; m = inv == j
                    if vj is None or not cb[j] or vj.get('sac') or vj.name.startswith('go') or m.sum() < 150 or sb[j] < .1: continue
                    h = hb[m] ** 2; x, y, t_ = d0[m], b0[m] * sb[j], T1[m]; q3 = np.ones(3)
                    for c in range(3): X_ = np.stack([x[:, c], y[:, c]], 1) * np.sqrt(h[:, c])[:, None]; M2 = X_.T @ X_; l2 = .06 * M2[1, 1]; q3[c] = np.linalg.solve(M2 + np.diag([1e-9, l2 + 1e-12]), X_.T @ (t_[:, c] * np.sqrt(h[:, c])) + np.array([0, l2]))[1]
                    q3 = np.clip(q3, .05, 6) * s3[j]; bn = goc[j] * r[j]; bn = np.clip(bn / bn.mean(), .05, 2.6); bn /= bn.mean(); d3 = bn - 1; k3 = float(np.clip((q3 / q3.mean() - 1) @ d3 / max(d3 @ d3, .05), 0, .7)); s3n = np.maximum(1 + k3 * d3, .2); B[:, m] *= (s3n / s3[j]).astype(B.dtype); E[:, m] *= (s3n / s3[j]).astype(E.dtype); EB_[:, m] = E[:, m] + B[:, m]; s3[j] = s3n   # chỉ pha giữa trắng và màu vật
            rp = r[inv].copy()
            for j, F in luoi_.items(): rp[inv == j] = CS[j] @ F.reshape(-1, 3)
        wb = None
        if (getattr(s, 'bong_rieng', None) if 'BONG_RIENG' not in os.environ else float(os.environ['BONG_RIENG'])) and N_O > 4 and den_c is None and cb.any():   # ánh bóng dùng bầu sáng riêng (tia bóng thấy bầu sáng khác tia khuếch tán): mẫu do AI vẽ hay có vệt bóng rõ mà nền vẫn đậm màu
            ks_ = float(os.environ.get('KS_', '.25')); Mk = L.M[:, ok] if getattr(L, 'M', None) is not None else np.zeros_like(G); G1 = G - Mk; lb_ = float(os.environ.get('LB', '1')); tb_ = float(os.environ.get('TB', '1')); ia = np.array(io); wb = w[ia].copy(); s1 = np.clip(sb, .2, 2.5); nb = len(ia)
            nv = 10 if vong > 4 else 4
            ny_ = None
            for v in range(nv):
                if ny_: s1 = np.where(cb, np.clip(s1 / ny_, .06, 2.5), s1)   # độ bóng và độ sáng bầu bóng nhân với nhau: phần chung dồn về bầu sáng, nếu không mặt trắng trôi thành gương và tối đi
                rp = (r[inv] if not luoi_ else rp).astype(np.float32); s4_ = s1[inv].astype(np.float32)[None, :, None]; w4_, wb4_ = w.astype(np.float32), wb.astype(np.float32); X_ = np.empty((n + nb, *G1.shape[1:]), np.float32); GR = X_[:n]; np.multiply(G1, rp[None], out=GR); GR += E * s4_; BS = B * s4_; BS += Mk * rp[None]; pr = (np.tensordot(w4_, GR, 1) + np.tensordot(wb4_, BS[ia], 1)).astype(np.float64); kx = [i for i in range(n) if i not in set(io)]
                if kx: pr = pr + np.tensordot(w4_[kx], BS[kx], 1)
                Tm = T0_ if chay is None else np.where(chay, np.clip(pr, T0_, 3.), T0_); e = np.sqrt(((_hien(pr) - _hien(Tm)) ** 2).mean(-1)); hb = _doc(pr, Tm) / (1 + (e / max(s.ben * .7, .06)) ** 2)[:, None]
                X_[n:] = BS[ia]
                if kx: X_[kx] += BS[kx]
                X_ *= hb.astype(np.float32)[None]; Aw = X_.reshape(n + nb, -1); bw = (Tm * hb).ravel().astype(np.float32); M_ = (Aw @ Aw.T).astype(np.float64) / P; q = (Aw @ bw).astype(np.float64) / P; sG = np.trace(M_[:n, :n]) / n; sB = np.trace(M_[n:, n:]) / nb
                R2 = np.zeros((n + nb, n + nb)); R2[:n, :n] = np.diag(lam * sG * .3 / (w0 + .15)) + tron_ * sG * Tr; R2[n:, n:] = lb_ * lam * 6 * sB * np.eye(nb) + tb_ * tron_ * sB * Tr[np.ix_(ia, ia)]; Lc = np.linalg.cholesky(M_ + R2 + 1e-9 * np.eye(n + nb)); z = nnls(Lc.T, np.linalg.solve(Lc, q + np.r_[lam * sG * .3 / (w0 + .15) * w0, np.zeros(nb)]))[0]; w, wb = z[:n], z[n:]
                w4_, wb4_ = w.astype(np.float32), wb.astype(np.float32); d0 = (np.tensordot(w4_, G1, 1) + np.tensordot(wb4_, Mk[ia], 1) + (np.tensordot(w4_[kx], Mk[kx], 1) if kx else 0)).astype(np.float64); e0 = np.tensordot(w4_, E, 1).astype(np.float64); b0 = (np.tensordot(wb4_, B[ia], 1) + (np.tensordot(w4_[kx], B[kx], 1) if kx else 0)).astype(np.float64) + e0; T1 = Tm
                for j in range(len(ids)):
                    m = inv == j; h = hb[m] ** 2; x, y, t_ = d0[m], b0[m], T1[m]
                    if j in lo_ or m.sum() < 40: continue
                    z_ = e0[m]; zz = (z_ * z_ * h).sum()
                    if cb[j] and v < nv - 2 and zz > 1e-5 * h.sum():   # mặt màu đậm: độ bóng đọc từ phần soi vật bên cạnh (phần đèn soi thì bầu bóng tự bù)
                        s1[j] = np.clip(((z_ * (t_ - x * r[j] - (y - z_) * s1[j]) * h).sum() + ks_ * zz) / (zz * (1 + ks_)), .06, 2.5)
                    elif cb[j]:
                        yy = (y * y * h).sum(); num, den = (y * t_ * h).sum(), yy + 1e-6 * h.sum()
                        for c in range(3): xx = (x[:, c] ** 2 * h[:, c]).sum() + 1e-9; xy = (x[:, c] * y[:, c] * h[:, c]).sum(); num -= xy * (x[:, c] * t_[:, c] * h[:, c]).sum() / xx; den -= xy * xy / xx
                        s1[j] = np.clip((num + .08 * yy * s1[j]) / max(den + .08 * yy, 1e-9), .06, 2.5)
                    u = np.maximum(t_ - y * s1[j], 0); a = (x * u * h).sum(0) / np.maximum((x * x * h).sum(0), 1e-9); a = np.repeat((x * u * h).sum() / max((x * x * h).sum(), 1e-9), 3) if ids[j] >= 1000 else a; r[j] = np.clip(a, .003 / np.maximum(goc[j], 1e-4), .93 / np.maximum(goc[j], 1e-4)) if ids[j] < 1000 else np.clip(a, .3, 1.1)
                yj = np.array([(b0[inv == j] ** 2 * hb[inv == j] ** 2).sum() if cb[j] else 0. for j in range(len(ids))]); zj = sum(float((e0[inv == j] ** 2 * hb[inv == j] ** 2).sum()) for j in range(len(ids)) if cb[j]); ny_ = float(np.exp((yj * np.log(np.maximum(s1, 1e-3))).sum() / yj.sum())) if yj.sum() > 1e-9 and zj < .02 * yj.sum() else None
                rp = r[inv].copy()
                for j, F in luoi_.items(): rp[inv == j] = CS[j] @ F.reshape(-1, 3)
            sb = s1
        # đèn có màu: giải riêng từng kênh quanh nghiệm trung tính
        rp = rp.astype(np.float32); s4_ = sb[inv].astype(np.float32)[None, :, None]; A = G * rp[None] + (E + B) * s4_; W3 = np.repeat(w[:, None], 3, 1); WB = W3.copy()
        if wb is not None:
            WB[ia] = wb[:, None]
            if s.den_mau:
                BS = B * s4_ + Mk * rp[None]; A = np.concatenate([G1 * rp[None] + E * s4_, BS[ia]], 0); kx = [i for i in range(n) if i not in set(io)]
                if kx: A[kx] += BS[kx]
                z0 = np.r_[w, wb]
                for c in range(3):
                    Aw = A[..., c] * hb[:, c].astype(np.float32); bw = (Tm[:, c] * hb[:, c]).astype(np.float32); M_ = (Aw @ Aw.T).astype(np.float64) / P; q = (Aw @ bw).astype(np.float64) / P; sG = np.trace(M_[:n, :n]) / n; sB = np.trace(M_[n:, n:]) / nb; dgl = s.den_mau * np.r_[sG * np.ones(n), sB * np.ones(nb)]; R2 = np.diag(dgl); R2[:n, :n] += 3 * tron_ * sG * Tr; R2[n:, n:] += 3 * tb_ * tron_ * sB * Tr[np.ix_(ia, ia)]; Lc = np.linalg.cholesky(M_ + R2 + 1e-9 * np.eye(n + nb)); z = nnls(Lc.T, np.linalg.solve(Lc, q + dgl * z0))[0]; W3[:, c] = z[:n]; WB[:, c] = z[:n]; WB[ia, c] = z[n:]
        elif s.den_mau and den_c is None and (s.kieu == 'goc' or getattr(s, 'le_', 0)):
            for c in range(3):
                Aw = A[..., c] * hb[:, c].astype(np.float32); bw = (Tm[:, c] * hb[:, c]).astype(np.float32); M_ = (Aw @ Aw.T).astype(np.float64) / P; q = (Aw @ bw).astype(np.float64) / P; sc = np.trace(M_) / n; dgl = s.den_mau * sc * np.ones(n); Lc = np.linalg.cholesky(M_ + np.diag(dgl) + 3 * tron_ * sc * Tr + 1e-9 * np.eye(n)); W3[:, c], _ = nnls(Lc.T, np.linalg.solve(Lc, q + dgl * w))
        s.kq = NS(wb=dict(zip(L.ten, WB.tolist())) if wb is not None else None, w=dict(zip(L.ten, W3.tolist())), r={int(i): r[j].tolist() for j, i in enumerate(ids)}, b={int(i): float(sb[j]) for j, i in enumerate(ids)}, bm={L.vl[int(i) - 1].name: s3[j].tolist() for j, i in enumerate(ids) if i < 1000 and np.ptp(s3[j]) > 0}, vl={m.pass_index: m.name for m in L.vl}, luoi={int(ids[j]): F for j, F in luoi_.items()}); R_ = np.ones((*nh.shape, 3), np.float32); Sb = np.ones((*nh.shape, 3), np.float32)
        for j, i in enumerate(ids): R_[nh == i] = r[j] if j not in luoi_ else _co_so((np.argwhere(nh == i)[:, ::-1] + .5) / co, lo_[j]) @ luoi_[j].reshape(-1, 3); Sb[nh == i] = sb[j] * s3[j]
        l = (np.einsum('nc,nyxc->yxc', W3, L.G) if wb is None or getattr(L, 'M', None) is None else np.einsum('nc,nyxc->yxc', W3, L.G - L.M) + np.einsum('nc,nyxc->yxc', WB, L.M)) * R_ + (np.einsum('nc,nyxc->yxc', W3, L.E) * Sb if getattr(L, 'E', None) is not None else 0) + np.einsum('nc,nyxc->yxc', WB, L.B) * Sb + L.phat; a = L.al[..., None]; ra = np.concatenate([len_anh(l / np.maximum(a, 1e-4)), a], -1); s.kq_nhap = ra; s.nh = nh; return ra
    def don_den(s):
        """bỏ đèn từng ô và nhóm đèn (sau khi đã giải) để dựng ảnh xem nhanh"""
        vy = S.view_layers[0]
        for o in s.den.values(): l = o.data; bpy.data.objects.remove(o); bpy.data.lights.remove(l)
        for g in list(vy.lightgroups): vy.lightgroups.remove(g)
        vy.use_pass_material_index = vy.use_pass_normal = False
    def _goc_mau(s, i, vl):
        if i >= 1000: return np.array([.85] * 3)
        m = vl[i - 1]
        if 'goc' in m: return np.array(list(m['goc']))
        b = m.node_tree.nodes.get('Principled BSDF'); return np.array(b.inputs['Base Color'].default_value[:3]) if b and not b.inputs['Base Color'].is_linked else np.array([.5, .5, .5])
    def luu_can(s):
        q = dict(so_o=N_O, **(dict(ep=[EP[0], BANG_Q[0]]) if getattr(s, 'tu_ep', False) else {}), loang={s.kq.vl[i]: g.tolist() for i, g in s.kq.luoi.items()}, dam=s.dam, w=s.kq.w, **(dict(wb=s.kq.wb) if getattr(s.kq, 'wb', None) else {}), vl={s.kq.vl[i]: r for i, r in s.kq.r.items() if i < 1000}, bong={s.kq.vl[i if i < 1000 else s.nh_dk[i].vl.pass_index]: b for i, b in s.kq.b.items()}, dk={}, bong_mau=getattr(s.kq, 'bm', {})); 
        for i, r in s.kq.r.items():
            if i >= 1000: q['dk'][str(i - 1000)] = r[0]
        os.makedirs(D + 'goc/can', exist_ok=True); f = f'{D}goc/can/{s.ten}.json'; json.dump(q, open(f, 'w')); return q
    def nhap_lap(s, lap=2, *a):
        """nháp nhiều vòng: vòng sau dựng lại với màu đã giải ở vòng trước, nên ánh sáng hắt qua lại giữa các mặt được tính đúng"""
        r = s.nhap(*a); q = s.can_cuoi_ = s.luu_can()
        for _ in range(lap - 1):   # đường ép sáng: vòng sau chọn lại
            s.ap_can(q, den=False); s.don_den()
            for m in s._vl():
                if 'goc' in m and m.name in q['vl']: m['goc'] = [float(x * y) for x, y in zip(m['goc'], q['vl'][m.name])]
            r = s.nhap(*a); q2 = s.can_cuoi_ = s.luu_can(); g = dict(q2)
            g['vl'] = {k: [x * y for x, y in zip(v, q['vl'].get(k, [1] * 3))] for k, v in q2['vl'].items()}; g['bong'] = {k: v * q['bong'].get(k, 1) for k, v in q2['bong'].items()}; g['dk'] = {k: v * q['dk'].get(k, 1) for k, v in q2['dk'].items()}
            g['bong_mau'] = {**q2.get('bong_mau', {}), **q.get('bong_mau', {})}
            for k in q['vl']: g['vl'].setdefault(k, q['vl'][k])
            g['loang'] = {k: (np.array(q2['loang'].get(k, 1.)) * np.array(q['loang'].get(k, 1.))).tolist() for k in {*q['loang'], *q2['loang']}}; q = g
        s.can_ = q; json.dump(q, open(f'{D}goc/can/{s.ten}.json', 'w')); return r
    def ap_can(s, q=None, den=True):
        """áp kết quả cân vào cảnh thật; gọi nhiều lần thì nhân dồn"""
        q = q or json.load(open(f'{D}goc/can/{s.ten}.json'))
        global DAM; DAM = q.get('dam', 1.); dat_o(q.get('so_o', 64)); q.get('ep') and dat_ep(*q['ep'])
        for m in s._vl():
            if s.kieu != 'goc' and doc_dan().get('beck'): beck(m)
            r = q['vl'].get(m.name)
            if m.name in q.get('loang', {}): loang_mau(m, q['loang'][m.name])
            elif r: nhuom(m, r)
            b = q.get('bong', {}).get(m.name)
            if b and abs(b - 1) > .02: do_bong(m, b)
            c_ = q.get('bong_mau', {}).get(m.name)
            if c_ and m.node_tree.nodes.get('Principled BSDF') and not m.get('sac'): m['sac'] = 1; ip_ = m.node_tree.nodes['Principled BSDF'].inputs['Specular Tint']; ip_.default_value = (*[a * b_ for a, b_ in zip(ip_.default_value[:3], c_)], 1.)
        for i, d in q['dk'].items():
            dk = s.decal[int(i)]; dk.bang = [_gam(np.clip(tuyen(c) * d, .002, .95)) for c in dk.bang]
            s._to(dk)
        if den: s.w_ = q['w']; s.wb_ = q.get('wb')
    def cuoi(s, ra, co=1024, mau_=64, luong=2, nguong=.05):
        """dựng thật: đèn và màu đã cân, có khử hạt, thêm lượt bóng nếu có sàn"""
        w = {k: np.array(x if isinstance(x, list) else [x] * 3, float) for k, x in s.w_.items()}
        if N_O == 4:   # dàn 4 hộp đèn, nền đen
            for n_, (h_, co_, xo_, _, xa_) in KHO_DEN.items(): l = bpy.data.lights.new(n_, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = co_; m_ = float(np.max(w[n_])); l.energy = math.pi * xa_ ** 2 * m_; l.color = tuple(np.array(w[n_]) / max(m_, 1e-9)); o = bpy.data.objects.new(n_, l); S.collection.objects.link(o); q_ = V((h_[0], -h_[2], h_[1])).normalized(); o.location = q_ * xa_; o.rotation_euler = (q_.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), math.radians(xo_))).to_euler(); o.visible_glossy = n_ not in KHONG_BONG; o.visible_camera = False
            b = S.world.node_tree.nodes['Background']; [S.world.node_tree.links.remove(x) for i_ in b.inputs for x in list(i_.links)]; b.inputs[1].default_value = 0
        else:
            e_ = np.stack([bau_anh([w.get(f'o{k:03d}', np.zeros(3))[c] for k in range(N_O)]) for c in range(3)], -1); im_ = bpy.data.images.new('bau', 512, 256, float_buffer=True, is_data=True); im_.pixels.foreach_set(np.concatenate([e_, np.ones((256, 512, 1))], -1).astype(np.float32).ravel()); im_.update()
            g = S.world.node_tree; b = g.nodes['Background']; tx = g.nodes.new('ShaderNodeTexEnvironment'); tx.image = im_; [g.links.remove(x) for i_ in b.inputs for x in list(i_.links)]; g.links.new(tx.outputs[0], b.inputs[0]); b.inputs[1].default_value = 1; S.world.cycles.sampling_method = 'MANUAL'; S.world.cycles.sample_map_resolution = 512
            if getattr(s, 'wb_', None):
                e2 = np.stack([bau_anh([np.array(s.wb_.get(f'o{k:03d}', [0] * 3), float)[c] for k in range(N_O)]) for c in range(3)], -1); im2 = bpy.data.images.new('bau_bong', 512, 256, float_buffer=True, is_data=True); im2.pixels.foreach_set(np.concatenate([e2, np.ones((256, 512, 1))], -1).astype(np.float32).ravel()); im2.update(); t2 = g.nodes.new('ShaderNodeTexEnvironment'); t2.image = im2; lp = g.nodes.new('ShaderNodeLightPath'); mx = g.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; m1 = g.nodes.new('ShaderNodeMath'); m1.operation = 'LESS_THAN'; m1.inputs[1].default_value = .5; g.links.new(lp.outputs['Diffuse Depth'], m1.inputs[0]); m2 = g.nodes.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; g.links.new(m1.outputs[0], m2.inputs[0]); g.links.new(lp.outputs['Is Glossy Ray'], m2.inputs[1]); g.links.new(m2.outputs[0], mx.inputs[0]); g.links.new(tx.outputs[0], mx.inputs[6]); g.links.new(t2.outputs[0], mx.inputs[7]); [g.links.remove(x) for x in list(b.inputs[0].links)]; g.links.new(mx.outputs[2], b.inputs[0]); S.world.cycles.sampling_method = 'NONE'; mau_ = int(mau_ * 2)
        for n_, (h_, co_, xo_, _, xa_) in [(a_, b_) for a_, b_ in KHO_DEN.items() if a_.startswith('h_')]:
            if w[n_].max() > 1e-4: l = bpy.data.lights.new(n_, 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = co_; m_ = float(w[n_].max()); l.energy = math.pi * xa_ ** 2 * m_; l.color = tuple(w[n_] / m_); o = bpy.data.objects.new(n_, l); S.collection.objects.link(o); q_ = V((h_[0], -h_[2], h_[1])).normalized(); o.location = q_ * xa_; o.rotation_euler = (q_.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), math.radians(xo_))).to_euler(); o.visible_glossy = n_ not in KHONG_BONG; o.visible_camera = False
        for n_, h_ in GAN.items():
            if n_ in w and w[n_].max() > .004: l = bpy.data.lights.new(n_, 'AREA'); l.shape = 'RECTANGLE'; l.size = l.size_y = 1.5; l.energy = math.pi * 2.4 ** 2 * w[n_].max(); l.color = tuple(w[n_] / w[n_].max()); o = bpy.data.objects.new(n_, l); S.collection.objects.link(o); q_ = V((h_[0], -h_[2], h_[1])).normalized(); o.location = q_ * 2.4; o.rotation_euler = q_.to_track_quat('Z', 'Y').to_euler(); o.visible_camera = False
        I = S.render.image_settings; I.media_type = 'IMAGE'; I.file_format = 'OPEN_EXR'; I.color_depth = '16'; I.color_mode = 'RGBA'; C.use_denoising = True; S.render.threads = luong; tam_ = ra[:-4] + '.exr'; t = time.time()
        for o in SAN: o.hide_render = True
        a = K._ket(co, mau_, nguong, tam_); al = np.clip(a[..., 3:], 0, 1); l = len_anh(a[..., :3] / np.maximum(al, 1e-4)); s.al_vat = al[..., 0].copy()
        if SAN:
            n = co // 2; a0 = np.asarray(Image.fromarray((al[..., 0] * 255).astype(np.uint8)).resize((n, n), Image.BOX)).astype(float) / 255
            for o in SAN: o.hide_render = False
            bb = K._ket(n, max(mau_ // 2, 32), nguong, tam_)[..., 3]; h = np.where(a0 < .98, np.clip((bb - a0) / np.maximum(1 - a0, .02), 0, 1), np.nan)
            for _ in range(60):
                if not np.isnan(h).any(): break
                P = np.pad(h, 1, constant_values=np.nan); nb = np.stack([P[:-2, 1:-1], P[2:, 1:-1], P[1:-1, :-2], P[1:-1, 2:]]); c = (~np.isnan(nb)).sum(0); h = np.where(np.isnan(h) & (c > 0), np.nansum(nb, 0) / np.maximum(c, 1), h)
            h = np.nan_to_num(h, nan=1.0); q = s.san or {}; h = np.clip((h - q.get('cat', .34)) / q.get('rong', .62), 0, 1) ** q.get('mu', 1.35) * q.get('dam', .86)
            h = np.asarray(Image.fromarray((h * 65535).astype(np.uint16).astype(np.int32), 'I').resize((co, co), Image.BICUBIC)).astype(float)[..., None] / 65535; h = np.clip(h, 0, 1) * (1 - al); al2 = al + h; l = l * al / np.maximum(al2, 1e-4) + .05 * h / np.maximum(al2, 1e-4); al = al2
        r = np.concatenate([l, al], -1); Image.fromarray((r * 255 + .5).clip(0, 255).astype(np.uint8), 'RGBA').save(ra, optimize=True); print('XONG', s.ten, co, 'px', round(time.time() - t), 'giây', flush=True); return r
    def xem_khoi(s, ra, co=768, luong=2):
        """xem nhanh khối, chưa có đèn và màu: [mẫu mờ có viền khối của mình (xanh dương) và viền mẫu (đỏ; trùng: xanh lá)] | [khối đất sét], có vạch toạ độ mỗi 100"""
        vy = S.view_layers[0]; bo_ = {dk.obj for dk in s.decal}; ds = [o for o in S.objects if o.type == 'MESH' and o not in SAN and o not in bo_]
        for o in S.objects:
            if o in SAN or o in bo_: o.hide_render = True
        for i, o in enumerate(ds): o.pass_index = i + 1
        vy.use_pass_object_index = vy.use_pass_normal = True; vy.material_override = chat('#cccccc', .6); I = S.render.image_settings; I.media_type = 'MULTI_LAYER_IMAGE'; I.file_format = 'OPEN_EXR_MULTILAYER'; I.color_depth = '16'; S.render.resolution_x = S.render.resolution_y = co; C.samples = 4; C.use_denoising = False; C.max_bounces = 0; S.render.threads = luong; f = ra[:-4] + '.exr'; S.render.filepath = f; bpy.ops.render.render(write_still=True)
        tep = OpenEXR.File(f, separate_channels=True); ch = {k: c for p_ in tep.parts for k, c in p_.channels.items()}; os.remove(f); lay = lambda k, kenh: np.stack([np.asarray(next(ch[x].pixels for x in ch if x.endswith(f'{k}.{c}')), np.float32) for c in kenh], -1); al = np.clip(lay('Combined', 'A')[..., 0], 0, 1); nm = lay('Normal', 'XYZ'); oi = np.rint(np.asarray(next(ch[x].pixels for x in ch if 'Object Index' in x), np.float32)); nm = nm / np.maximum(np.linalg.norm(nm, axis=-1, keepdims=True), 1e-6)
        A = np.asarray(s.a.im.resize((co, co), Image.BOX)).astype(np.float32) / 255; ma, mb = A[..., 3] > .5, al > .5; iou = (ma & mb).sum() / max((ma | mb).sum(), 1); wa = A[..., :3] * A[..., 3:] + 1 - A[..., 3:]; ch_ = wa * .6 + .4; e = np.zeros((co, co), bool)
        for ax in (0, 1): dn = 1 - (nm * np.roll(nm, 1, ax)).sum(-1); e |= ((dn > .06) | (oi != np.roll(oi, 1, ax))) & mb & np.roll(mb, 1, ax)
        vm = lambda m: m ^ binary_erosion(m, iterations=1); ea, eb = vm(ma), vm(mb); ch_[e] = [0, .45, 1]; ch_[ea] = [.95, .1, .1]; ch_[eb] = [0, .2, .8]; ch_[ea & eb] = [.1, .7, .1]; l = np.array([-.5, -.62, .6]); l /= np.linalg.norm(l); sh = np.clip(nm @ l, 0, 1) * .75 + .22 + np.clip(nm[..., 2], 0, 1) * .05; ds_ = np.repeat((sh * al + 1 - al)[..., None], 3, -1); ds_[e & (np.roll(e, 1, 0) | np.roll(e, 1, 1))] *= .82
        im = Image.fromarray((np.concatenate([ch_, ds_], 1) * 255).clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
        for g in range(100, 1024, 100):
            x = g * co / 1024
            for x0 in (0, co): d.line([(x0 + x, 0), (x0 + x, 6)], fill=(0, 90, 120)); d.text((x0 + x + 2, 0), str(g), fill=(0, 60, 90)); d.line([(x0, x), (x0 + 6, x)], fill=(0, 90, 120)); d.text((x0 + 8, x - 5), str(g), fill=(0, 60, 90))
        im.save(ra); print(f'KHỐI {s.ten}: viền trùng {iou * 100:.1f}%, {len(ds)} khối', flush=True)
    # ---------- so với mẫu ----------
    def so(s, r, ra=None, co=512):
        im = lambda a: np.asarray(Image.fromarray((a * 255).clip(0, 255).astype(np.uint8), 'RGBA').resize((co, co), Image.BOX if a.shape[0] > co else Image.BICUBIC)).astype(np.float32) / 255
        A, B = np.asarray(s.a.im.resize((co, co), Image.BOX)).astype(np.float32) / 255, im(r); return so_sanh(A, B, ra, s.san is not None or bool(SAN), getattr(s, 'nh', None))
def _co_so(xy, o):
    """cơ sở nội suy mềm trên lưới o x o phủ khung ảnh 0..1"""
    a, b = [np.clip(xy[:, i] * (o - 1), 0, o - 1 - 1e-6) for i in (0, 1)]; i, j = a.astype(int), b.astype(int); f, g = a - i, b - j; f, g = f * f * (3 - 2 * f), g * g * (3 - 2 * g); B = np.zeros((len(xy), o * o), np.float32); r = np.arange(len(xy)); B[r, j * o + i] = (1 - f) * (1 - g); B[r, j * o + i + 1] = f * (1 - g); B[r, (j + 1) * o + i] = (1 - f) * g; B[r, (j + 1) * o + i + 1] = f * g; return B
def _tron_luoi(o):
    L = np.zeros((o * o, o * o))
    for j in range(o):
        for i in range(o):
            for a, b in ((1, 0), (0, 1)):
                if i + a < o and j + b < o: p, q = j * o + i, (j + b) * o + i + a; L[p, p] += 1; L[q, q] += 1; L[p, q] -= 1; L[q, p] -= 1
    return L
def loang_mau(m, F):
    """nhân màu gốc với trường màu mềm (chiếu theo khung ảnh)"""
    F = np.array(F); o = F.shape[0]; n = 256; g = (np.arange(n) + .5) / n; X, Y = np.meshgrid(g, g); c = (_co_so(np.c_[X.ravel(), Y.ravel()], o) @ F.reshape(-1, 3)).reshape(n, n, 3); im = bpy.data.images.new('loang', n, n, alpha=False, float_buffer=True, is_data=True); im.pixels.foreach_set(np.concatenate([c, np.ones((n, n, 1))], -1).astype(np.float32)[::-1].ravel()); im.update()
    t = m.node_tree; b = t.nodes['Principled BSDF']; tc = t.nodes.new('ShaderNodeTexCoord'); ti = t.nodes.new('ShaderNodeTexImage'); ti.image = im; ti.extension = 'EXTEND'; t.links.new(tc.outputs['Window'], ti.inputs[0]); x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.clamp_result = False; x.inputs['Factor'].default_value = 1; i = b.inputs['Base Color']
    if i.is_linked: t.links.new(i.links[0].from_socket, x.inputs[6])
    else: x.inputs[6].default_value = tuple(i.default_value)
    t.links.new(ti.outputs[0], x.inputs[7]); t.links.new(x.outputs[2], i)
def beck(m):
    """đổi vật liệu Principled sang kiểu bóng của bộ mới: ánh bóng Beckmann (tắt nhanh, không quầng xám). Giữ nút Principled để lo phần màu gốc"""
    t = m.node_tree; b = t.nodes.get('Principled BSDF')
    if b is None or m.get('beck'): return m
    if b.inputs['Transmission Weight'].default_value > .05: return m
    ra = [l for l in t.links if l.from_node == b]
    if not ra: return m
    dich = [l.to_socket for l in ra]; ip = b.inputs; kl = ip['Metallic'].default_value > .5; m['beck'] = 1
    def noi(a, v):   # chép giá trị hoặc dây nối
        if a.is_linked: t.links.new(a.links[0].from_socket, v)
        else:
            try: v.default_value = a.default_value
            except (TypeError, ValueError): v.default_value = tuple(a.default_value)[:len(v.default_value)] if hasattr(v.default_value, '__len__') else float(a.default_value)
    def bong(ten, nham, mau=None, phap=None):
        g = t.nodes.new('ShaderNodeBsdfAnisotropic' if 'ShaderNodeBsdfAnisotropic' in dir(bpy.types) else 'ShaderNodeBsdfGlossy'); g.name = ten; g.distribution = 'BECKMANN'; noi(nham, g.inputs['Roughness'])
        if mau is not None: noi(mau, g.inputs['Color'])
        else: g.inputs['Color'].default_value = (1, 1, 1, 1)
        if phap is not None and phap.is_linked: noi(phap, g.inputs['Normal'])
        return g
    if kl: g = bong('BECK_KL', ip['Roughness'], ip['Base Color'], ip['Normal']); cuoi_ = g.outputs[0]
    else:
        def lop(duoi, ten, nham, k, n_, phap):   # phủ một lớp bóng có Fresnel lên trên
            f = t.nodes.new('ShaderNodeFresnel'); f.inputs['IOR'].default_value = n_; phap.is_linked and noi(phap, f.inputs['Normal']); v = t.nodes.new('ShaderNodeMath'); v.name = 'BONG_' + ten; v.operation = 'MULTIPLY'; v.use_clamp = True; t.links.new(f.outputs[0], v.inputs[0]); v.inputs[1].default_value = k; g = bong('BECK_' + ten, nham, None, phap); x = t.nodes.new('ShaderNodeMixShader'); t.links.new(v.outputs[0], x.inputs[0]); t.links.new(duoi, x.inputs[1]); t.links.new(g.outputs[0], x.inputs[2]); return x.outputs[0]
        cuoi_ = b.outputs[0]; k = ip['Specular IOR Level'].default_value * 2; n_ = ip['IOR'].default_value; c = ip['Coat Weight'].default_value
        if k > .01: cuoi_ = lop(cuoi_, 'NEN', ip['Roughness'], k, n_, ip['Normal'])
        if c > .01: cuoi_ = lop(cuoi_, 'PHU', ip['Coat Roughness'], c, ip['Coat IOR'].default_value, ip['Coat Normal'])
        ip['Specular IOR Level'].default_value = 0; ip['Coat Weight'].default_value = 0
    for d in dich: t.links.new(cuoi_, d)
    return m
def nhuom(m, r):
    t = m.node_tree; b = t.nodes.get('Principled BSDF')
    if not b: return
    i = b.inputs['Base Color']
    if i.is_linked: x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = 'MULTIPLY'; x.clamp_result = False; x.inputs['Factor'].default_value = 1; l = i.links[0].from_socket; t.links.new(l, x.inputs[6]); x.inputs[7].default_value = (*r, 1); t.links.new(x.outputs[2], i)
    else: i.default_value = [min(max(a * c, .001), .95 if not m.get('beck') else 1.) for a, c in zip(i.default_value[:3], r)] + [1]
    g = t.nodes.get('BECK_KL')   # kim loại kiểu Beckmann: màu nằm ở nút bóng
    if g:
        if i.is_linked: t.links.new(i.links[0].from_socket, g.inputs['Color'])
        else: g.inputs['Color'].default_value = tuple(i.default_value)
def do_bong(m, k):
    """nhân độ phản chiếu mặt trước lên k lần (qua chiết suất)"""
    b = m.node_tree.nodes.get('Principled BSDF'); q_ = [n for n in m.node_tree.nodes if n.name.startswith('BONG_')]
    if q_:
        for n in q_: n.inputs[1].default_value *= k
        return
    if not b or b.inputs['Metallic'].default_value > .5 or b.inputs['Transmission Weight'].default_value > .05: return
    n = b.inputs['IOR'].default_value; f = ((n - 1) / (n + 1)) ** 2 * b.inputs['Specular IOR Level'].default_value * 2; g = math.sqrt(min(max(f * k, .0005), .45)); b.inputs['Specular IOR Level'].default_value = .5; b.inputs['IOR'].default_value = (1 + g) / (1 - g)
def oklab(s):
    l = tuyen(s); a = np.cbrt(np.maximum(l @ np.array([[.4122, .5363, .0514], [.2119, .6807, .1074], [.0883, .2817, .6299]]).T, 0)); return a @ np.array([[.2105, .7936, -.0041], [1.9780, -2.4286, .4506], [.0259, .7828, -.8087]]).T
def so_sanh(A, B, ra=None, bong=False, nh=None):
    """A mẫu, B mình (RGBA cùng cỡ) -> số đo và bảng 4 hình: mẫu, mình, viền chồng, chênh lệch"""
    co = A.shape[0]; ng = .97 if bong else .5; ma, mb = A[..., 3] > ng, B[..., 3] > ng
    if bong:   # bóng đổ đặc sát chân vẫn là đen: bỏ điểm vừa tối vừa sát dưới
        pass
    iou = (ma & mb).sum() / max((ma | mb).sum(), 1); wa, wb = A[..., :3] * A[..., 3:] + 1 - A[..., 3:], B[..., :3] * B[..., 3:] + 1 - B[..., 3:]; u = ma | mb; dE = np.sqrt(((oklab(wa) - oklab(wb)) ** 2).sum(-1)); d8 = np.abs(wa - wb).mean(-1)
    from skimage.metrics import structural_similarity as ssim
    ga, gb = gaussian_filter(wa, (1, 1, 0)), gaussian_filter(wb, (1, 1, 0)); ss = ssim(ga, gb, channel_axis=-1, data_range=1, full=True)[1].mean(-1)[u].mean(); q = dict(vien=round(float(iou) * 100, 1), lech=round(float(dE[u].mean()) * 100, 1), rgb=round(float(d8[u].mean()) * 100, 1), net=round(float(ss) * 100, 1))
    if ra:
        vm = lambda m: m ^ binary_erosion(m, iterations=1); ch = np.repeat(((wa * .55 + .45) * 1.)[None], 1, 0)[0].copy(); eb = vm(mb); ea = vm(ma); g = wb @ np.array([.3, .59, .11]); gr = np.hypot(*np.gradient(gaussian_filter(g, .8))); trong = (gr > .035) & (gr >= np.maximum.reduce([np.roll(gr, k, a) for k, a in ((1, 0), (-1, 0), (1, 1), (-1, 1))]) * .92) & mb; ch[trong] = [0, .55, .95]; ch[ea] = [.95, .1, .1]; ch[eb] = [0, .3, .9]; ch[ea & eb] = [.1, .7, .1]
        nong = np.clip(dE * 4, 0, 1)[..., None]; hh = 1 - nong * np.array([.05, .75, .95]); Image.fromarray((np.concatenate([wa, wb, ch, hh], 1) * 255).clip(0, 255).astype(np.uint8)).save(ra)
    return q

# ---------- khối hay dùng khi dựng lại mẫu ----------
def bo_canh(o, r, seg=5, goc=None):
    """bo mọi cạnh gãy của khối"""
    b = o.modifiers.new('b', 'BEVEL'); b.width, b.segments, b.harden_normals = r, seg, True; b.limit_method = 'ANGLE' if goc else 'NONE'
    if goc: b.angle_limit = math.radians(goc)
    return dong(o, 40)
def khoi8(P, r=.02, m=None, seg=5, **d):
    """khối 6 mặt từ 8 đỉnh: 4 đỉnh đáy (ngược chiều kim đồng hồ nhìn từ trên) rồi 4 đỉnh trên"""
    o = luoi(P, [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], m, **d); thuan(o); return bo_canh(o, r, seg) if r else o
def thuan(o): bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
def phien(P, day, r=.004, m=None, huong=None, seg=3, **d):
    """tấm dày từ một mặt phẳng nhiều cạnh; dày về phía ngược 'huong' (mặc định: pháp tuyến hướng ra máy ảnh)"""
    P = np.array(P, float); n = np.cross(P[1] - P[0], P[2] - P[0]); n /= np.linalg.norm(n); h = n if huong is None else np.array(huong, float) / np.linalg.norm(huong); h = h if huong is not None else n; Q = P - h * day; N = len(P)
    o = luoi([*P, *Q], [tuple(range(N)), tuple(range(2 * N - 1, N - 1, -1)), *[(i, N + i, N + (i + 1) % N, (i + 1) % N) for i in range(N)]], m, **d); thuan(o); return bo_canh(o, r, seg, 30) if r else o
def carton(c='#c98f4c', buoc=.05, manh=.05, sau=.0025, nham=.62, truc=None, hat=.08):
    """bìa sóng: sọc mờ theo chiều đứng; truc: 'x'/'y' cố định, None: tự chọn theo mặt"""
    m = chat(c, nham, hat, 160, .002); t = m.node_tree; b = t.nodes['Principled BSDF']; tc = _n(m, 'ShaderNodeTexCoord'); sx, sn = _n(m, 'ShaderNodeSeparateXYZ'), _n(m, 'ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Object'], sx.inputs[0]); t.links.new(tc.outputs['Normal'], sn.inputs[0])
    if truc: q = sx.outputs['XYZ'.index(truc.upper())]
    else:
        ab = _n(m, 'ShaderNodeMath', operation='ABSOLUTE'); gt = _n(m, 'ShaderNodeMath', operation='GREATER_THAN'); gt.inputs[1].default_value = .6; t.links.new(sn.outputs[0], ab.inputs[0]); t.links.new(ab.outputs[0], gt.inputs[0]); mx = _n(m, 'ShaderNodeMix'); t.links.new(gt.outputs[0], mx.inputs[0]); t.links.new(sx.outputs[0], mx.inputs[2]); t.links.new(sx.outputs[1], mx.inputs[3]); q = mx.outputs[0]
    mu = _n(m, 'ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = 2 * math.pi / buoc; t.links.new(q, mu.inputs[0]); si = _n(m, 'ShaderNodeMath', operation='SINE'); t.links.new(mu.outputs[0], si.inputs[0]); mr = _n(m, 'ShaderNodeMapRange'); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = -1, 1, 1 - manh * 2, 1; t.links.new(si.outputs[0], mr.inputs[0])
    x = _n(m, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); x.inputs[0].default_value = 1; x.inputs[6].default_value = mau(c); t.links.new(mr.outputs[0], x.inputs[7]); t.links.new(x.outputs[2], b.inputs['Base Color'])
    bu = _n(m, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = .5; bu.inputs['Distance'].default_value = sau; t.links.new(si.outputs[0], bu.inputs['Height']); l = b.inputs['Normal'].links
    if l: t.links.new(l[0].from_socket, bu.inputs['Normal'])
    t.links.new(bu.outputs[0], b.inputs['Normal']); return m
_n = K._node
def bia_song(F, day, chu=.095, m=None, ml=None, bien=.72, n=14):
    """tấm bìa sóng thật: hai lớp mặt và lớp giữa lượn sóng. F: 4 góc mặt dưới (hai góc đầu ở mép cắt), day: vector bề dày"""
    a, b, c, d = [np.array(p, float) for p in F]; h = np.array(day, float); L_ = np.linalg.norm(b - a); l = .1; ds = [luoi([p + h * z for z in (z0, z1) for p in (a, b, c, d)], [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)], ml or m, False) for z0, z1 in ((0, l), (1 - l, 1))]
    k = int(L_ / chu * n); vs = [p0 + (p1 - p0) * i / k + h * (.5 + (.5 - l) * math.sin(2 * math.pi * i / n) + z) for z in (-l * .4, l * .4) for p0, p1 in ((a, b), (d, c)) for i in range(k + 1)]; q = k + 1; f = [(i, i + 1, q + i + 1, q + i) for i in range(k)] + [(2 * q + i, 3 * q + i, 3 * q + i + 1, 2 * q + i + 1) for i in range(k)] + [(i, 2 * q + i, 2 * q + i + 1, i + 1) for i in range(k)]; ds.append(luoi(vs, f, m, True)); [thuan(o) for o in ds]; return ds
def vo_cung(z, th, trong, ngoai, m=None, seg=(24, 48), bo=.012, truc_goc=0, **d):
    """mảng vỏ ôm quanh trục z: z=(từ, tới), th=(góc từ, tới) độ; trong/ngoai: số hoặc hàm (góc 0..1, cao 0..1) -> bán kính"""
    nz, nt = seg; f = lambda g, a, b: g(a, b) if callable(g) else g; vs = []; fs = []
    for g in (ngoai, trong):
        for i in range(nz + 1):
            for j in range(nt + 1): a, b = j / nt, i / nz; t = math.radians(truc_goc + th[0] + (th[1] - th[0]) * a); r = f(g, a, b); vs.append((r * math.cos(t), r * math.sin(t), z[0] + (z[1] - z[0]) * b))
    n = nt + 1; q = (nz + 1) * n; I = lambda i, j: i * n + j
    for i in range(nz):
        for j in range(nt): fs += [(I(i, j), I(i, j + 1), I(i + 1, j + 1), I(i + 1, j)), (q + I(i, j), q + I(i + 1, j), q + I(i + 1, j + 1), q + I(i, j + 1))]
    for j in range(nt): fs += [(I(0, j), q + I(0, j), q + I(0, j + 1), I(0, j + 1)), (I(nz, j), I(nz, j + 1), q + I(nz, j + 1), q + I(nz, j))]
    for i in range(nz): fs += [(I(i, 0), I(i + 1, 0), q + I(i + 1, 0), q + I(i, 0)), (I(i, nt), q + I(i, nt), q + I(i + 1, nt), I(i + 1, nt))]
    o = luoi(vs, fs, m, **d); thuan(o); return bo_canh(o, bo, 4, 50) if bo else o
def nang(l, da, m=None, day=.01, **k):
    """hình nổi: đa giác 2D trong mặt XZ thành tấm dày"""
    return tam([list(map(tuple, da))], day, min(day * .45, .02), m, **k)
def da_san(c='#e9e4e2', nham=.42, co=95, sau=.0035, manh=.5, **k):
    """nhựa sần kiểu da mịn: ô nhỏ không đều"""
    m = chat(c, nham, 0, **k); t = m.node_tree; b = t.nodes['Principled BSDF']; tc = _n(m, 'ShaderNodeTexCoord'); vo = _n(m, 'ShaderNodeTexVoronoi', feature='SMOOTH_F1'); vo.inputs['Scale'].default_value = co; vo.inputs['Smoothness'].default_value = .6; no = _n(m, 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = co * .8; no.inputs['Detail'].default_value = 3
    ad = _n(m, 'ShaderNodeMath', operation='ADD'); t.links.new(tc.outputs['Object'], vo.inputs['Vector']); t.links.new(tc.outputs['Object'], no.inputs['Vector']); t.links.new(vo.outputs[0], ad.inputs[0]); t.links.new(no.outputs[0], ad.inputs[1]); bu = _n(m, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = manh; bu.inputs['Distance'].default_value = sau; t.links.new(ad.outputs[0], bu.inputs['Height']); t.links.new(bu.outputs[0], b.inputs['Normal']); return m
def xuoc(m, co=9, muc=.62, them=.28, keo=(1, 1, 1)):
    """vết mòn loang lổ: chỗ mòn nhám hơn"""
    t = m.node_tree; b = t.nodes['Principled BSDF']; r0 = b.inputs['Roughness'].default_value; tc = _n(m, 'ShaderNodeTexCoord'); mp = _n(m, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = keo; no = _n(m, 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = co; no.inputs['Detail'].default_value = 12; no.inputs['Roughness'].default_value = .78; mr = _n(m, 'ShaderNodeMapRange'); mr.inputs[1].default_value, mr.inputs[2].default_value, mr.inputs[3].default_value, mr.inputs[4].default_value = muc, muc + .04, r0, r0 + them
    t.links.new(tc.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], no.inputs['Vector']); t.links.new(no.outputs[0], mr.inputs[0]); t.links.new(mr.outputs[0], b.inputs['Roughness']); return m
def vanh(w, h, r, z=0, ox=0, oy=0, n=9, mu=None):
    """vòng chữ nhật bo góc (nửa cạnh w, h; bán kính góc r, hoặc 4 số: phải-trên, trái-trên, trái-dưới, phải-dưới) ở cao độ z, luôn 4(n+1) điểm"""
    R_ = [max(min(q, w * .999, h * .999), 1e-4) for q in (r if isinstance(r, (list, tuple)) else [r] * 4)]; ra = []
    for (sx, sy, a0), r in zip(((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)), R_):
        cx, cy = sx * (w - r), sy * (h - r)
        for i in range(n + 1): a = math.radians(a0 + 90 * i / n); ra.append((cx + r * math.cos(a) + ox, cy + r * math.sin(a) + oy, z))
    return ra
def loft(vs, m=None, day=True, dinh=True, goc=40, **d):
    """nối các vòng điểm cùng số đỉnh"""
    n = len(vs[0]); v = [p for q in vs for p in q]; f = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(len(vs) - 1) for j in range(n)]
    if day: f.append(tuple(range(n))[::-1])
    if dinh: f.append(tuple((len(vs) - 1) * n + j for j in range(n)))
    o = luoi(v, f, m, **d); thuan(o); o.data.shade_smooth(); goc and o.data.set_sharp_from_angle(angle=math.radians(goc)); return o
def bao(pr, w, h, r, m=None, bo=.01, n=10, day=True, dinh=True, goc=40, seg=6, **d):
    """khối bo góc theo biên dạng: pr là (lệch ra ngoài, cao[, dời x, dời y]) từ dưới lên; w, h: nửa cạnh; r: bán kính góc"""
    q = np.array([[*p, 0, 0][:4] for p in pr], float); u = np.array(bo_goc([p for p in q], bo, seg)) if bo else q; return loft([vanh(w + a, h + a, r + a, z, ox, oy, n) for a, z, ox, oy in u], m, day, dinh, goc, **d)
def phat_sang(L, tren, v, giu, bo_, mau_, manh=1.2, quang=0, mau_q=None, ho=.006, ten='sang'):
    """hình phát sáng trên màn hình: tách theo màu, tự sáng; quang: bán kính quầng (đơn vị 1024)"""
    m = L.tach(v, giu, bo_) if giu else vung(v); y, x = np.where(m); p = int(quang * 2 * 2.6) + 8; y0, y1, x0, x1 = max(y.min() - p, 0), min(y.max() + p, 2048), max(x.min() - p, 0), min(x.max() + p, 2048); mm = gaussian_filter(m[y0:y1, x0:x1].astype(np.float32), .8); H, W = mm.shape
    px = L.a.t[y0:y1, x0:x1]; g = gaussian_filter(px * m[y0:y1, x0:x1, None], (7, 7, 0)) / np.maximum(gaussian_filter(m[y0:y1, x0:x1].astype(float), 7)[..., None], 1e-3) if mau_ is None else np.ones((H, W, 3)) * hexrgb(mau_); al = mm; c = g
    if quang: q = gaussian_filter(m[y0:y1, x0:x1].astype(np.float32), quang * 2); q = np.clip(q * 1.6, 0, 1) * .75; al = np.maximum(mm, q); c = np.where(mm[..., None] > .5, g, 0) + np.where(mm[..., None] > .5, 0, hexrgb(mau_q or mau_)); 
    im = bpy.data.images.new(ten, W, H, alpha=True); im.pixels.foreach_set(np.concatenate([np.clip(c, 0, 1), al[..., None]], -1).astype(np.float32)[::-1].ravel()); im.update(); mt = bpy.data.materials.new(ten); mt.use_nodes = True; t = mt.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); e, tr, mx, ti = (t.nodes.new('ShaderNode' + k) for k in ('Emission', 'BsdfTransparent', 'MixShader', 'TexImage')); ti.image = im; ti.extension = 'EXTEND'; e.inputs[1].default_value = manh
    t.links.new(ti.outputs[0], e.inputs[0]); t.links.new(ti.outputs[1], mx.inputs[0]); t.links.new(tr.outputs[0], mx.inputs[1]); t.links.new(e.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs[0]); return L.mieng(tren, (x0 / 2, y0 / 2, x1 / 2, y1 / 2), ho, 8, mt, al=al)
def vong_goc(da, n=96, z=0, tam_=None, keo=1., them=0., doi=(0, 0)):
    """đa giác (sao) -> vòng n điểm đều theo góc quanh tâm; keo: phóng, them: nới ra ngoài"""
    from shapely.geometry import Polygon, LineString
    P = np.array(da, float); g = Polygon(P).buffer(0); g = g.buffer(them) if them else g; c = np.array(tam_ if tam_ is not None else g.centroid.coords[0]); ra = []; q = np.array(g.exterior.coords); R0 = np.abs(q - c).max() * 3
    for i in range(n):
        a = 2 * math.pi * i / n; d = np.array([math.cos(a), math.sin(a)]); h = LineString([c, c + d * R0]).intersection(g.exterior); ps = [np.array(p.coords[0]) for p in getattr(h, 'geoms', [h])] if not h.is_empty else [c + d * 1e-3]; p = max(ps, key=lambda p: np.linalg.norm(p - c)); ra.append((*(c + (p - c) * keo + np.array(doi)), z))
    return ra
def noi(v, mat_na, truc, gt, day, m=None, bo=.008, thua=None, vo=None, **d):
    """hình nổi: viền của vùng ảnh đưa về mặt phẳng truc=gt của vật rồi đùn ngược vào trong 'day' (mặt ngoài nằm đúng tại gt). truc: 'x','y','z', thêm dấu trừ nếu mặt ngoài hướng về phía âm ('-y' là mặt trước)"""
    am = truc[0] == '-'; t = truc[-1]; q = v.vien(mat_na, **{t: gt}) if vo is None else vo; o = tam([list(map(tuple, a)) for a in (q[:thua] if thua else q)], day, bo, m, **d); M = {'z': Matrix.Rotation(-math.pi / 2, 4, 'X'), 'y': Matrix.Identity(4), 'x': Matrix.Rotation(math.pi / 2, 4, 'Z')}[t]; o.data.transform(M)
    c = V((0, 0, 0)); c['xyz'.index(t)] = gt + (day / 2 if am else -day / 2); o.data.transform(Matrix.Translation(c)); o.data.update(); return o
def _tim_vong(s, uv, r=.5, z=0., tam_=(0, 0)):
    """vòng tròn quanh trục z (bán kính, cao) có hình chiếu đi qua các điểm ảnh uv"""
    from scipy.optimize import least_squares
    uv = np.array(uv, float); f = lambda x: Elip.khop(s.anh(vong_tron(math.exp(x[0]), x[1], 48, c=tam_))).lech(uv[:11]); q = least_squares(f, [math.log(r), z], loss='soft_l1', f_scale=2); return math.exp(q.x[0]), float(q.x[1]), float(np.abs(f(q.x)).mean())
Vat.tim_vong = _tim_vong
def phong(v, vung_, day, m=None, y=0., mu=.5, sau=1., n=220, cao=None, mem=True, noi_=0, goc=None, **d):
    """khối phồng từ đường bao trên ảnh: vùng (đa giác/mặt nạ 1024) -> mặt trước, mặt sau cong mềm, dày nhất 'day' mỗi phía (mu .5: tròn như quả; nhỏ hơn: mặt phẳng hơn, mép tròn hơn). y: độ sâu mặt giữa theo vật nhìn thẳng (dùng với v = L.nam()). cao(u, v): cộng thêm chỗ lồi lõm (đơn vị vật) theo toạ độ ảnh; mem: đa giác ít điểm được làm cong mềm; noi_: nới đường bao ra mấy px"""
    import scipy.sparse as sps; from scipy.sparse.linalg import spsolve; from scipy.spatial import Delaunay; from shapely.geometry import Polygon, Point; import shapely
    q = max(vien_anh(vung(vung_), 60, 1.5, .25), key=len) if not (isinstance(vung_, (list, tuple)) or (isinstance(vung_, np.ndarray) and vung_.shape[-1] == 2)) else (cong(vung_, 6, True) if mem and len(vung_) < 60 else np.array(vung_, float)); g = Polygon(q).buffer(0).buffer(noi_); g = max(g.geoms, key=lambda a: a.area) if g.geom_type == 'MultiPolygon' else g; x0, y0, x1, y1 = g.bounds; h = max(x1 - x0, y1 - y0) / n; X, Y = np.arange(x0 - 2 * h, x1 + 2 * h, h), np.arange(y0 - 2 * h, y1 + 2 * h, h); gx, gy = np.meshgrid(X, Y); M = shapely.contains_xy(g, gx, gy)
    id_ = -np.ones(M.shape, int); id_[M] = np.arange(M.sum()); N = M.sum(); I, J, V_ = [], [], []; yy, xx = np.where(M); dg = np.full(N, 4.)
    for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0)): k = id_[yy + dy, xx + dx]; ok = k >= 0; I.append(np.arange(N)[ok]); J.append(k[ok]); V_.append(-np.ones(ok.sum()))
    A = sps.csr_matrix((np.r_[np.concatenate(V_), dg], (np.r_[np.concatenate(I), np.arange(N)], np.r_[np.concatenate(J), np.arange(N)])), shape=(N, N)); u = np.zeros(M.shape); u[M] = spsolve(A.tocsc(), np.ones(N)); u /= u.max()
    L_ = g.exterior.length; B = [np.array([g.exterior.interpolate(t).coords[0] for t in np.linspace(0, L_, int(L_ / (h * 1.1)), endpoint=False)])]
    for e in (.12, .4, .9, 1.7): 
        k = g.buffer(-e * h)
        for p in getattr(k, 'geoms', [k]):
            if not p.is_empty: B.append(np.array([p.exterior.interpolate(t).coords[0] for t in np.linspace(0, p.exterior.length, max(8, int(p.exterior.length / (h * 1.1))), endpoint=False)]))
    trong = shapely.contains_xy(g.buffer(-2.4 * h), gx, gy); P = np.vstack([*B, np.c_[gx[trong], gy[trong]]]); nb = len(B[0]); T = Delaunay(P).simplices; c = P[T].mean(1); T = T[shapely.contains_xy(g, c[:, 0], c[:, 1])]
    # độ cao: gần mép dùng khoảng cách để mép tròn đều
    from scipy.ndimage import map_coordinates; f = lambda p: np.maximum(map_coordinates(u, [(p[:, 1] - Y[0]) / h, (p[:, 0] - X[0]) / h], order=1), 0); H_ = f(P); dm = shapely.distance(g.exterior, shapely.points(P)); s2 = dm < 2.2 * h; trongP = P[s2]
    if s2.any(): k = 3 * h; c0 = np.array([shapely.ops.nearest_points(g.exterior, Point(p))[0].coords[0] for p in trongP]) if hasattr(shapely, 'ops') else trongP; dv = trongP - c0; ln = np.linalg.norm(dv, axis=1, keepdims=True); w = np.where(ln > 1e-6, dv / np.maximum(ln, 1e-9), 0); H_[s2] = np.where(ln[:, 0] > 1e-6, f(c0 + w * k) * dm[s2] / k, 0)
    H_[:nb] = 0; Z = H_ ** mu * day; W = v.tren(P, y=y); n_ = len(P); F = W.copy(); F[:, 1] = y - Z - (np.array([cao(*p) for p in P]) * np.minimum(1, H_ * 8) if cao else 0); G = W.copy(); G[:, 1] = y + Z * sau; F, G = v.dat_uv(F, P), v.dat_uv(G, P); a, b, c = T.T; e1, e2 = P[b] - P[a], P[c] - P[a]; sw = e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0] > 0; T[sw] = T[sw][:, ::-1]; r = np.arange(n_) + n_; r[:nb] = np.arange(nb)
    o = luoi(np.vstack([F, G]), [*T.tolist(), *r[T[:, ::-1]].tolist()], m, goc=goc, **d); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[x for x in bm.verts if not x.link_faces], context='VERTS'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); return o
import shapely.ops
def ong(p, r=.05, m=None, kin=False, det=None, canh=28, tren_=(0, 0, 1), muot=0, tron=True, **d):
    """ống qua các điểm; r là số: ống đều (đầu tròn). r là danh sách (cùng số điểm): ống to nhỏ, đầu khép kín; det: danh sách độ dẹt theo hướng 'tren_' (1: tròn); muot: làm mượt đường và bán kính"""
    if np.ndim(r) == 0 and det is None: return K.ong(p, r, m, kin, tron=tron, **({'muot': muot} if muot else {}), **d)
    P = np.array(p, float); R_ = np.full(len(P), float(r)) if np.ndim(r) == 0 else np.array(r, float); D_ = np.ones(len(P)) if det is None else np.full(len(P), float(det)) if np.ndim(det) == 0 else np.array(det, float)
    if muot: from scipy.interpolate import PchipInterpolator as _P; c = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; u = np.linspace(0, c[-1], (len(P) - 1) * muot + 1); Q = cong(P, muot, kin); q_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]; P = np.stack([np.interp(u / u[-1], q_ / q_[-1], Q[:, k]) for k in range(3)], 1); R_, D_ = _P(c, R_)(u), _P(c, D_)(u)
    T = np.gradient(P, axis=0) if not kin else np.roll(P, -1, 0) - np.roll(P, 1, 0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-12; n0 = np.array(tren_, float); n0 = n0 if abs(n0 @ T[0]) < .97 else np.array([1., 0, 0]); N = []
    for t_ in T: n0 = n0 - t_ * (n0 @ t_); n0 /= np.linalg.norm(n0); N.append(n0)
    N = np.array(N); B = np.cross(T, N); a = np.linspace(0, 2 * math.pi, canh, endpoint=False); X = P[:, None] + N[:, None] * (np.sin(a)[None] * (R_ * D_)[:, None])[..., None] + B[:, None] * (np.cos(a)[None] * R_[:, None])[..., None]; n = len(P); f = [(i * canh + j, i * canh + (j + 1) % canh, ((i + 1) % n) * canh + (j + 1) % canh, ((i + 1) % n) * canh + j) for i in range(n if kin else n - 1) for j in range(canh)]
    if not kin: f += [tuple(range(canh))[::-1], tuple((n - 1) * canh + j for j in range(canh))]
    o = luoi(X.reshape(-1, 3), f, m, **d); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth(); return o
def cham(m, co=16, r=.09, ti_le=.4, sang=1.8, keo=(1, 1, 1), lech=.6, loang_=0, mem=.35):
    """rắc chấm lên màu gốc (nhân sáng 'sang' lần): giọt sương, đốm vỏ quả. co: mật độ; r: cỡ chấm so với ô; ti_le: phần ô có chấm; loang_: chấm mọc theo mảng"""
    t = m.node_tree; b = t.nodes['Principled BSDF']; i = b.inputs['Base Color']; tc = _n(m, 'ShaderNodeTexCoord'); mp = _n(m, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = keo; vo = _n(m, 'ShaderNodeTexVoronoi', feature='F1'); vo.inputs['Scale'].default_value = co; vo.inputs['Randomness'].default_value = 1; t.links.new(tc.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], vo.inputs['Vector']); sx = _n(m, 'ShaderNodeSeparateColor'); t.links.new(vo.outputs['Color'], sx.inputs[0])
    M = lambda op, a, b_=None, c=None: _toan(m, op, a, b_, c); r_ = M('MULTIPLY', M('ADD', M('MULTIPLY', sx.outputs[1], lech), 1 - lech), r); d = M('SUBTRACT', 1., M('DIVIDE', vo.outputs['Distance'], r_)); d = M('MINIMUM', 1., M('MAXIMUM', 0., M('DIVIDE', d, mem))); co_ = M('LESS_THAN', sx.outputs[0], ti_le); k = M('MULTIPLY', d, co_)
    if loang_: no = _n(m, 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = loang_; t.links.new(tc.outputs['Object'], no.inputs['Vector']); k = M('MULTIPLY', k, M('MINIMUM', 1., M('MAXIMUM', 0., M('MULTIPLY', M('SUBTRACT', no.outputs[0], .42), 6.))))
    x = _n(m, 'ShaderNodeMix', data_type='RGBA'); x.clamp_result = False; g = tuple(i.default_value); t.links.new(k, x.inputs[0]); x.inputs[6].default_value = g; x.inputs[7].default_value = (*[a * sang for a in g[:3]], 1)
    if i.is_linked: l = i.links[0].from_socket; t.links.new(l, x.inputs[6]); y = _n(m, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); y.clamp_result = False; y.inputs[0].default_value = 1; t.links.new(l, y.inputs[6]); y.inputs[7].default_value = (sang,) * 3 + (1,); t.links.new(y.outputs[2], x.inputs[7])
    t.links.new(x.outputs[2], i); return m
def _toan(m, op, a, b=None, c=None):
    n = _n(m, 'ShaderNodeMath', operation=op)
    for k, x in enumerate((a, b, c)):
        if x is None: continue
        if isinstance(x, (int, float)): n.inputs[k].default_value = x
        else: m.node_tree.links.new(x, n.inputs[k])
    return n.outputs[0]
def mui(pr, n, sau, m=None, pha=0, seg=240, bo=0, dang=1., day=True, dinh=True, goc=None, **d):
    """khối tiện có múi: pr = [(bán kính, cao, độ sâu múi 0..1)] từ dưới lên; n: số múi; sau: độ lõm rãnh; dang>1: rãnh nhọn, múi tròn; pha: góc (độ) của một rãnh"""
    q = np.array(bo_goc([np.array(p, float) for p in pr], bo, 6)) if bo else np.array(pr, float); a = np.arange(seg) / seg * 2 * math.pi; c = np.abs(np.cos((a - math.radians(pha)) * n / 2)) ** dang; return loft([[(r * (1 - sau * k * c_) * math.cos(t), r * (1 - sau * k * c_) * math.sin(t), z) for t, c_ in zip(a, c)] for r, z, k in q], m, day, dinh, goc, **d)
def det(c='#808080', o=.018, sau=.004, nham=.8, xoay=0, truc='XZ', dam=.75, **k):
    """vải dệt trơn: sợi ngang dọc đan nhau, bước o (đơn vị vật) trên hai trục 'truc' của vật; dam: màu khe tối"""
    m = chat(c, nham, 0, Sheen_Weight=.15, **k); t = m.node_tree; b = t.nodes['Principled BSDF']; tc = _n(m, 'ShaderNodeTexCoord'); mp = _n(m, 'ShaderNodeMapping'); mp.inputs['Rotation'].default_value['XYZ'.index(({'X', 'Y', 'Z'} - set(truc)).pop())] = math.radians(xoay); mp.inputs['Scale'].default_value = (1 / o,) * 3; sx = _n(m, 'ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], sx.inputs[0]); u, v = sx.outputs['XYZ'.index(truc[0])], sx.outputs['XYZ'.index(truc[1])]; M = lambda op, a, b_=None: _toan(m, op, a, b_)
    pa = M('FLOORED_MODULO', M('ADD', M('FLOOR', u), M('FLOOR', v)), 2.); su, sv = [M('ABSOLUTE', M('SINE', M('MULTIPLY', x, math.pi))) for x in (u, v)]; h = M('ADD', M('MULTIPLY', pa, M('MULTIPLY', M('POWER', su, .5), M('ADD', .55, M('MULTIPLY', sv, .45)))), M('MULTIPLY', M('SUBTRACT', 1., pa), M('MULTIPLY', M('POWER', sv, .5), M('ADD', .55, M('MULTIPLY', su, .45)))))
    bu = _n(m, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = .9; bu.inputs['Distance'].default_value = sau; t.links.new(h, bu.inputs['Height']); t.links.new(bu.outputs[0], b.inputs['Normal']); x = _n(m, 'ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); x.inputs[0].default_value = 1; x.inputs[6].default_value = mau(c); t.links.new(M('ADD', 1 - dam, M('MULTIPLY', M('MINIMUM', 1., M('MULTIPLY', h, 1.6)), dam)), x.inputs[7]); t.links.new(x.outputs[2], b.inputs['Base Color']); return m

# ---------- chi tiết dùng chung ----------
def mong(c='#ffffff', vien='#6a6a70', ro=.75, mu=3.2, mo=0., nham=.03, boi=1., tam_=None, sang=0., mo_sau=0., ten='mong'):
    """vỏ mỏng trong suốt (thuỷ tinh, nhựa trong, bong bóng): nhìn thẳng thì xuyên qua, nhìn xiên thì đặc và sẫm dần; không khúc xạ nên ít hạt, ảnh giữ đúng độ trong. c: màu nhuộm khi nhìn xuyên; vien, ro, mu: màu, độ đặc, độ mảnh của mép (mu lớn: mép mảnh); mo: độ đục đều cả mặt; mo_sau: độ đục riêng của nửa vỏ phía sau (không che thứ bên trong); tam_: màu lớp đục ở giữa (mặc định bằng vien); boi: độ mạnh ánh bóng; sang: tự sáng thêm"""
    m = bpy.data.materials.new(ten); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = _n(m, 'ShaderNodeOutputMaterial'); lw = _n(m, 'ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; f = lw.outputs['Facing']; M = lambda op, a, b=None: _toan(m, op, a, b); r = M('MINIMUM', 1., M('ADD', M('ADD', mo, M('MULTIPLY', _n(m, 'ShaderNodeNewGeometry').outputs['Backfacing'], mo_sau)), M('MULTIPLY', M('POWER', f, mu), ro))); fr = M('MINIMUM', 1., M('MULTIPLY', M('ADD', .04, M('MULTIPLY', M('POWER', f, 5.), .8)), boi))
    tr, df, gl, m1, m2 = (_n(m, 'ShaderNode' + k) for k in ('BsdfTransparent', 'BsdfDiffuse', 'BsdfGlossy', 'MixShader', 'MixShader')); tr.inputs[0].default_value = mau(c); df.inputs[0].default_value = mau(vien); gl.inputs['Roughness'].default_value = nham; L_ = t.links.new; L_(r, m1.inputs[0]); L_(tr.outputs[0], m1.inputs[1]); L_(df.outputs[0], m1.inputs[2]); L_(fr, m2.inputs[0]); L_(m1.outputs[0], m2.inputs[1]); L_(gl.outputs[0], m2.inputs[2]); L_(m2.outputs[0], o.inputs[0])
    if tam_: x = _n(m, 'ShaderNodeMix', data_type='RGBA'); x.inputs[6].default_value = mau(tam_); x.inputs[7].default_value = mau(vien); L_(M('POWER', f, 1.6), x.inputs[0]); L_(x.outputs[2], df.inputs[0])
    if sang: em = _n(m, 'ShaderNodeEmission'); ad = _n(m, 'ShaderNodeAddShader'); em.inputs[0].default_value = mau(tam_ or vien); em.inputs[1].default_value = sang; L_(df.outputs[0], ad.inputs[0]); L_(em.outputs[0], ad.inputs[1]); L_(ad.outputs[0], m1.inputs[2])
    return m
def da_sao4(R=1., eo=.32, tu=.05, xoay=0, n=14):
    """đa giác sao 4 cánh cạnh lõm (shapely); eo: độ thắt, tu: độ tù của đầu cánh (theo R)"""
    from shapely.geometry import Polygon; q = []
    for k in range(4):
        a, b = math.radians(90 * k + xoay), math.radians(90 * k + 90 + xoay); A, B = np.array([math.cos(a), math.sin(a)]), np.array([math.cos(b), math.sin(b)]); C_ = (A + B) * eo * .5
        q += [tuple(R * ((1 - t) ** 2 * A + 2 * t * (1 - t) * C_ + t * t * B)) for t in np.linspace(0, 1, n, endpoint=False)]
    g = Polygon(q)
    if tu: import shapely.affinity as af; g = g.buffer(-tu * R * .6).buffer(tu * R * .6, 6); k = R / max(abs(b) for b in g.bounds) if xoay % 90 == 0 else 1; g = af.scale(g, k, k, origin=(0, 0))
    return g
def sao4(R=1., day=.3, m=None, eo=.32, tu=.05, lech=0, phong_=.5, **d):
    """sao 4 cánh phồng mềm, nằm trong mặt XZ, dày theo Y"""
    g = da_sao4(R, eo, tu, lech); return khoi(g, day, day * phong_, m, buoc=R * .035, **d)
def cau_ai(vi, r, sao='#8095f0', vo='#f4f5ff', vien='#b9c2ff', xoay=(0, 0, 0), ro=.55, mu=2.2, mo=.10, co=.73, m_sao=None, day=.30, **k):
    """quả cầu AI: vỏ mờ xanh tím nhạt, trong có sao 4 cánh phồng (co: cỡ sao so với bán kính; sao=None: chỉ có vỏ)"""
    ra = [cau(r, mong(vo, vien, ro, mu, mo, **{**dict(nham=.2, tam_='#ffffff', sang=.3, mo_sau=.62), **k}), vi=tuple(vi))]
    if sao: ra.append(sao4(r * co, r * day, m_sao or nhua(sao, .4, 0), eo=.2, tu=.03, vi=tuple(vi), xoay=tuple(xoay)))
    return ra
def rac_kim(ds, n=400, co=.012, m=None, ho=.004, hat=1, huong=None):
    """rắc vảy kim tuyến phẳng lên (ngay dưới) bề mặt các khối"""
    rs = np.random.RandomState(hat); ds = ds if isinstance(ds, (list, tuple)) else [ds]; vs, fs = [], []; T = []
    for o in ds:
        me = o.data; me.calc_loop_triangles(); a = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', a); M = np.array(o.matrix_local); a = a.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; q = np.empty(len(me.loop_triangles) * 3, int); me.loop_triangles.foreach_get('vertices', q); T.append(a[q.reshape(-1, 3)])
    T = np.vstack(T); N = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); S_ = np.linalg.norm(N, axis=1); N = N / np.maximum(S_[:, None], 1e-12); w = S_ * ((N @ (np.array(huong, float) / np.linalg.norm(huong)) > .5) if huong is not None else 1); i = rs.choice(len(T), n, p=w / w.sum()); b = rs.dirichlet((1, 1, 1), n); P = (T[i] * b[..., None]).sum(1) - N[i] * ho
    for p, nn in zip(P, N[i]):
        nn = nn + rs.normal(0, .45, 3); nn /= np.linalg.norm(nn); u = np.cross(nn, rs.normal(0, 1, 3)); u /= np.linalg.norm(u); v = np.cross(nn, u); s = co * rs.uniform(.5, 1.4); k = len(vs); vs += [tuple(p + s * (u * math.cos(t) + v * math.sin(t))) for t in (0, 1.05, 2.1, 3.14, 4.19, 5.24)]; fs.append(tuple(range(k, k + 6)))
    return luoi(vs, fs, m or kim_loai('#d9b25a', .25), False)
def xich_bi(p, r, m, ho=.35, n=None):
    """dây chuyền bi: chuỗi hạt tròn nối nhau dọc đường p"""
    q = cong(p, 24); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; b = 2 * r + ho * r; k = n or max(2, int(s[-1] / b)); P = [np.array([np.interp(a, s, q[:, i]) for i in range(3)]) for a in np.linspace(0, s[-1], k)]; c = cau(r, m, 20); ds = [c]; c.location = P[0]
    for x in P[1:]: o = c.copy(); S.collection.objects.link(o); o.location = x; ds.append(o)
    ong(p, r * .28, m, muot=16); return ds
def xich(p, m, dai_=.12, rong=.07, r=.014, ho=.72, xoay0=0):
    """dây xích mắt bầu dục, các mắt vuông góc xen kẽ, dọc đường p"""
    q = cong(p, 24); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; k = max(1, int(round(s[-1] / (dai_ * ho)))); ds = []; lay = lambda a: np.array([np.interp(a, s, q[:, i]) for i in range(3)])
    for i in range(k):
        a = (i + .5) / k * s[-1]; c = lay(a); T = lay(min(a + .02, s[-1])) - lay(max(a - .02, 0)); T /= np.linalg.norm(T); u = np.cross(T, [0, 1, 0]); u = u / np.linalg.norm(u) if np.linalg.norm(u) > .1 else np.array([1., 0, 0]); w = np.cross(T, u); f = math.radians(xoay0 + 90 * (i % 2)); e = u * math.cos(f) + w * math.sin(f); g = [c + T * (dai_ / 2 - r) * math.cos(t) * (1 if abs(math.cos(t)) > .5 else 1) + e * (rong / 2 - r) * math.sin(t) for t in np.linspace(0, 2 * math.pi, 14, endpoint=False)]; ds.append(ong([tuple(x) for x in g], r, m, True, muot=4))
    return ds
def day_xoan(p, R, r, m, vong_=20, pha=0):
    """dây xoắn lò xo quấn quanh đường p"""
    q = cong(p, 24); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; n = vong_ * 14; ra = []; e = np.array([0, 1., 0])
    for i in range(n + 1):
        a = i / n * s[-1]; c = np.array([np.interp(a, s, q[:, j]) for j in range(3)]); d = np.array([np.interp(min(a + .01, s[-1]), s, q[:, j]) - np.interp(max(a - .01, 0), s, q[:, j]) for j in range(3)]); d /= np.linalg.norm(d); u = e - d * (e @ d); u /= np.linalg.norm(u); w = np.cross(d, u); f = pha + 2 * math.pi * vong_ * i / n; ra.append(tuple(c + R * (u * math.cos(f) + w * math.sin(f))))
    return ong(ra, r, m, muot=1)

def theo_goc(m, vien, mu=2.2, muc=1.):
    """màu gốc đổi dần theo góc nhìn: nhìn thẳng giữ màu cũ, mép ngả sang 'vien' (thạch, ngọc trai, men, nhung). mu lớn: viền mảnh"""
    t = m.node_tree; b = t.nodes['Principled BSDF']; i = b.inputs['Base Color']; lw = _n(m, 'ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; x = _n(m, 'ShaderNodeMix', data_type='RGBA'); t.links.new(_toan(m, 'MULTIPLY', _toan(m, 'POWER', lw.outputs['Facing'], mu), muc), x.inputs[0]); x.inputs[6].default_value = tuple(i.default_value); x.inputs[7].default_value = mau(vien)
    if i.is_linked: t.links.new(i.links[0].from_socket, x.inputs[6])
    t.links.new(x.outputs[2], i); return m
def chuyen_mau(m, diem, truc='z', muot=True):
    """màu gốc chuyển theo trục của vật: diem = [(toạ độ, '#hex'), ...] tăng dần (ly loang màu, giấy chuyển màu, da nhuộm)"""
    t = m.node_tree; b = t.nodes['Principled BSDF']; tc = _n(m, 'ShaderNodeTexCoord'); sx = _n(m, 'ShaderNodeSeparateXYZ'); t.links.new(tc.outputs['Object'], sx.inputs[0]); mr = _n(m, 'ShaderNodeMapRange'); a, z = diem[0][0], diem[-1][0]; mr.inputs[1].default_value, mr.inputs[2].default_value = a, z; t.links.new(sx.outputs['xyz'.index(truc)], mr.inputs[0]); cr = _n(m, 'ShaderNodeValToRGB'); cr.color_ramp.interpolation = 'B_SPLINE' if muot and len(diem) > 2 else 'EASE' if muot else 'LINEAR'; e = cr.color_ramp.elements; e[0].position, e[1].position = 0, 1; e[0].color, e[1].color = mau(diem[0][1]), mau(diem[-1][1])
    for p_, h in diem[1:-1]: e.new((p_ - a) / (z - a)).color = mau(h)
    t.links.new(mr.outputs[0], cr.inputs[0]); t.links.new(cr.outputs[0], b.inputs['Base Color']); return m

# ---------- vật liệu của các bộ Real ----------
def doi_sau(m, he):
    """màu gốc của kim loại ở lần dội thứ hai trở đi (mẫu tính theo phổ nên lòng vật vàng ra vàng tươi chứ không ngả đỏ): he = hệ số nhân thêm mỗi lần dội"""
    t = m.node_tree; b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'); i = b.inputs['Base Color']; c = tuple(i.default_value); d = t.nodes.new('ShaderNodeLightPath'); x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; r = [s for s in x.inputs if s.type == 'RGBA']; r[0].default_value = (*he, 1); r[1].default_value = c; m['goc'] = [float(q) for q in c[:3]]
    if i.links: t.links.new(i.links[0].from_socket, r[1])
    t.links.new(d.outputs['Is Camera Ray'], x.inputs[0]); t.links.new(next(s for s in x.outputs if s.type == 'RGBA'), i); return m
def vang(nham=float(os.environ.get('VANG', '.39')), c='#ff9630', long=2.5, **k):
    """vàng đánh bóng mờ: màu gốc đo được 1 / .305 / .03; long = độ vàng tươi của ánh sáng dội trong lòng vật (mẫu: 2.5); vật có crôm soi vào vàng thì dùng khoảng 1.5"""
    m = chat(c, nham, 0, ten='vang', Metallic=1., **k); q = float(os.environ.get('PHO', long)); return doi_sau(m, (min(.81 * q, 1), min(.345 * q, 1), .02)) if q else m
def crom(nham=float(os.environ.get('CROM', '.22')), c='#e6e6e6', **k): return chat(c, nham, 0, ten='crom', Metallic=1., **k)
def _bac_mau(m, x, ds):
    """dải màu [(vị trí 0..1, '#hex')...] theo giá trị x"""
    r = _n(m, 'ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(ds): e.new(.5)
    for a, (p, c) in zip(e, ds): a.position, a.color = p, mau(c)
    m.node_tree.links.new(x, r.inputs[0]); return r.outputs[0]
def duong_bo(P, n=6):
    """đường gấp khúc có bo góc: mỗi điểm (x, y) hoặc (x, y, bán kính bo) -> danh sách điểm mịn, dùng làm mặt cắt cho tien/bao"""
    ra = []; N = len(P)
    for i, p in enumerate(P):
        r = p[2] if len(p) > 2 else 0; c = np.array(p[:2], float)
        if not r or i in (0, N - 1): ra.append(tuple(c)); continue
        a, b = np.array(P[i - 1][:2], float) - c, np.array(P[i + 1][:2], float) - c; la, lb = np.linalg.norm(a), np.linalg.norm(b); a, b = a / la, b / lb; g = math.acos(np.clip(a @ b, -1, 1))
        if g > 3.12 or g < .02: ra.append(tuple(c)); continue
        d = min(r / math.tan(g / 2), la * .49, lb * .49); r_ = d * math.tan(g / 2); t_ = (a + b) / np.linalg.norm(a + b); o = c + t_ * (r_ / math.sin(g / 2)); u, v = c + a * d - o, c + b * d - o; go_ = math.pi - g; m = max(2, int(math.ceil(n * go_ / 1.57)))
        for k in range(m + 1): f = k / m; w = u * math.sin((1 - f) * go_) + v * math.sin(f * go_); ra.append(tuple(o + w / math.sin(go_)))
    return ra
def go(mau_, co=1.2, k=7., keo=(1, 1, .4), meo=.7, nham=.42, phu=0., phu_nham=.2, soi=.3, vien_=.45, lech=(0, 0, 0), xoay=(0, 0, 0), rang=.05, soi_co=(70, 70, 5), sau=0., ten='go', **kw):
    """gỗ vân xoáy như đường đồng mức. mau_: các màu từ tối tới sáng; co: cỡ vân (lớn: vân nhỏ); k: số vòng vân; keo: nén vân theo từng trục (trục thớ để số nhỏ);
    meo: độ xoắn; soi: thớ mịn dọc trục z; vien_: độ đậm của đường viền vân; phu: lớp sơn bóng; lech: đổi chỗ vân"""
    m = chat(mau_[0], nham, 0, ten=ten, **{'Coat_Weight': phu, 'Coat_Roughness': phu_nham, **kw}); t = m.node_tree; b = t.nodes['Principled BSDF']; L_ = t.links.new; tc = _n(m, 'ShaderNodeTexCoord'); mp0 = _n(m, 'ShaderNodeMapping'); mp0.inputs['Rotation'].default_value = [math.radians(a) for a in xoay]; L_(tc.outputs['Object'], mp0.inputs[0])
    mp = _n(m, 'ShaderNodeMapping'); mp.inputs['Scale'].default_value = [co * a for a in keo]; mp.inputs['Location'].default_value = lech; L_(mp0.outputs[0], mp.inputs[0])
    no = _n(m, 'ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 1.; no.inputs['Detail'].default_value = 1.6; no.inputs['Roughness'].default_value = .42; no.inputs['Distortion'].default_value = meo; L_(mp.outputs[0], no.inputs['Vector'])
    ms = _n(m, 'ShaderNodeMapping'); ms.inputs['Scale'].default_value = soi_co; L_(mp0.outputs[0], ms.inputs[0]); ns = _n(m, 'ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 1.; ns.inputs['Detail'].default_value = 2.; L_(ms.outputs[0], ns.inputs['Vector']); th = _toan(m, 'SUBTRACT', ns.outputs[0], .5)
    w = _toan(m, 'MULTIPLY', no.outputs[0], k); w = _toan(m, 'ADD', w, _toan(m, 'MULTIPLY', th, rang * 2)); fr = _toan(m, 'FRACT', w)
    n1 = _n(m, 'ShaderNodeTexNoise', noise_dimensions='1D'); n1.inputs['Scale'].default_value = 1.; n1.inputs['Detail'].default_value = 3.; n1.inputs['Roughness'].default_value = .6; L_(_toan(m, 'MULTIPLY', w, 1.7), n1.inputs['W']); n1 = _toan(m, 'MULTIPLY', _toan(m, 'SUBTRACT', n1.outputs[0], .5), 1.9)
    v = _toan(m, 'ADD', _toan(m, 'ADD', n1, _toan(m, 'MULTIPLY', _toan(m, 'SUBTRACT', fr, .5), -.35)), .5); v = _toan(m, 'ADD', v, _toan(m, 'MULTIPLY', th, soi * 2)); n = len(mau_); c = _bac_mau(m, v, [(.08 + .84 * i / max(n - 1, 1), h) for i, h in enumerate(mau_)])
    d = _toan(m, 'POWER', fr, 7.); n2 = _n(m, 'ShaderNodeTexNoise', noise_dimensions='1D'); n2.inputs['Scale'].default_value = .63; n2.inputs['Detail'].default_value = 0.; L_(w, n2.inputs['W']); d = _toan(m, 'MULTIPLY', d, _toan(m, 'MULTIPLY', n2.outputs[0], vien_ * 2)); x = _n(m, 'ShaderNodeMix', data_type='RGBA'); x.clamp_factor = True; L_(d, x.inputs[0]); L_(c, x.inputs[6]); x.inputs[7].default_value = mau(mau_[0]); L_(x.outputs[2], b.inputs['Base Color'])
    if sau: bu = _n(m, 'ShaderNodeBump'); bu.inputs['Strength'].default_value = .5; bu.inputs['Distance'].default_value = sau; L_(v, bu.inputs['Height']); L_(bu.outputs[0], b.inputs['Normal'])
    return m
def go_sang(**k): return go(('#b9803f', '#d8a765', '#e9c68c', '#f3dcae'), **{'co': 1.6, 'soi': .25, **k})
def go_nau(**k): return go(('#2c0f07', '#5b2411', '#7f3c1c', '#a86538'), **{'co': 1.2, 'soi': .35, 'nham': .38, **k})
def go_do(**k): return go(('#7d0d12', '#b3161d', '#cf2328', '#d8343a'), **{'co': 1.1, 'soi': .12, 'nham': .42, 'k': 9., **k})
