"""tự tinh chỉnh số đo của một vật cho khớp mẫu ở mọi góc nhìn, máy tự thử, không cần nhìn bằng mắt.
Trong công thức: THAM = dict(tên=(giá trị đầu, bước thử), ...) ở đầu tệp; trong dung(L) gọi p = L.tham(THAM) rồi dùng p.tên
  toi_uu.py <bộ.kiểu.vật> [vong=3] [chi=a,b,c] [vung=basic:x0,y0,x1,y1;alt:...] [co=208] [mau=12]
Cần có bản nháp trước (lấy màu đã giải trong can/). Kết quả ghi vào tham/<bộ>.<vật>.json, lo.py tự đọc. Vùng: toạ độ ảnh 1024."""
import sys, os, json, glob, subprocess, time
import numpy as np
G = (__import__('os').environ.get('HOC', './') + 'goc/')
if sys.argv[1] == '--tho':
    ten, co, spp = sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); sys.argv = ['x', ten]; sys.path.insert(0, G); sys.path.insert(1, G + 'ct'); import io, contextlib, importlib.util, traceback
    os.environ['KHONG_NAN'] = '1'
    from lo import *; import lo as LO
    from scipy.ndimage import gaussian_filter
    sp = importlib.util.spec_from_file_location('ct', f"{G}ct/{ten.split('.')[0]}.{tach_ten(ten.split('.')[2])[0]}.py"); md = importlib.util.module_from_spec(sp); sp.loader.exec_module(md); giu_ = {CAM.name, K.GOC.name}; goc0 = K.GOC; vy = S.view_layers[0]; import gc; kho_a = {}; Anh0 = LO.Anh; LO.Anh = lambda n: kho_a[n] if n in kho_a else kho_a.setdefault(n, Anh0(n))
    def don():
        gc.collect()
        bpy.data.batch_remove([o for o in bpy.data.objects if o.name not in giu_])
        for kho in (bpy.data.meshes, bpy.data.lights, bpy.data.curves, bpy.data.materials, bpy.data.images): bpy.data.batch_remove([x for x in kho if x.users == 0 or kho is not bpy.data.images])
        for g in list(vy.lightgroups): vy.lightgroups.remove(g)
        K.GOC = goc0; SAN.clear()
    A = None; print('SAN SANG', flush=True)
    for dong in sys.stdin:
        q = json.loads(dong)
        try:
            os.environ['THAM'] = json.dumps(q['p']); don()
            with contextlib.redirect_stdout(io.StringIO()): L = Lo(ten); md.dung(L); L.ap_can(); r = np.asarray(L.cuoi(f'{G}lop/_tu.{ten}.png', co, spp, 2, .15), np.float32)
            if r.max() > 2: r = r / 255
            if A is None: a_ = np.asarray(L.a.im).astype(np.float32) / 255; a_ = np.concatenate([a_[..., :3] * a_[..., 3:], a_[..., 3:]], -1); A = np.stack([np.asarray(Image.fromarray(a_[..., c]).resize((co, co), Image.BOX)) for c in range(4)], -1)
            R = np.concatenate([r[..., :3] * r[..., 3:], r[..., 3:]], -1); e = R - A; e[..., 3] *= .7; v = q.get('vung')
            if v: x0, y0, x1, y1 = [int(round(t * co / 1024)) for t in v]; m = np.zeros((co, co, 1), np.float32); m[y0:y1, x0:x1] = 1; e = e * m
            e = np.concatenate([gaussian_filter(e, (.7, .7, 0)), 1.5 * gaussian_filter(e, (2.5, 2.5, 0))], -1); np.save(q['ra'], e.astype(np.float32)); print('OK', flush=True)
        except Exception as x: print('LOI', repr(x)[:200], traceback.format_exc()[-400:].replace('\n', ' | '), flush=True)
    sys.exit()
bo, kieu, vat = sys.argv[1].split('.'); o = dict(a.split('=', 1) for a in sys.argv[2:]); vong, co, spp = int(o.get('vong', 3)), o.get('co', '208'), o.get('mau', '12'); py = sys.executable
import re, ast
src = open(f'{G}ct/{bo}.{vat}.py').read(); ns = {}; exec(re.search(r'^THAM = .*?(?=^\S)', src + '\nx', re.S | re.M).group(0), {'dict': dict}, ns); T = ns['THAM']; f_ = f'{G}tham/{bo}.{vat}.json'; q = {k: float(v[0]) for k, v in T.items()}; q.update({k: v for k, v in (json.load(open(f_)) if os.path.exists(f_) else {}).items() if k in q}); K_ = o['chi'].split(',') if 'chi' in o else list(T); st = {k: float(T[k][1]) for k in K_}
sys.path.insert(0, G); hinh = sorted({os.path.basename(x)[:-5] for x in glob.glob(f'{G}can/{bo}.{kieu}.{vat}*.json') if re.fullmatch(re.escape(f'{bo}.{kieu}.{vat}') + r'(-basic|-alt|-1|-2)?', os.path.basename(x)[:-5])}); vg = {a.split(':')[0]: list(map(float, a.split(':')[1].split(','))) for a in o['vung'].split(';')} if 'vung' in o else {}
if vg: hinh = [h for h in hinh if h.split('-')[-1] in vg or h.split('.')[-1] in vg]
import fcntl; KHOA = open(G + 'toiuu.lock', 'w'); fcntl.flock(KHOA, fcntl.LOCK_EX); DOT = 4   # mỗi lúc chỉ một bộ tinh chỉnh chạy; mỗi hình dùng một chỗ dựng, cứ 4 ứng viên thì trả chỗ cho bản nháp đang chờ
class Cho:
    def __init__(s, i): s.i, s.f = i, None
    def lay(s): s.f = open(G + f'khe{s.i}.lock', 'w'); fcntl.flock(s.f, fcntl.LOCK_EX)
    def tra(s): s.f and s.f.close(); s.f = None
    def nhuong(s):
        if any(os.path.exists('/proc/' + os.path.basename(f)) for f in glob.glob(G + 'hang/*')): s.tra(); time.sleep(.9); s.lay()
moi = lambda h: subprocess.Popen([py, G + 'toi_uu.py', '--tho', h, co, spp], stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, cwd=G); tho = {h: [moi(h) for _ in range(max(1, 2 // len(hinh)))] for h in hinh}
def doc(p, dau):
    while True:
        l = p.stdout.readline()
        if not l: return 'LOI thợ dừng'
        if l.startswith(dau) or l.startswith('LOI'): return l.strip()
for h in hinh:
    for p in tho[h]: doc(p, 'SAN')
from concurrent.futures import ThreadPoolExecutor
def chay(uv):
    def mot(h, j, c):
        ra = {}; c = Cho(c % 2); c.lay()
        for n_, i in enumerate(range(j, len(uv), len(tho[h]))):
            if n_ and n_ % DOT == 0: c.nhuong()
            f = f'{G}lop/_tu.{h}.{i}.npy'; k = ''
            for lan in range(2):
                p = tho[h][j]; p.stdin.write(json.dumps(dict(p=uv[i], ra=f, vung=vg.get(h.split('-')[-1]))) + '\n'); p.stdin.flush(); k = doc(p, 'OK')
                if k != 'LOI thợ dừng': break
                tho[h][j] = moi(h); doc(tho[h][j], 'SAN')
            ra[i] = np.load(f) if k == 'OK' else None
            if k != 'OK': print(h, k, uv[i], flush=True)
        c.tra(); return h, ra
    with ThreadPoolExecutor(8) as ex: E = {h: {} for h in hinh}; [E[h].update(r) for h, r in ex.map(lambda a: mot(*a), [(h, j, c) for c, (h, j) in enumerate((h, j) for h in hinh for j in range(len(tho[h])))])]
    return [[E[h][i] for h in hinh] for i in range(len(uv))]
def gia(e): return sum(float((.15 ** 2 * np.log1p((x ** 2).mean(-1) / .15 ** 2)).sum()) for x in e) if all(x is not None for x in e) else 1e9
t0 = time.time(); co_ = 1.
for v in range(vong):
    E = chay([q] + [dict(q, **{k: q[k] + st[k] * co_}) for k in K_]); g0 = gia(E[0]); J = 0; b = 0
    for i in range(len(hinh)): r = E[0][i]; w = 1 / (1 + (r ** 2).mean(-1, keepdims=True) / .15 ** 2); D_ = np.stack([(E[1 + j][i] - r).ravel() if E[1 + j][i] is not None else np.zeros(r.size, np.float32) for j in range(len(K_))]); W = np.broadcast_to(w, r.shape).ravel(); J = J + (D_ * W) @ D_.T; b = b + (D_ * W) @ r.ravel()
    ung = []
    for m in (.02, .15, 1.): dx = -np.linalg.solve(J + m * np.diag(np.diag(J)) + 1e-7 * np.trace(J) * np.eye(len(K_)), b); ung.append({**q, **{k: float(q[k] + np.clip(x, -3, 3) * st[k] * co_) for k, x in zip(K_, dx)}})
    s = [gia(e) for e in chay(ung)]; i = int(np.argmin(s)); print(f'vòng {v + 1}: {g0:.2f} -> {[round(x, 2) for x in s]}  {time.time() - t0:.0f} giây', {k: round(ung[i][k], 4) for k in K_} if s[i] < g0 else 'không tốt hơn', flush=True)
    if s[i] < g0 * .9995: q = ung[i]; json.dump(q, open(f_, 'w'), indent=0)
    elif co_ > .3: co_ *= .4
    else: break
for h in hinh:
    for p in tho[h]: p.stdin.close(); p.wait(20)
print('XONG', {k: round(v, 4) for k, v in q.items()})
