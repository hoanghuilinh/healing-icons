# Sinh CSS animation cho 20 icon thử, viết lại theo số đo Iconly (thời điểm, biên độ, easing), không chép file.
# Track: list (ms, giá trị, easing đoạn tới điểm sau). Easing: chuỗi "x1,y1,x2,y2" hoặc None (tuyến tính).
import json, math, os

E = "0.33,0,0.67,1"      # easy ease (phổ biến nhất ở Iconly)
EI = "0.33,0,0.83,0.83"  # ease in
EO = "0.17,0,0.67,1"     # ease out
FPS = 60

def bez(e, x):
    if e is None: return x
    x1, y1, x2, y2 = map(float, e.split(","))
    lo, hi = 0.0, 1.0
    for _ in range(40):
        t = (lo + hi) / 2
        bx = 3*(1-t)**2*t*x1 + 3*(1-t)*t**2*x2 + t**3
        if bx < x: lo = t
        else: hi = t
    t = (lo + hi) / 2
    return 3*(1-t)**2*t*y1 + 3*(1-t)*t**2*y2 + t**3

def val(track, t):
    if t <= track[0][0]: return track[0][1]
    for (t0, v0, e), (t1, v1, *_ ) in zip(track, track[1:]):
        if t0 <= t <= t1:
            if t1 == t0: return v1
            return v0 + (v1 - v0) * bez(e, (t - t0) / (t1 - t0))
    return track[-1][1]

def k(*pts):  # k((ms, v, ease), ...) ease mặc định E
    return [(p[0], p[1], p[2] if len(p) > 2 else E) for p in pts]

# Spec: icon -> {"dur": ms, "src": "...", "root": {...}, "parts": {part: {"o": origin, ...tracks}}}
# origin: "vb x y" (toạ độ viewBox) hoặc "fb x% y%" (hộp của chính phần đó).
# Track keys: r (độ, cộng dồn), tx, ty (đơn vị viewBox), s, sx, sy (nhân), d (stroke-dashoffset, pathLength=1).
S = {}

S["bell"] = {"dur": 650, "src": "Ringtone (275)", "parts": {
  "body": {"o": "vb 9 1.6",
    "r": k((0,0),(167,-8.8),(250,12.8),(333,-8.8),(417,12.8,EI),(500,0)),
    "s": k((67,1,"0.75,0,0.67,1"),(317,0.85,EI),(400,1))},
  "clapper": {"o": "vb 9 1.6",
    "r": k((0,0),(167,-8.8),(250,12.8),(333,-8.8),(417,12.8,EI),(500,0)),
    "r2": k((50,0),(217,12),(300,-13.2),(383,12),(467,-13.2,EI),(550,0)),
    "s": k((67,1,"0.75,0,0.67,1"),(317,0.85,EI),(400,1))},
}, "tint": "body"}

S["calendar"] = {"dur": 650, "src": "Calendar (3131)", "parts": {
  "body": {"o": "vb 9 16.5",
    "sx": k((0,1),(200,1.08),(350,0.97),(500,1)),
    "sy": k((0,1),(200,0.9),(350,1.04),(500,1))},
  "rings": {"o": "vb 9 16.5",
    "sx": k((0,1),(200,1.08),(350,0.97),(500,1)),
    "sy": k((0,1),(200,0.9),(350,1.04),(500,1)),
    "ty": k((80,0),(250,-1.6),(420,0.3),(560,0))},
}, "tint": "body"}

S["circle-check"] = {"dur": 550, "src": "Check circle (259)", "parts": {
  "ring": {"o": "vb 9 9", "s": k((0,1),(283,0.85),(333,0.85,EI),(500,1,EO))},
  "check": {"o": "vb 9 9", "s": k((0,1),(283,0.85),(333,0.85,EI),(500,1,EO)),
    "d": k((33,0,EI),(250,1,None),(300,1,None),(301,-1,EO),(500,0))},
}, "tint": "ring"}

S["download"] = {"dur": 1000, "src": "Download (1988)", "parts": {
  "arrow": {"o": "fb 50% 100%",
    "ty": k((0,0,EI),(183,3,None),(699,3,None),(700,-7,EO),(800,0)),
    "sy": k((0,1,"0.33,0,0.83,1"),(183,0,None),(750,0,EO),(880,1))},
  "base": {"o": "fb 50% 100%", "ty": k((833,0,EO),(917,1.6,EI),(1000,0))},
}, "tint": "base"}

S["upload"] = {"dur": 1000, "src": "Upload (2031)", "parts": {
  "arrow": {"o": "fb 50% 0%",
    "ty": k((0,0,EI),(183,-3,None),(699,-3,None),(700,7,EO),(800,0)),
    "sy": k((0,1,"0.33,0,0.83,1"),(183,0,None),(750,0,EO),(880,1))},
  "base": {"o": "fb 50% 100%", "ty": k((167,0,EO),(267,-1.2),(600,-1.2,EI),(700,0))},
}, "tint": "base"}

S["envelope"] = {"dur": 600, "src": "email (2232)", "root": {"o": "vb 9 9",
    "sx": k((0,1,"0.75,0,0.83,1"),(250,-1,"0.17,0,0.25,1"),(550,1)),
    "sy": k((50,1),(206,0.82),(350,0.82,"0.33,0,0.83,1"),(417,1))}}

S["eye"] = {"dur": 700, "src": "Eye 1 (1133)", "root": {"o": "vb 9 9",
    "s": k((0,1),(167,0.85),(520,0.85,EI),(620,1))}, "parts": {
  "body": {"o": "vb 9 9", "sy": k((33,1),(130,0.05),(227,1,EO),(406,1),(503,0.05),(600,1,EO))},
  "pupil": {"o": "vb 9 9", "sy": k((33,1),(130,0.05),(227,1,EO),(406,1),(503,0.05),(600,1,EO)),
    "tx": k((83,0,"0.33,0,0.34,1"),(250,-1.8),(330,-1.8,"0.33,0,0.32,1"),(480,1.8),(560,1.8),(680,0))},
}, "tint": "body"}

S["gear"] = {"dur": 600, "src": "Setting (2070)", "root": {"o": "vb 9 9",
    "s": k((0,1,EI),(117,0.85,EO),(467,0.85,EI),(567,1))}, "parts": {
  "body": {"o": "vb 9 9", "r": k((67,0),(450,180))},
  "hole": {"o": "vb 9 9", "r": k((67,0),(450,180))},
}, "tint": "body"}

S["heart"] = {"dur": 780, "src": "heart like 2 (2161)", "parts": {
  "body": {"o": "vb 9 9",
    "sx": k((0,1,EI),(117,0.82,None),(683,0.82,None),(767,1)),
    "sy": k((0,1,"0.33,0,0.83,1"),(117,0.82,None),(617,0.82,None),(700,1)),
    "s": k((117,1,EO),(200,0.9,EI),(283,1.06,EO),(467,1,EO),(550,0.85,EI),(633,1.08),(760,1))},
}, "tint": "body"}

S["house"] = {"dur": 700, "src": "Home 2 (1460)", "root": {"o": "vb 9 16.5",
    "sy": k((0,1),(450,0.9,"0.33,0,0.83,1"),(550,1.03),(650,1))}, "parts": {
  "body": {"o": "vb 9 9",
    "sx": k((0,1,"0.75,0,0.25,1"),(333,-1,"0.75,0,0.25,1"),(667,1)),
    "s": k((0,1,"0.75,0,0.83,1"),(333,0.9,"0.17,0,0.25,1"),(667,1))},
}, "tint": "body"}

S["lock"] = {"dur": 650, "src": "Lock 2 (1155)", "root": {"o": "vb 9 16",
    "sx": k((83,1,EO),(183,1.1,"0.3,0,0.67,1"),(233,1.1,EI),(317,1)),
    "sy": k((83,1,EO),(183,0.92,"0.3,0,0.67,1"),(283,0.92,"0.33,0,0.83,1"),(367,1.03),(450,1))}, "parts": {
  "shackle": {"o": "vb 9 9", "ty": k((0,0),(100,-1.6),(233,-1.6,EO),(380,0.2),(480,0))},
  "keyhole": {"o": "fb 50% 50%", "s": k((150,1),(250,0.6),(380,1.15),(480,1))},
}, "tint": "body"}

S["magnifier"] = {"dur": 700, "src": "Search (1349)", "root": {"o": "vb 9 9",
    "sx": k((0,1,"0.66,0,0.12,1"),(333,-1,"0.66,0,0.12,1"),(667,1)),
    "s": k((67,1,EI),(167,0.85,EO),(500,0.85,EI),(600,1))}, "tint": "lens"}

S["map-pin"] = {"dur": 1300, "src": "Pin (4225)", "parts": {
  "pin": {"o": "fb 50% 100%",
    "sy": k((0,1),(100,0.82),(217,0.82,"0.33,0,0.83,1"),(300,1,None),(780,1,EO),(860,0.82),(930,1)),
    "ty": k((300,0,"0,0,0.12,1"),(560,-3.6,None),(600,-3.6,"0.88,0,1,1"),(780,0)),
    "r": k((830,0,EO),(960,-12,"0.33,0,0.83,1"),(1150,2,EO),(1280,0))},
  "dot": {"o": "fb 50% 50%",
    "ty": k((300,0,"0,0,0.12,1"),(560,-3.6,None),(600,-3.6,"0.88,0,1,1"),(780,0)),
    "s": k((300,1,EO),(450,0.5),(700,0.5,EO),(900,1))},
  "map": {"o": "fb 50% 100%", "sy": k((760,1,EO),(840,0.86,EI),(960,1))},
}, "tint": "map"}

S["paper-plane"] = {"dur": 1050, "src": "Telegram (3651)", "parts": {
  "body": {"o": "vb 9 9",
    "sx": k((0,1),(140,0.75),(280,0.82),(540,0.81),(670,1.08),(830,0.99),(1030,1)),
    "sy": k((0,1),(140,0.75),(280,0.82),(500,0.81),(630,1.08),(790,0.99),(990,1))},
  "fold": {"o": "vb 9 9",
    "sx": k((0,1),(140,0.75),(280,0.82),(540,0.81),(670,1.08),(830,0.99),(1030,1)),
    "sy": k((0,1),(140,0.75),(280,0.82),(500,0.81),(630,1.08),(790,0.99),(990,1))},
  "trail": {"o": "vb 9 9",
    "d": k((60,0,"0.17,0.17,0.83,0.83"),(190,1,None),(400,1,None),(401,-1,"0.17,0.17,0.83,0.83"),(560,0))},
}, "tint": "body"}

S["refresh"] = {"dur": 1000, "src": "Update-2 (3335)", "root": {"o": "vb 9 9",
    "r": k((0,0,"0.6,0,0.9,0.5"),(250,180,EO),(350,212),(560,178),(800,181),(1000,180)),
    "s": k((50,1),(250,0.85),(500,1.05),(800,0.995),(1000,1))},
  "tint": "arrow-a"}

S["star"] = {"dur": 1200, "src": "star (2999)", "root": {"o": "vb 9 9",
    "sx": k((0,1,"0.33,0,0.23,1"),(450,-1,"0.77,0,0.67,1"),(900,1)),
    "sx2": k((667,1),(850,0.82),(1000,1.08),(1200,1)),
    "sy": k((667,1),(733,0.83),(933,1.08),(1133,1))}, "tint": "body"}

S["sun"] = {"dur": 760, "src": "Sun (4285)", "parts": {
  "ray": {"o": "vb 9 9", "r": k((0,0,"0.69,0,0.83,0.83"),(667,180)),
    "s": k((0,1,EO),(283,0.72),(617,0.72,EI),(733,1))},
  "core": {"o": "vb 9 9", "s": k((50,1,EI),(300,0.62,"0.17,0,0.17,1"),(550,0.62,"0.83,0,0.83,0.83"),(700,1))},
}, "tint": "core"}

S["thumbs-up"] = {"dur": 500, "src": "04 Thumb Like (1404)", "root": {"o": "vb 3 16",
    "r": k((67,0,"0.17,0.17,0,1"),(317,-13.9,"0,0,0.83,0.83"),(400,0)),
    "s": k((67,1,"0.17,0.17,0,1"),(317,1.06,"0,0,0.83,0.83"),(400,1))}, "tint": "hand"}

S["trash"] = {"dur": 700, "src": "Delete (2721)", "parts": {
  "lid": {"o": "vb 9 4",
    "ty": k((83,0,"0.33,0,0.09,1"),(300,-3.6,"0.91,0,0.83,0.83"),(467,1.2,"0.17,0.17,0.83,0.83"),(683,0)),
    "sx": k((0,1),(183,0.85,"0.3,0,0.83,1"),(467,0.85,"0.17,0.17,0.83,0.83"),(567,1)),
    "sy": k((0,1,"0.33,0,0.83,1"),(183,0.85,None),(467,0.85,None),(600,1))},
  "can": {"o": "vb 9 16.5",
    "ty": k((0,0,EI),(183,1,None),(467,1,None),(617,0)),
    "sx": k((0,1),(183,0.85,"0.3,0,0.83,1"),(467,0.85,"0.17,0.17,0.83,0.83"),(567,1)),
    "sy": k((0,1,"0.33,0,0.83,1"),(183,0.85,None),(467,0.85,None),(517,0.75,None),(600,1))},
}, "tint": "can"}

S["user"] = {"dur": 1000, "src": "user (3986)", "root": {"o": "vb 9 16.5",
    "sx": k((0,1),(100,0.8),(550,1.15,"0.33,0,0.83,0.85"),(667,0.88,EO),(883,1.01),(1000,1)),
    "sy": k((0,1),(100,0.82),(550,1.15),(617,1.15,"0.33,0,0.83,1"),(733,0.9,EO),(950,1))}, "parts": {
  "head": {"o": "fb 50% 100%", "r": k((183,0),(500,10),(633,10),(800,0))},
}, "tint": "body"}

S = {name: to24(spec) for name, spec in S.items()}  # số viết ở trên theo khung 18

def sample(spec, dur):
    """Trả về list (pct, css) cho một phần."""
    frames = []
    n = max(2, round(dur / 1000 * FPS))
    for i in range(n + 1):
        t = dur * i / n
        r = sum(val(v, t) for kk, v in spec.items() if kk.startswith("r"))
        tx = sum(val(v, t) for kk, v in spec.items() if kk.startswith("tx"))
        ty = sum(val(v, t) for kk, v in spec.items() if kk.startswith("ty"))
        s = math.prod(val(v, t) for kk, v in spec.items() if kk == "s" or kk.startswith("s2"))
        sx = s * math.prod(val(v, t) for kk, v in spec.items() if kk.startswith("sx"))
        sy = s * math.prod(val(v, t) for kk, v in spec.items() if kk.startswith("sy"))
        css = []
        tf = []
        if abs(tx) > 1e-3 or abs(ty) > 1e-3: tf.append(f"translate({tx:.3f}px,{ty:.3f}px)")
        if abs(r) > 1e-3: tf.append(f"rotate({r:.2f}deg)")
        if abs(sx - 1) > 1e-4 or abs(sy - 1) > 1e-4: tf.append(f"scale({sx:.4f},{sy:.4f})")
        css.append("transform:" + (" ".join(tf) if tf else "none"))
        if "d" in spec: css.append(f"stroke-dashoffset:{val(spec['d'], t):.4f}")
        frames.append((100 * i / n, ";".join(css)))
    # gộp khung trùng liên tiếp
    out = []
    for i, f in enumerate(frames):
        if 0 < i < len(frames) - 1 and frames[i - 1][1] == f[1] == frames[i + 1][1]: continue
        out.append(f)
    return out

def origin(o):
    kind, x, y = o.split()
    if kind == "vb": return f"transform-box:view-box;transform-origin:{x}px {y}px"
    return f"transform-box:fill-box;transform-origin:{x} {y}"

css = []
meta = {}
for icon, sp in S.items():
    dur = sp["dur"]
    meta[icon] = {"dur": dur, "src": sp["src"]}
    blocks = []
    if "root" in sp:
        blocks.append(("root", '[data-root]', sp["root"]))
    for part, ps in sp.get("parts", {}).items():
        blocks.append((part, f'[data-part="{part}"]', ps))
    tint = sp.get("tint")
    if tint and tint in sp.get("parts", {}):
        blocks.append(("tint", '[data-part="tint"]', sp["parts"][tint]))
    dashParts = [p for p, ps in sp.get("parts", {}).items() if "d" in ps]
    meta[icon]["dash"] = dashParts
    for name, sel, ps in blocks:
        tracks = {kk: v for kk, v in ps.items() if kk != "o"}
        kf = sample(tracks, dur)
        an = f"m-{icon}-{name}"
        css.append(f"@keyframes {an}{{" + "".join(f"{p:.2f}%{{{c}}}" for p, c in kf) + "}")
        css.append(f'.mi[data-icon="{icon}"] {sel}{{{origin(ps["o"])}}}')
        lag = " calc(50ms / var(--speed,1))" if name == "tint" else ""
        css.append(f'.mi[data-icon="{icon}"].play {sel}{{animation:{an} calc({dur}ms / var(--speed,1)) linear{lag} both}}')
open("motion20.css", "w").write("\n".join(css))
# Dữ liệu cho website (motion/keyframes/custom.json): track gốc, website tự lấy mẫu bằng Web Animations API.
def pack(ps): return {kk: (v if kk == "o" else [[t, round(x, 3), e] for t, x, e in v]) for kk, v in ps.items()}
custom = {}
for icon, sp in S.items():
    c = {"dur": sp["dur"], "src": sp["src"]}
    if "root" in sp: c["root"] = pack(sp["root"])
    if "parts" in sp: c["parts"] = {p: pack(ps) for p, ps in sp["parts"].items()}
    if sp.get("tint") in sp.get("parts", {}): c["tint"] = sp["tint"]
    custom[icon] = c
os.makedirs("../../motion/keyframes", exist_ok=True)
# Giữ chuyển động Healing làm tay ghi thẳng vào custom.json (src bắt đầu bằng "Healing", 17/12/2026).
_old = "../../motion/keyframes/custom.json"
if os.path.exists(_old):
    for k, v in json.load(open(_old)).items():
        if k not in custom and str(v.get("src", "")).startswith("Healing"): custom[k] = v
json.dump(custom, open("../../motion/keyframes/custom.json", "w"), separators=(",", ":"), ensure_ascii=False)
json.dump(meta, open("meta20.json", "w"))
print(len("\n".join(css)) // 1024, "KB")
