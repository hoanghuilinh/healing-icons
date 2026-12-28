"""Khớp hình 3D với ảnh mẫu: từ vài mốc (điểm trên vật, chỗ của nó trên ảnh 1024) suy ra góc máy, tư thế và kích thước.
Mốc trên ảnh có thể là: điểm (u, v); đường thẳng canh(p, q); elip(các điểm). Trục như bộ dụng cụ: X phải, Z lên, máy ảnh ở (0, -d, 0) nhìn theo +Y."""
import math, os
from types import SimpleNamespace as NS
import numpy as np
from scipy.optimize import least_squares
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.spatial.transform import Rotation as R

D = (__import__('os').environ.get('HOC', './') + '')
def tai_mau(ten):
    """ảnh mẫu 2048 vuông (RGBA) và tỉ lệ cắt so với khung gốc. Tên bộ mới: <bộ>.<kiểu>.<tên>"""
    from PIL import Image; import json
    if ten.count('.') == 2:
        c = json.load(open(D + 'goc/mau/_cat.json'))[ten]; f = f'{D}mau2/{ten}.png'
        if os.path.exists(f): return Image.open(f).convert('RGBA'), c
        im = Image.open(D + 'z2/' + ten.replace('.', '/') + '.png').convert('RGBA'); n = im.width; s = c * n; a = (n - s) / 2; return im.crop((round(a), round(a), round(a + s), round(a + s))).resize((2048, 2048), Image.LANCZOS), c
    im = Image.open(f'{D}z1/mau/3D style/{ten}.png').convert('RGBA'); w, h = im.size; n = max(w, h); q = Image.new('RGBA', (n, n), (0, 0, 0, 0)); q.paste(im, ((n - w) // 2, (n - h) // 2)); return (q if n == 2048 else q.resize((2048, 2048), Image.LANCZOS)), 1.
class Anh:
    """ảnh mẫu: .m (n, n, 4) cỡ gốc 0..1; toạ độ dùng chung là khung 1024"""
    def __init__(s, ten):
        q, s.cat = tai_mau(ten)
        s.ten, s.im = ten, q; s.m = np.asarray(q).astype(np.float32) / 255; a = s.m[..., 3:]; s.t = s.m[..., :3] * a + (1 - a) * np.array([1, 1, 1], np.float32)
        g = [gaussian_filter(np.where(a[..., 0] > .5, s.m[..., i], -.35), 1.6) for i in range(3)]; s.gx, s.gy = (np.stack([np.gradient(x, axis=k) for x in g]) for k in (1, 0))
    def canh(s, p, q, r=10, n=60, le=.06):
        """đường thẳng khít mép màu gần đoạn p-q (toạ độ 1024)"""
        p, q = np.array(p, float), np.array(q, float); t = (q - p) / np.linalg.norm(q - p); m = np.array([-t[1], t[0]]); a = np.linspace(le, 1 - le, n); o = np.linspace(-r, r, int(r * 8) + 1); P = p + (q - p) * a[:, None]
        X = (P[:, None] + o[None, :, None] * m) * 2; G = np.sqrt(sum(((map_coordinates(s.gx[i], [X[..., 1], X[..., 0]], order=1) * m[0] + map_coordinates(s.gy[i], [X[..., 1], X[..., 0]], order=1) * m[1])) ** 2 for i in range(3))); G = G * np.exp(-(o / (r * .8)) ** 2)
        k = G.argmax(1); d, w = o[k], G.max(1); b = np.array([0., 0.]); W = w * (w > np.median(w) * .35)
        for _ in range(12):
            A = np.c_[np.ones(n), a - .5]; Q = A * W[:, None]; b = np.linalg.lstsq(Q.T @ A + 1e-9 * np.eye(2), Q.T @ d, rcond=None)[0]; e = np.abs(d - A @ b); W = w * (w > np.median(w) * .35) / (1 + (e / .8) ** 2)
        f = lambda x: p + (q - p) * x + m * (b[0] + b[1] * (x - .5)); return Duong(f(0.), f(1.), float((np.abs(d - np.c_[np.ones(n), a - .5] @ b) < 1.2).mean()))
    def mep(s, p, huong, r=10):
        """điểm mép màu mạnh nhất gần p theo hướng cho trước"""
        p = np.array(p, float); m = np.array(huong, float); m /= np.linalg.norm(m); o = np.linspace(-r, r, int(r * 8) + 1); X = (p + o[:, None] * m) * 2; G = np.sqrt(sum((map_coordinates(s.gx[i], [X[:, 1], X[:, 0]], order=1) * m[0] + map_coordinates(s.gy[i], [X[:, 1], X[:, 0]], order=1) * m[1]) ** 2 for i in range(3))) * np.exp(-(o / (r * .8)) ** 2); return p + o[G.argmax()] * m
    def elip(s, ds, r=8, tinh=True):
        """elip khít các điểm (khung 1024); tinh: kéo từng điểm vào mép màu gần nhất rồi khớp lại với nhiều điểm hơn"""
        e = Elip.khop(ds)
        if tinh:
            for lan in range(2):
                a = np.linspace(0, 2 * math.pi, 90, endpoint=False); P = e.diem(a); N = P - e.c; k0 = [i for i in range(90) if min(np.linalg.norm(P[i] - np.array(q)) for q in ds) < max(e.a, e.b) * .35]
                if len(k0) < 8: break
                Q = np.array([s.mep(P[i], N[i], r) for i in k0]); d = np.linalg.norm(Q - P[k0], axis=1); Q = Q[d <= np.percentile(d, 70) + .5]; e = Elip.khop(np.vstack([Q, np.array(ds, float)]) if lan == 0 else Q)
        return e
    def cung(s, ds, r=6, n=0):
        """đường cong bất kỳ qua các điểm (khung 1024), mỗi điểm được kéo vào mép màu gần nhất theo pháp tuyến; r=0: giữ nguyên"""
        P = np.array(ds, float)
        if n: c = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; u = np.linspace(0, c[-1], n); P = np.c_[np.interp(u, c, P[:, 0]), np.interp(u, c, P[:, 1])]
        if r: T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9; P = np.array([s.mep(p, (-t_[1], t_[0]), r) for p, t_ in zip(P, T)])
        return Cung(P)
class Cung:
    """các điểm ảnh phải nằm trên đường cong chiếu của vật (điểm vật cho theo thứ tự, càng dày càng tốt)"""
    def __init__(s, P): s.P = np.array(P, float)
    def lech(s, uv):
        a, b = uv[:-1], uv[1:]; ab = b - a; L2 = (ab ** 2).sum(1) + 1e-9; x = np.clip(((s.P[:, None] - a) * ab).sum(-1) / L2, 0, 1); q = a + x[..., None] * ab; d = np.linalg.norm(s.P[:, None] - q, axis=-1); i = d.argmin(1); r = np.arange(len(s.P)); n = np.c_[-ab[i, 1], ab[i, 0]] / np.sqrt(L2[i])[:, None]; e = ((s.P - q[r, i]) * n).sum(1); doc = np.sqrt(np.maximum(d[r, i] ** 2 - e ** 2, 0)); return np.copysign(np.hypot(e, .15 * doc), e)   # đích dài hơn đường cong của vật: chỉ phạt nhẹ phần thừa ở hai đầu
    def __repr__(s): return f'cung {len(s.P)} điểm'
class Duong:
    def __init__(s, a, b, tin=1.): s.a, s.b, s.tin = np.array(a, float), np.array(b, float), tin; t = (s.b - s.a) / np.linalg.norm(s.b - s.a); s.n = np.array([-t[1], t[0]])
    def lech(s, uv): return (uv - s.a) @ s.n
    def __repr__(s): return f'[{s.a.round(1).tolist()} {s.b.round(1).tolist()} tin {s.tin:.2f}]'
def giao(p, q):
    A = np.array([p.n, q.n]); return np.linalg.solve(A, [p.n @ p.a, q.n @ q.a])
class Elip:
    def __init__(s, c, a, b, g): s.c, s.a, s.b, s.g = np.array(c, float), a, b, g
    @staticmethod
    def khop(ds):
        P = np.array(ds, float); m0 = P.mean(0); k = np.abs(P - m0).max(); x, y = ((P - m0) / k).T; D1, D2 = np.c_[x * x, x * y, y * y], np.c_[x, y, np.ones(len(x))]; S1, S2, S3 = D1.T @ D1, D1.T @ D2, D2.T @ D2
        T = -np.linalg.solve(S3 + 1e-12 * np.eye(3), S2.T); M = S1 + S2 @ T; M = np.array([M[2] / 2, -M[1], M[0] / 2]); _, v = np.linalg.eig(M); v = np.real(v); c = 4 * v[0] * v[2] - v[1] ** 2; a1 = v[:, int(np.argmax(np.where(c > 0, 1, -1e9) * 1.0 + 0 * c))]; A, B, C, D_, E, F = np.r_[a1, T @ a1]
        q = B * B - 4 * A * C; xc, yc = (2 * C * D_ - B * E) / q, (2 * A * E - B * D_) / q; F0 = A * xc * xc + B * xc * yc + C * yc * yc + D_ * xc + E * yc + F; w, V_ = np.linalg.eigh(np.array([[A, B / 2], [B / 2, C]])); r = np.sqrt(np.abs(-F0 / w)); g = math.atan2(V_[1, 0], V_[0, 0]); return Elip((xc * k + m0[0], yc * k + m0[1]), r[0] * k, r[1] * k, g)
    def diem(s, t): x, y = s.a * np.cos(t), s.b * np.sin(t); c, d = math.cos(s.g), math.sin(s.g); return s.c + np.c_[x * c - y * d, x * d + y * c]
    def lech(s, uv):
        uv = np.atleast_2d(uv)
        if len(uv) >= 12:   # cả vòng tròn: so độ vươn theo 12 hướng (không bị nghiệm vòng tí hon)
            n = len(uv); a = np.arange(n) / n * 2 * math.pi; c = uv.mean(0); A, B = 2 / n * (uv * np.cos(a)[:, None]).sum(0), 2 / n * (uv * np.sin(a)[:, None]).sum(0); f = np.arange(12) / 12 * 2 * math.pi; N = np.c_[np.cos(f), np.sin(f)]; g = f - s.g
            return N @ (c - s.c) + np.hypot(N @ A, N @ B) - np.hypot(s.a * np.cos(g), s.b * np.sin(g))
        p = uv - s.c; c, d = math.cos(s.g), math.sin(s.g); x, y = p[:, 0] * c + p[:, 1] * d, -p[:, 0] * d + p[:, 1] * c; f = (x / s.a) ** 2 + (y / s.b) ** 2 - 1; g = 2 * np.hypot(x / s.a ** 2, y / s.b ** 2); return f / np.maximum(g, 1e-6)
    def __repr__(s): return f'(tâm {s.c.round(1).tolist()} bán trục {s.a:.1f} {s.b:.1f} góc {math.degrees(s.g):.1f})'

def goc_xoay(quay=0, ngua=0, nghieng=0):
    return R.from_euler('y', nghieng, degrees=True) * R.from_euler('x', ngua, degrees=True) * R.from_euler('z', quay, degrees=True)
def chieu(P, d, fov):
    P = np.atleast_2d(P); k = 1 / math.tan(fov / 2); y = P[:, 1] + d
    return np.c_[512 + 512 * k * P[:, 0] / y, 512 - 512 * k * P[:, 2] / y]
def vong_tron(r, z=0, n=24, truc='z', c=(0, 0)):
    a = np.arange(n) / n * 2 * math.pi; x, y = r * np.cos(a) + c[0], r * np.sin(a) + c[1]; o = np.full(n, float(z)); return np.c_[{'z': (x, y, o), 'y': (x, o, y), 'x': (o, x, y)}[truc]]
def giai(diem, kt=None, giu=(), gan=(0, 0, 0), vi=(0, 0, 0), may=None, fov=25., d=5.2, do_fov=5., do_kt=.35, ten='', noi=True, thu=True, long_=3., do_sau=.4):
    """diem: [(k -> (x, y, z) hoặc mảng nhiều điểm | bộ số, đích (u, v) | Duong | Elip[, trọng số])]; kt: kích thước gần đúng (tự chỉnh trừ các tên trong giu).
    gan = (quay, ngửa, nghiêng) gần đúng; may = (d, góc nhìn độ) nếu góc máy đã biết. Trả NS(R, t, k, d, fov, sai)"""
    kt = dict(kt or {}); td = [a for a in kt if a not in giu]; k0 = np.array([kt[a] for a in td], float); nk = len(td); W = [q[2] if len(q) > 2 else 1. for q in diem]
    def vat(k): n = NS(**kt); [setattr(n, a, b) for a, b in zip(td, k)]; return [np.atleast_2d(np.array(q[0](n) if callable(q[0]) else q[0], float)) for q in diem]
    def mo(x):
        if may: return x[:3], x[3:6], may[0], math.radians(may[1]), k0 * np.exp(x[6:])
        return x[:3], np.array([x[3], 0, x[4]]), d * math.exp(x[5]), math.radians(fov * math.exp(x[6])), k0 * np.exp(x[7:])
    def tung(x):
        rv, t, dd, ff, k = mo(x); ra = []; r = R.from_rotvec(rv)
        for (P, q) in zip(vat(k), diem):
            uv = chieu(r.apply(P) + t, dd, ff); z = q[1]; ra.append((uv - np.array(z, float)).ravel() if isinstance(z, (tuple, list, np.ndarray)) else z.lech(uv) * (.5 if len(uv) >= 12 else 1.))
        return ra
    def du(x):
        e = np.concatenate([a * w for a, w in zip(tung(x), W)]); p = x[-nk:] / do_kt if nk else np.zeros(0); q = [x[4] / do_sau] if may else [x[6] * fov / do_fov, x[5] / 1.2]; return np.nan_to_num(np.r_[e, p, q], nan=1e4, posinf=1e4, neginf=-1e4)
    tot = None; dk = np.zeros(nk); x0 = np.r_[np.zeros(3), vi, dk] if may else np.r_[np.zeros(3), vi[0], vi[2], 0, 0, dk]
    for a in ((0, 0, 0), (20, 0, 0), (-20, 0, 0), (0, 18, 0), (0, -18, 0), (0, 0, 14), (0, 0, -14)) if thu else ((0, 0, 0),):
        x = x0.copy(); x[:3] = goc_xoay(gan[0] + a[0], gan[1] + a[1], gan[2] + a[2]).as_rotvec()
        try: s = least_squares(du, x, loss='soft_l1', f_scale=6, max_nfev=400)
        except Exception as ex: continue
        if tot is None or s.cost < tot.cost: tot = s
    if long_ and nk:   # lượt hai: nới lỏng kích thước quanh nghiệm lượt một
        do_kt = do_kt * long_; s = least_squares(du, tot.x, loss='soft_l1', f_scale=6, max_nfev=400); tot = s if s.cost < tot.cost * 1.5 else tot
    rv, t, dd, ff, k = mo(tot.x); n = NS(**kt); [setattr(n, a, float(b)) for a, b in zip(td, k)]; E = [float(np.sqrt((a ** 2).mean() * (2 if a.size == 2 and isinstance(q[1], (tuple, list, np.ndarray)) else 1))) for a, q in zip(tung(tot.x), diem)]
    if noi: print(f"KHỚP {ten}: lệch TB {np.mean(E):.1f} px, xa nhất {max(E):.1f} (mốc {int(np.argmax(E))}); máy cách {dd:.2f}, góc nhìn {math.degrees(ff):.1f}°; vị trí {np.round(t, 2).tolist()}; kt {({a: round(getattr(n, a), 3) for a in kt})}; từng mốc {[round(a, 1) for a in E]}", flush=True)
    return NS(R=R.from_rotvec(rv), t=np.array(t), k=n, d=dd, fov=math.degrees(ff), sai=float(np.mean(E)), e=E)

def giai_doi(moc, kt, gan, may, giu=(), do_kt=.35, ten='', co_gan=None, noi=True, gan_nhau=None):
    """giải cùng lúc nhiều góc nhìn của một vật. moc {goc: [(hàm k -> điểm, đích[, trọng số])]}, may {goc: (d, fov)}, gan {goc: (quay, ngửa, nghiêng)}.
    Trả {goc: NS(R, t, s, k, d, fov)}; s: độ phóng của vật ở góc đó (góc đầu = 1)"""
    G = list(moc); kt = dict(kt); td = [a for a in kt if a not in giu]; k0 = np.array([kt[a] for a in td], float); nk = len(td); chi = lambda q, r_, t_, s_, k_, mq: [_du(m[0](k_, r_, t_, s_, mq) if getattr(m[0], 'tu_the', 0) else chieu(r_.apply(np.atleast_2d(np.array(m[0](k_) if callable(m[0]) else m[0], float)) * s_) + t_, *mq), m[1]) * (m[2] if len(m) > 2 else 1.) for m in q]
    def bo_k(x): n = NS(**kt); [setattr(n, a, float(b * math.exp(c))) for a, b, c in zip(td, k0, x)]; return n
    def mot(g, k_, x0, tu_co=True):   # một góc, kích thước cố định
        mq = (may[g][0], math.radians(may[g][1])); f = lambda x: np.nan_to_num(np.concatenate([*chi(moc[g], R.from_rotvec(x[:3]), np.array([x[3], 0, x[4]]), math.exp(x[5]), k_, mq), [x[5] * (3 if tu_co else 300)]]), nan=1e4, posinf=1e4, neginf=-1e4)
        y0 = least_squares(lambda y: f(np.r_[x0[:3], y]), x0[3:], loss='soft_l1', f_scale=30, max_nfev=12, ftol=1e-3, xtol=1e-3).x; x0 = np.r_[x0[:3], y0]   # tìm chỗ và cỡ trước, rồi mới xoay
        return least_squares(f, x0, loss='soft_l1', f_scale=12, max_nfev=30, ftol=1e-3, xtol=1e-4)
    X = []; kk = bo_k(np.zeros(nk))
    for i, g in enumerate(G):
        tot = None
        for a in ((0, 0, 0), (20, 0, 0), (-20, 0, 0), (0, 15, 0), (0, -15, 0), (0, 0, 14), (0, 0, -14)):
            y = mot(g, kk, np.r_[goc_xoay(*[p + q for p, q in zip(gan[g], a)]).as_rotvec(), *(gan[g][3:5] if len(gan[g]) > 3 else (0, 0)), 0], True)   # gan có thể kèm chỗ xuất phát (x, z)
            if tot is None or y.cost < tot.cost * .98: tot = y
            if tot.cost < 250 * len(moc[g]) and a == (0, 0, 0): break
        X.append(tot.x)
    ng = len(G); x0 = np.r_[np.zeros(nk), np.concatenate(X)]
    def tach_(x): return bo_k(x[:nk]), [x[nk + 6 * i:nk + 6 * i + 6] for i in range(ng)]
    def tung(x):
        k_, V_ = tach_(x); return [chi(moc[g], R.from_rotvec(v[:3]), np.array([v[3], 0, v[4]]), math.exp(v[5]), k_, (may[g][0], math.radians(may[g][1]))) for g, v in zip(G, V_)]
    def du(x, dk): return np.nan_to_num(np.concatenate([*[np.concatenate(a) for a in tung(x)], x[:nk] / dk, [x[nk + 5] * 1e3], [x[nk + 6 * i + 5] * 3 for i in range(1, ng)]]), nan=1e4, posinf=1e4, neginf=-1e4)
    s = least_squares(du, x0, args=(do_kt,), loss='soft_l1', f_scale=8, max_nfev=30, ftol=1e-3, xtol=1e-4); s = least_squares(du, s.x, args=(do_kt * 4,), loss='soft_l1', f_scale=3, max_nfev=60, ftol=1e-4, xtol=1e-5)
    k_, V_ = tach_(s.x); ra = {}
    for g, v, e in zip(G, V_, tung(s.x)):
        E = [float(np.sqrt((a ** 2).mean())) for a in e]; ra[g] = NS(R=R.from_rotvec(v[:3]), t=np.array([v[3], 0, v[4]]), s=math.exp(v[5]), k=k_, d=may[g][0], fov=may[g][1], sai=float(np.mean(E)), e=E)
        if noi: q = R.from_rotvec(v[:3]).as_euler('zxy', degrees=True); print(f"KHỚP {ten} [{g}]: lệch TB {np.mean(E):.1f} px, xa nhất {max(E):.1f} (mốc {int(np.argmax(E))}); vị trí {np.round(v[3:5], 3).tolist()} phóng {math.exp(v[5]):.3f}; từng mốc {[round(a, 1) for a in E]}", flush=True)
    if noi: print('  kích thước', {a: round(float(getattr(k_, a)), 3) for a in kt}, flush=True)
    return ra
def _du(uv, z):
    return (uv - np.array(z, float)).ravel() if isinstance(z, (tuple, list, np.ndarray)) else z.lech(uv) * (.5 if len(uv) >= 12 and isinstance(z, Elip) else 1.)

def vien_tien(prof, ben):
    """mốc 'viền của khối tiện quanh trục z': prof(k) -> [(r, z)...] dày, z tăng dần; ben: 'T' hoặc 'P' (bên trái hoặc phải khi nhìn theo hướng trục z đi lên trong ảnh). Đích là A.vien(...) hoặc A.cung(...)"""
    def f(k, r_, t_, s_, mq):
        q = np.array(prof(k), float); r, z = q[:, 0], q[:, 1]; dz = np.gradient(z); g = np.gradient(r) / np.where(np.abs(dz) < 1e-6, 1e-6, dz); T = r_.apply(np.c_[0 * z, 0 * z, z] * s_) + t_; d = r_.inv().apply(T - np.array([0, -mq[0], 0])); h = np.hypot(d[:, 0], d[:, 1]) + 1e-9; c = g * d[:, 2] / h; ok = np.abs(c) < .999; a0 = np.arctan2(d[:, 1], d[:, 0]); a = np.arccos(np.clip(c, -.999, .999)); ra = []
        for h_ in (1, -1): b = a0 + h_ * a; ra.append(chieu(r_.apply(np.c_[r * np.cos(b), r * np.sin(b), z] * s_) + t_, *mq))
        tr = chieu(T, *mq); tx = np.gradient(tr, axis=0); m = [np.median((tx[:, 0] * (x - tr)[:, 1] - tx[:, 1] * (x - tr)[:, 0])[ok]) if ok.any() else 0 for x in ra]; i = int(np.argmin(m)) if ben == 'T' else int(np.argmax(m)); x = ra[i][ok]; return x if len(x) > 3 else ra[i]
    f.tu_the = True; return f
def bien_muot(nut, n=80):
    """biên dạng mượt qua các nút [(r, z)...] (z tăng dần)"""
    from scipy.interpolate import PchipInterpolator; q = np.array(nut, float); z = np.linspace(q[0, 1], q[-1, 1], n); return np.c_[PchipInterpolator(q[:, 1], q[:, 0])(z), z]
