#!/usr/bin/env python3
"""Học một style từ file mẫu, để vẽ icon mới cùng phong cách.

  python -I hoc.py hoc <file.zip | thư mục> <thư mục ra>   mở zip, kiểm kê, xếp bảng xem, đo
  python -I hoc.py so <thư mục ra của mẫu> <thư mục ra của hình mình vẽ>   so hai bên bằng số

Cần: pillow numpy scipy; Node + Playwright để dựng SVG. File 3D (.blend .glb .fbx .obj .stl .usdz) đọc bằng ba-chieu.py.
File trong zip là dữ liệu lạ: chỉ đọc, không chạy gì trong đó. Mẫu không bao giờ đưa vào repo.
"""
import collections, json, math, os, re, subprocess, sys, unicodedata, zipfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path, PurePosixPath
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.cluster.vq import kmeans2

Image.MAX_IMAGE_PIXELS = 400_000_000
ANH = {".svg", ".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".tif", ".tiff", ".bmp", ".heic"}
BA_CHIEU = {".glb", ".gltf", ".obj", ".fbx", ".stl", ".ply", ".blend", ".usdz", ".usd", ".usdc"}
KHAC = {".mp4": "video", ".mov": "video", ".webm": "video", ".pdf": "tài liệu", ".ai": "tài liệu", ".eps": "tài liệu", ".psd": "tài liệu", ".fig": "Figma (không đọc được, cần link)", ".json": "dữ liệu"}
N = 320


def mo(nguon, ra, sau=0, dem=None):
    """Giải nén: bỏ đường dẫn vượt thư mục, symlink, rác của macOS; chặn bom zip; mở tiếp zip nằm trong zip."""
    dem = dem if dem is not None else {"file": 0, "byte": 0, "bo": []}
    with zipfile.ZipFile(nguon) as z:
        for i in z.infolist():
            n = i.filename
            if not i.flag_bits & 0x800:
                try:
                    n = n.encode("cp437").decode("utf8")
                except UnicodeError:
                    pass
            p = PurePosixPath(unicodedata.normalize("NFC", n).replace("\\", "/"))
            if i.is_dir() or "__MACOSX" in p.parts or p.name.startswith(".") or p.name in ("Thumbs.db", "desktop.ini"):
                continue
            if p.is_absolute() or ".." in p.parts or ":" in p.parts[0] or (i.external_attr >> 16) & 0o170000 == 0o120000 or i.flag_bits & 1:
                dem["bo"].append(str(p))
                continue
            dem["file"] += 1
            dem["byte"] += i.file_size
            if dem["file"] > 20000 or dem["byte"] > 6e9:
                raise SystemExit("Zip quá lớn (hơn 20.000 file hoặc 6 GB sau khi mở)")
            dich = ra / p
            dich.parent.mkdir(parents=True, exist_ok=True)
            with z.open(i) as a, open(dich, "wb") as b:
                while khuc := a.read(1 << 20):
                    b.write(khuc)
            if dich.suffix.lower() == ".zip" and sau < 2:
                mo(dich, dich.with_suffix(""), sau + 1, dem)
                dich.unlink()
    return dem


def oklab(c):
    t = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    m = np.cbrt(t @ np.array([[0.4122214708, 0.2119034982, 0.0883024619], [0.5363325363, 0.6806995451, 0.2817188376], [0.0514459929, 0.1073969566, 0.6299787005]]))
    return m @ np.array([[0.2104542553, 1.9779984951, 0.0259040371], [0.793617785, -2.428592205, 0.7827717662], [-0.0040720468, 0.4505937099, -0.808675766]])


def hexa(c):
    return "#%02x%02x%02x" % tuple(int(round(max(0, min(1, v)) * 255)) for v in c)


def vuong(f):
    im = Image.open(f)
    im.seek(0) if getattr(im, "is_animated", False) else None
    im = im.convert("RGBA")
    im.thumbnail((N, N), Image.LANCZOS)
    o = Image.new("RGBA", (N, N))
    o.paste(im, ((N - im.width) // 2, (N - im.height) // 2))
    return o


def do(f):
    """Đo một hình. Tọa độ y hướng xuống; hướng sáng là hướng độ sáng TĂNG dần trong từng mảng màu."""
    A = np.asarray(vuong(f), float) / 255
    a, lab, r = A[..., 3], oklab(A[..., :3]), {}
    L, C = lab[..., 0], np.hypot(lab[..., 1], lab[..., 2])
    goc = np.concatenate([a[y, x].ravel() for y in (slice(8), slice(-8, None)) for x in (slice(8), slice(-8, None))])
    r["nen_dac"] = bool(goc.mean() > 0.97)
    if r["nen_dac"]:
        nen = np.median(np.concatenate([A[y, x, :3].reshape(-1, 3) for y in (slice(8), slice(-8, None)) for x in (slice(8), slice(-8, None))]), 0)
        r["nen"] = hexa(nen)
        m = np.linalg.norm(lab - oklab(nen), axis=-1) > 0.05
        m = nd.binary_fill_holes(nd.binary_opening(m, iterations=1))
    else:
        m = a > 0.9 if (a > 0.9).mean() > 0.02 else a > 0.3
    if m.sum() < 300:
        return None
    ys, xs = np.nonzero(m)
    r["le"] = [round(float(v) / N * 100, 1) for v in (ys.min(), N - 1 - xs.max(), N - 1 - ys.max(), xs.min())]
    r["phu"] = float(m.mean())
    # Mảng màu: cùng sắc và liền nhau. Độ sáng trong mỗi mảng khớp với một mặt phẳng, ra hướng và độ mạnh của chuyển sắc.
    sac = np.where(C < 0.035, 12 + np.clip(L * 3, 0, 2).astype(int), ((np.arctan2(lab[..., 2], lab[..., 1]) + math.pi) / (2 * math.pi) * 12).astype(int) % 12)
    trong = nd.binary_erosion(m, iterations=2)
    vx = vy = tong = chenh = mang = 0
    gx, gy = np.meshgrid(np.linspace(0, 1, N), np.linspace(0, 1, N))
    for s in np.unique(sac[trong]):
        nhan, so = nd.label(trong & (sac == s))
        for k, o in enumerate(nd.find_objects(nhan), 1):
            v = nhan[o] == k
            dt = int(v.sum())
            if dt < 0.012 * m.sum():
                continue
            mang += 1
            X = np.c_[gx[o][v], gy[o][v], np.ones(dt)]
            he = np.linalg.lstsq(X, L[o][v], rcond=None)[0]
            rong = max(np.ptp(X[:, 0]), np.ptp(X[:, 1]))
            vx, vy, tong = vx + dt * he[0] * rong, vy + dt * he[1] * rong, tong + dt
            chenh += dt * float(np.subtract(*np.percentile(L[o][v], [95, 5])))
    r["mang"] = mang
    if tong:
        r["sang"] = [vx / tong, vy / tong]
        r["chenh"] = chenh / tong
    # Mép: so độ sáng sát mép với phần trong, riêng phía trên trái và phía dưới phải.
    sau = nd.distance_transform_edt(m)
    mo_ = nd.gaussian_filter(m.astype(float), 3)
    ny, nx = np.gradient(mo_)
    dai = np.hypot(nx, ny) + 1e-9
    huong = (nx + ny) / dai / math.sqrt(2)  # +1: mép nằm ở phía trên trái
    ra_, vao = (sau >= 1.5) & (sau < 4), (sau >= 8) & (sau < 15)
    if vao.sum() > 100:
        giua = nd.gaussian_filter(np.where(vao, L, 0), 9) / (nd.gaussian_filter(vao.astype(float), 9) + 1e-6)
        ok = ra_ & (nd.gaussian_filter(vao.astype(float), 9) > 0.05)
        d = L - giua
        for ten, chon in (("mep_tren_trai", huong > 0.6), ("mep_duoi_phai", huong < -0.6), ("mep", huong > -2)):
            q = ok & chon
            r[ten] = float(np.median(d[q])) if q.sum() > 20 else None
        r["vien"] = float((d[ok] < -0.14).mean()) if ok.sum() else 0.0
    # Điểm bóng: đốm gần trắng, nhỏ, nằm giữa vùng có màu.
    dom, so = nd.label(nd.binary_erosion(m, iterations=3) & (L > 0.93) & (C < 0.05))
    r["dom_bong"], cung = 0, []
    dc = nd.gaussian_gradient_magnitude(L, 0.8)
    for k, o in enumerate(nd.find_objects(dom), 1):
        o = tuple(slice(max(0, s.start - 5), s.stop + 5) for s in o)
        v = dom[o] == k
        if not 0.0004 * m.sum() < v.sum() < 0.04 * m.sum():
            continue
        vanh = nd.binary_dilation(v, iterations=4) & ~nd.binary_dilation(v, iterations=2)
        if np.median(L[o][vanh]) < 0.86:
            r["dom_bong"] += 1
            cung.append(float(dc[o][nd.binary_dilation(v) & ~v].mean()))
    r["dom_cung"] = float(np.mean(cung)) if cung else None
    # Bóng đổ (chỉ đo được khi nền trong suốt): vùng mờ nằm ngoài hình.
    if not r["nen_dac"]:
        b = (a > 0.02) & (a < 0.75) & ~nd.binary_dilation(a > 0.9, iterations=3)
        r["bong"] = float(b.sum() / m.sum())
        if r["bong"] > 0.02:
            by, bx = np.nonzero(b)
            r["bong_lech"] = [float((bx.mean() - xs.mean()) / N), float((by.mean() - ys.mean()) / N)]
            r["bong_mau"], r["bong_dam"] = hexa(np.average(A[b][:, :3], axis=0, weights=a[b])), float(a[b].max())
        loi = nd.binary_erosion(a > 0.3, iterations=4)
        r["trong_suot"] = float((a[loi] < 0.97).mean()) if loi.any() else 0.0
    # Hạt: độ gợn ở chỗ phẳng. Bo góc: cọ tròn lớn nhất còn lấp kín hình. Phần mảnh nhất: tính theo khung 24.
    phang = nd.binary_erosion(m, iterations=6) & (nd.gaussian_gradient_magnitude(L, 1.5) < 0.008)
    r["hat"] = float((L - nd.gaussian_filter(L, 1.5))[phang].std()) if phang.sum() > 200 else None
    r["bo"] = 0.0
    for q in (1.5, 2.5, 4, 6, 9, 13, 18, 25):
        loi = sau > q
        mat = 1.0 if not loi.any() else (m & (nd.distance_transform_edt(~loi) > q + 0.5)).sum() / m.sum()
        if mat > 0.006:
            break
        r["bo"] = q / N * 24
    song = (sau == nd.maximum_filter(sau, 5)) & (sau > 1)
    r["manh"], r["day"] = (float(v) * 2 / N * 24 for v in np.percentile(sau[song], [10, 60]))
    q = np.random.default_rng(1).choice(np.flatnonzero(trong), min(160, int(trong.sum())), replace=False) if trong.any() else []
    r["mau"] = lab.reshape(-1, 3)[q].round(4).tolist()
    r["so_mau"] = int(sum(1 for s in range(12) if (trong & (sac == s)).sum() > 0.03 * trong.sum()))
    return r


def svg_anh(ds, tam):
    """Dựng SVG bằng Chrome, trong thẻ img (không chạy script, không tải gì từ ngoài)."""
    js = Path(__file__).with_name("svg-anh.mjs")
    viec = [[str(f), str(o)] for f, o in ds]
    khuc = [viec[i::3] for i in range(3)]
    ps = []
    for i, k in enumerate(khuc):
        if k:
            j = tam / f"viec-{i}.json"
            j.write_text(json.dumps(k), "utf8")
            ps.append(subprocess.Popen(["node", str(js), str(j), str(N)]))
    if any(p.wait() for p in ps):
        raise SystemExit("Dựng SVG bị lỗi")


def svg_so(ds):
    """Đọc cấu trúc SVG: chuyển sắc, nhoè, viền, độ trong, hoà trộn."""
    k, huong, mo_, net, khung = collections.Counter(), [], collections.Counter(), collections.Counter(), collections.Counter()
    lop = []
    for f in ds:
        t = Path(f).read_text("utf8", "replace")
        khung[(re.search(r'viewBox="([^"]+)"', t) or [0, "?"])[1]] += 1
        lop.append(len(re.findall(r"<(?:path|rect|circle|ellipse|polygon|polyline|line)\b", t)))
        for ten, mau in (("chuyển sắc thẳng", "<linearGradient"), ("chuyển sắc tròn", "<radialGradient"), ("nhoè", "<feGaussianBlur"), ("bóng", "<feDropShadow|<feOffset"), ("kính mờ (backdrop)", "backdrop-filter|<foreignObject"), ("hoà trộn", "mix-blend-mode"), ("mặt nạ", "<mask"), ("ảnh nhúng", "<image"), ("nét", r'stroke-width=|\sstroke="(?!none)')):
            k[ten] += bool(re.search(mau, t))
        for g in re.findall(r"<linearGradient\b[^>]*>", t):
            v = {a: float(b) for a, b in re.findall(r'\b([xy][12])="(-?[\d.]+)', g)}
            if len(v) == 4:
                huong.append(math.degrees(math.atan2(v["y2"] - v["y1"], v["x2"] - v["x1"])))
        mo_.update(re.findall(r'stdDeviation="([\d.]+)', t))
        net.update(re.findall(r'stroke-width="([\d.]+)', t))
    h = collections.Counter(int(round(x / 45)) * 45 for x in huong)
    return {"số file": len(ds), "khung": khung.most_common(4), "lớp mỗi hình (giữa, nhiều nhất)": [int(np.median(lop)), max(lop)], "có trong bao nhiêu file": {a: b for a, b in k.most_common() if b}, "hướng chuyển sắc (độ, 0 là sang phải, 90 là xuống)": h.most_common(5), "độ nhoè": mo_.most_common(6), "độ dày nét": net.most_common(6)}


GIO = ["phải", "dưới phải", "dưới", "dưới trái", "trái", "trên trái", "trên", "trên phải"]


def giua(ds, k):
    v = [d[k] for d in ds if d.get(k) is not None]
    return float(np.median(v)) if v else None


def tong_hop(ds):
    s = {k: giua(ds, k) for k in ("phu", "mang", "chenh", "mep", "mep_tren_trai", "mep_duoi_phai", "vien", "dom_bong", "dom_cung", "bong", "trong_suot", "hat", "bo", "manh", "day", "so_mau")}
    s["hinh"] = len(ds)
    s["le"] = np.median([d["le"] for d in ds], 0).tolist()
    s["nen_dac"] = float(np.mean([d["nen_dac"] for d in ds]))
    s["nen"] = collections.Counter(d["nen"] for d in ds if "nen" in d).most_common(4)
    v = np.array([d["sang"] for d in ds if "sang" in d])
    if len(v):
        t = v.sum(0)
        s["sang_goc"] = math.degrees(math.atan2(t[1], t[0])) % 360
        s["sang_tu"] = GIO[int(round(s["sang_goc"] / 45)) % 8]
        s["sang_manh"] = float(np.median(np.hypot(*v.T)))
        s["sang_deu"] = float(np.hypot(*t) / (np.hypot(*v.T).sum() + 1e-9))
    s["co_dom"] = float(np.mean([d["dom_bong"] > 0 for d in ds]))
    s["co_vien"] = float(np.mean([(d.get("vien") or 0) > 0.6 for d in ds]))
    b = [d for d in ds if d.get("bong", 0) > 0.02]
    s["co_bong"] = len(b) / len(ds)
    if b:
        s["bong_lech"] = np.median([d["bong_lech"] for d in b], 0).tolist()
        s["bong_dam"], s["bong_mau"] = giua(b, "bong_dam"), collections.Counter(d["bong_mau"] for d in b).most_common(3)
    p = np.array([c for d in ds for c in d["mau"]])
    s["sang_mau"], s["dam_mau"] = np.percentile(p[:, 0], [10, 50, 90]).tolist(), np.percentile(np.hypot(p[:, 1], p[:, 2]), [50, 90]).tolist()
    # Bảng màu: gom về nhiều nhất 12 màu (hình đen trắng thì ít hơn)
    rieng = np.unique(p.round(2), axis=0)
    tam, nhan = (rieng, np.argmin(((p[:, None] - rieng[None]) ** 2).sum(-1), 1)) if len(rieng) <= 12 else kmeans2(p, 12, minit="++", seed=3)
    dem = np.bincount(nhan, minlength=len(tam))
    s["bang_mau"] = [[hexa(rgb(tam[i])), round(float(dem[i] / len(p)), 3)] for i in np.argsort(-dem) if dem[i]]
    return s


def rgb(o):
    l, a, b = o
    m = np.array([l + 0.3963377774 * a + 0.2158037573 * b, l - 0.1055613458 * a - 0.0638541728 * b, l - 0.0894841775 * a - 1.291485548 * b]) ** 3
    c = np.array([[4.0767416621, -3.3077115913, 0.2309699292], [-1.2684380046, 2.6097574011, -0.3413193965], [-0.0041960863, -0.7034186147, 1.707614701]]) @ m
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def loi(s):
    f = lambda v, n=2: "không đo được" if v is None else f"{v:.{n}f}"
    pc = lambda v: "không đo được" if v is None else f"{v * 100:.0f}%"
    x = [f"Số hình đo: {s['hinh']}; nền đặc: {pc(s['nen_dac'])} {[a for a, _ in s['nen']]}",
         f"Lề trên/phải/dưới/trái: {[round(v, 1) for v in s['le']]} %; hình phủ {pc(s['phu'])} khung"]
    if (s.get("sang_manh") or 0) < 0.02:
        x.append("Màu phẳng, gần như không chuyển sắc")
    elif "sang_tu" in s:
        x.append(f"Màu sáng dần về phía {s['sang_tu']} ({s['sang_goc']:.0f} độ), mạnh {f(s['sang_manh'])}, các hình cùng hướng {pc(s['sang_deu'])}; chênh sáng tối trong một mảng {f(s['chenh'])}")
    x += [f"Mép so với phần trong: trên trái {f(s['mep_tren_trai'])}, dưới phải {f(s['mep_duoi_phai'])}; có viền đậm {pc(s['co_vien'])} số hình",
          f"Đốm bóng trắng: {pc(s['co_dom'])} số hình, thường {f(s['dom_bong'], 0)} đốm, độ gắt mép đốm {f(s['dom_cung'], 3)}",
          f"Bóng đổ: {pc(s['co_bong'])} số hình" + (f", lệch {[round(v, 3) for v in s['bong_lech']]}, đậm nhất {f(s['bong_dam'])}, màu {[a for a, _ in s['bong_mau']]}" if s["co_bong"] else ""),
          f"Trong suốt bên trong: {pc(s['trong_suot'])}; hạt/nhám bề mặt {f(s['hat'], 4)}",
          f"Bo góc {f(s['bo'], 1)}/24; phần mảnh {f(s['manh'], 1)}/24, phần dày {f(s['day'], 1)}/24; {f(s['mang'], 0)} mảng, {f(s['so_mau'], 0)} sắc màu mỗi hình",
          f"Độ sáng màu 10/50/90%: {[round(v, 2) for v in s['sang_mau']]}; độ rực 50/90%: {[round(v, 3) for v in s['dam_mau']]}",
          "Bảng màu: " + " ".join(f"{h} {p * 100:.0f}%" for h, p in s["bang_mau"])]
    return x


def bang(ds, ra, nen, ten):
    c, h, co = 9, 6, 150
    for t in range(0, len(ds), c * h):
        W = Image.new("RGB", (c * co, h * (co + 16)), nen)
        d = ImageDraw.Draw(W)
        for i, (f, n) in enumerate(ds[t : t + c * h]):
            im = vuong(f)
            im.thumbnail((co - 14, co - 14), Image.LANCZOS)
            x, y = i % c * co + 7, i // c * (co + 16) + 5
            W.paste(im, (x, y), im)
            d.text((x, y + co - 12), n.encode("ascii", "replace").decode()[-24:], fill="#888")
        W.save(ra / f"{ten}-{t // (c * h) + 1:02d}.png")


def hoc(nguon, ra):
    ra.mkdir(parents=True, exist_ok=True)
    goc = nguon
    if nguon.is_file():
        goc = ra / "mau"
        if goc.exists():
            raise SystemExit(f"{goc} đã có, hãy chọn thư mục ra mới")
        d = mo(nguon, goc)
        print(f"Mở {d['file']} file, {d['byte'] / 1e6:.1f} MB" + (f"; bỏ qua đường dẫn lạ: {d['bo'][:5]}" if d["bo"] else ""))
    tat = sorted(p for p in goc.rglob("*") if p.is_file() and not p.is_symlink())
    kieu = collections.defaultdict(collections.Counter)
    for p in tat:
        kieu[str(p.parent.relative_to(goc))][p.suffix.lower()] += 1
    for t, k in list(kieu.items())[:60]:
        print(f"  {t}: " + ", ".join(f"{n} {e or '(không đuôi)'}" for e, n in k.most_common(6)))
    for e in sorted({p.suffix.lower() for p in tat} - ANH):
        print(f"  Ngoài ảnh: {sum(p.suffix.lower() == e for p in tat)} file {e}: {'3D, đọc bằng ba-chieu.py' if e in BA_CHIEU else KHAC.get(e, 'chưa biết đọc')}")
    anh = [p for p in tat if p.suffix.lower() in ANH]
    if not anh:
        return print("Không có ảnh nào để đo")
    tam = ra / "anh"
    tam.mkdir(exist_ok=True)
    svg = [p for p in anh if p.suffix.lower() == ".svg"]
    dung = {p: (tam / f"{i:05d}.png" if p.suffix.lower() == ".svg" else p) for i, p in enumerate(anh)}
    if svg:
        svg_anh([(p, dung[p]) for p in svg], tam)
        print("SVG:", json.dumps(svg_so(svg), ensure_ascii=False))
    # Nhiều hình quá thì đo 400 hình trải đều
    chon = anh[:: max(1, math.ceil(len(anh) / 400))]
    with ProcessPoolExecutor(4) as ex:
        kq = list(ex.map(thu, [str(dung[p]) for p in chon], chunksize=8))
    hong = [str(p.relative_to(goc)) for p, k in zip(chon, kq) if isinstance(k, str)]
    ds = [k for k in kq if isinstance(k, dict)]
    if hong:
        print(f"Không đọc được {len(hong)} hình:", hong[:5])
    if not ds:
        return print("Không đo được hình nào")
    s = tong_hop(ds)
    (ra / "do.json").write_text(json.dumps(s, ensure_ascii=False, indent=1), "utf8")
    print("\n".join(loi(s)))
    xem = [(dung[p], p.stem) for p in anh if str(p.relative_to(goc)) not in hong][:: max(1, math.ceil(len(anh) / 216))]
    bang(xem, ra, "#ffffff", "bang-sang")
    if s["nen_dac"] < 0.5:
        bang(xem[:54], ra, "#18181b", "bang-toi")
    print("Bảng xem:", ", ".join(sorted(p.name for p in ra.glob("bang-*.png"))))


def thu(f):
    try:
        return do(f)
    except Exception as e:  # một file hỏng không được làm dừng cả lượt đo
        return f"{type(e).__name__}: {e}"


def so(a, b):
    A, B = (json.loads((p / "do.json").read_text("utf8")) for p in (a, b))
    # Mỗi số đo có một độ lệch cho phép, lấy theo mức mắt bắt đầu thấy khác.
    phep = {"phu": 0.08, "chenh": 0.06, "sang_manh": 0.06, "mep_tren_trai": 0.04, "mep_duoi_phai": 0.04, "co_dom": 0.3, "dom_cung": 0.03, "co_bong": 0.25, "trong_suot": 0.12, "hat": 0.003, "bo": 0.5, "manh": 0.6, "day": 1.5, "co_vien": 0.2, "so_mau": 1}
    lech = 0
    for k, p in phep.items():
        x, y = A.get(k), B.get(k)
        if x is None or y is None:
            continue
        xa = abs(x - y) > p
        lech += xa
        print(f"{'LỆCH' if xa else 'khớp'}  {k:14s} mẫu {x:7.3f}  mình {y:7.3f}")
    if min(A.get("sang_manh") or 0, B.get("sang_manh") or 0) >= 0.02:
        g = abs((A["sang_goc"] - B["sang_goc"] + 180) % 360 - 180)
        lech += g > 25
        print(f"{'LỆCH' if g > 25 else 'khớp'}  hướng sáng     mẫu {A['sang_tu']}  mình {B['sang_tu']} (chênh {g:.0f} độ)")
    for k, i, p in (("sang_mau", 1, 0.07), ("dam_mau", 0, 0.035)):
        xa = abs(A[k][i] - B[k][i]) > p
        lech += xa
        print(f"{'LỆCH' if xa else 'khớp'}  {k:14s} mẫu {A[k][i]:7.3f}  mình {B[k][i]:7.3f}")
    print(f"Số mục lệch: {lech}")


if __name__ == "__main__":
    lenh = sys.argv[1:]
    if len(lenh) != 3 or lenh[0] not in ("hoc", "so"):
        raise SystemExit(__doc__)
    {"hoc": hoc, "so": so}[lenh[0]](Path(lenh[1]).resolve(), Path(lenh[2]).resolve())
