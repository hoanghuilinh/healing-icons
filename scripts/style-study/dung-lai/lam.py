"""lam.py <tên> khoi|nhap|cuoi [cỡ] : chạy công thức ct/<tên>.py
khoi: xem khối chồng lên mẫu (chưa đèn, chưa màu) -> ra/<tên>.khoi.png
nhap: tự giải đèn và màu, dựng nháp -> ra/<tên>.nhap.png (mẫu | mình | viền | chênh lệch)
cuoi: dựng thật 1024 px -> ra/<tên>.png, ra/<tên>.so.png, so/<tên>.json
Cả máy chỉ có 2 chỗ dựng cùng lúc; tự xếp hàng chờ chỗ (khoi có hàng riêng, gần như không phải chờ)."""
import sys, os, time, importlib.util, json, fcntl, glob
for k_ in ('OPENBLAS_NUM_THREADS', 'OMP_NUM_THREADS', 'MKL_NUM_THREADS'): os.environ.setdefault(k_, os.environ.get('LUONG', '2'))
G = (__import__('os').environ.get('HOC', './') + 'goc/'); os.makedirs(G + 'hang', exist_ok=True)
def giu_cho(kieu):
    """chờ một trong 2 chỗ dựng; bản cuối nhường bản nháp"""
    cho = G + f'hang/{os.getpid()}'; t = time.time()
    if os.environ.get('TU_LOP'): os.nice(8); return None, 0.   # chỉ giải lại trên các lớp đã dựng: nhẹ, khỏi xếp hàng
    if os.environ.get('PHU'): os.nice(19); f = open(G + 'khe_phu.lock', 'w'); fcntl.flock(f, fcntl.LOCK_EX); return f, time.time() - t   # luồng phụ ưu tiên thấp cho bản cuối: chỉ dùng CPU khi máy rảnh
    if kieu == 'khoi': f = open(G + 'khe_khoi.lock', 'w'); fcntl.flock(f, fcntl.LOCK_EX); return f, time.time() - t   # xem khối rất nhẹ: hàng riêng, mỗi lúc một bản
    if kieu != 'cuoi': open(cho, 'w').close()
    luc_ = time.time()
    try:
        while True:
            dang = [f for f in glob.glob(G + 'hang/*') if f != cho and os.path.exists('/proc/' + os.path.basename(f))]
            def som_(f):
                try: return os.path.getmtime(f) < luc_ - 1e-3
                except OSError: return False
            truoc = sum(som_(f) for f in dang) if kieu != 'cuoi' else 0   # ai chờ trước được trước
            if (kieu != 'cuoi' and truoc < 2) or (kieu == 'cuoi' and (not dang or time.time() - t > 40)):   # bản cuối nhường tối đa 40 giây
                for i in range(2):
                    f = open(G + f'khe{i}.lock', 'w')
                    try: fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB); return f, time.time() - t
                    except OSError: f.close()
            time.sleep(.4 if kieu != 'cuoi' else 2.)
    finally:
        if os.path.exists(cho): os.remove(cho)
ten = sys.argv[1]; kieu = sys.argv[2] if len(sys.argv) > 2 else 'nhap'; KHE, cho_ = giu_cho(kieu)
sys.path.insert(0, G); from lo import *
sys.path.insert(1, G + 'ct'); co = int(sys.argv[3]) if len(sys.argv) > 3 else {'khoi': 768, 'nhap': 448, 'cuoi': 1024}[kieu]; lu = int(os.environ.get('LUONG', '2'))
t = time.time(); f = f'{D}goc/ct/{ten}.py' if ten.count('.') != 2 else f"{D}goc/ct/{ten.split('.')[0]}.{tach_ten(ten.split('.')[2])[0]}.py"; sp = importlib.util.spec_from_file_location('ct', f); md = importlib.util.module_from_spec(sp); sp.loader.exec_module(md)
L = Lo(ten); md.dung(L); 
if os.environ.get('KLGO'):   # thử: ánh bóng của gỗ mang màu vân
    for m_ in L._vl():
        b_ = m_.node_tree.nodes.get('Principled BSDF')
        if b_ and b_.inputs['Base Color'].is_linked and b_.inputs['Metallic'].default_value < .5 and m_.name.startswith('go'): b_.inputs['Metallic'].default_value = float(os.environ['KLGO'])
print(f'chờ chỗ {cho_:.0f} giây, dựng khối {time.time() - t:.1f} giây', flush=True); t = time.time()
if kieu == 'khoi': L.xem_khoi(f'{D}goc/ra/{ten}.khoi.png', co, lu)
elif kieu == 'nhap':
    LAP = int(os.environ.get('LAP', '2')); L.nhap_lap(LAP, int(os.environ.get('CO_GIAI', '208')), int(os.environ.get('MAU', '48')), lu); q = L.can_; g_ = {k: round(float(np.mean(v)), 2) for k, v in L.kq.w.items() if np.mean(v) > .02 and k[0] == 'g'}; b_ = {(L.kq.vl[i] if i < 1000 else L.nh_dk[i].ten): round(b, 1) for i, b in L.kq.b.items() if abs(b - 1) > .15}; t1 = time.time(); L.don_den(); L.ap_can(L.can_cuoi_ if hasattr(L, 'can_cuoi_') else q); f = f'{D}goc/ra/{ten}.n.png'; r = L.cuoi(f, co, 18, lu, .12); q = L.so(r, f'{D}goc/ra/{ten}.nhap.png'); json.dump(dict(q, ngay=time.time()), open(f'{D}goc/so/{ten}.nhap.json', 'w')); print('ĐO', ten, q, f'giải {t1 - t:.0f} giây, xem {time.time() - t1:.0f} giây; đèn gần', g_, 'bóng', b_, flush=True)
else:
    L.ap_can(); r = L.cuoi(f'{D}goc/ra/{ten}.png', co, int(os.environ.get('MAU', '64')), lu); q = L.so(r, f'{D}goc/ra/{ten}.so.png'); json.dump(dict(q, giay=round(time.time() - t), ngay=time.time()), open(f'{D}goc/so/{ten}.json', 'w')); print('ĐO', ten, q, flush=True)
