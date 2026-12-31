# Tự sinh chuyển động cả khối cho icon Healing ghép được với Iconly (mức Sát nhất và Trung bình).
# Không chép keyframe: đọc animation Iconly khớp nhất, nhận dạng KIỂU chuyển động chính (lật, xoay,
# lắc, nhảy, nhún, phồng) cùng thời điểm và biên độ, rồi dựng lại bằng đường cong mẫu của Healing.
# Vào: references/iconly-animations (zip ở repo riêng healing-references), assign.json của
# scripts/references-match (WORK, mặc định /tmp/hl-match). Ra: motion/keyframes/auto.json.
#   python3 scripts/motion-ref-v1/auto.py
import json, math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))
from frame24 import to24
from unflip import no_flip, unflip

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "../..")
REF = os.path.join(ROOT, "references/iconly-animations")
WORK = os.environ.get("WORK", "/tmp/hl-match")
E, EI, EO, EIO = "0.33,0,0.67,1", "0.33,0,0.83,0.83", "0.17,0,0.67,1", "0.65,0,0.35,1"
MAX_MS = 1100

def tracks(lottie):
    """Mọi track transform (layer ks và group tr): (loại, [(ms, [giá trị])]). Bỏ hạt (scale từ / về 0)."""
    fr, ip = lottie["fr"], lottie["ip"]
    out = []
    def add(kind, prop, depth=0):
        if not isinstance(prop, dict) or not prop.get("a"): return
        kf = []
        for k in prop["k"]:
            if "s" not in k: continue
            v = k["s"] if isinstance(k["s"], list) else [k["s"]]
            if v and isinstance(v[0], dict): return
            kf.append(((k["t"] - ip) / fr * 1000, [float(x) for x in v]))
        if len(kf) >= 2: out.append((kind + ("~" if depth > 2 else ""), kf))
    def walk(items, depth=1):
        # depth > 2: group lồng sâu, thường là một bộ phận nhỏ chứ không phải cả icon
        for it in items or []:
            if it.get("ty") == "gr": walk(it.get("it"), depth + 1)
            elif it.get("ty") == "tr":
                for kind in ("r", "s"): add(kind, it.get(kind), depth)
    for L in lottie.get("layers", []):
        ks = L.get("ks", {})
        for kind in ("r", "s", "p"): add(kind, ks.get(kind))
        walk(L.get("shapes"))
    keep = []
    for kind, kf in tracks_filter(out): keep.append((kind, kf))
    return keep

def tracks_filter(ts):
    for kind, kf in ts:
        if kind.startswith("s") and any(abs(v[0]) < 5 and abs(v[1] if len(v) > 1 else v[0]) < 5 for _, v in kf):
            continue  # hạt xuất hiện / biến mất
        yield kind, kf

def span(kf, base):
    """Khoảng thời gian track thực sự khác giá trị đầu."""
    moving = [t for t, v in kf if any(abs(a - b) > 0.5 for a, b in zip(v, base))]
    if not moving: return None
    i0 = max(0, [t for t, _ in kf].index(moving[0]) - 1)
    return kf[i0][0], min(MAX_MS, max(t for t, _ in kf if t >= moving[-1]) if moving else kf[-1][0])

def classify(lottie):
    flip = spin = wig = move = squash = pop = None
    for kind, kf in tracks(lottie):
        deep = kind.endswith("~"); kind = kind.rstrip("~")
        base = kf[0][1]
        sp = span(kf, base)
        if not sp: continue
        t0, t1 = max(0, sp[0]), sp[1]
        if t1 - t0 < 120: continue
        t1 = max(t1, t0 + 500)  # ngắn hơn thì giật; lò xo cần đủ thời gian lắng
        if kind == "s":
            xs = [v[0] / 100 for _, v in kf]; ys = [(v[1] if len(v) > 1 else v[0]) / 100 for _, v in kf]
            if min(xs) < -0.3 and not flip: flip = ("x", t0, t1)
            elif min(ys) < -0.3 and not flip: flip = ("y", t0, t1)
            else:
                mn = (min(xs), min(ys)); mx = max(max(xs), max(ys))
                if min(mn) < 0.97 and min(mn) > 0.3:
                    amt = (round(max(0.7, mn[0]), 2), round(max(0.7, mn[1]), 2))
                    if not squash or min(amt) < min(squash[0]): squash = (amt, t0, t1)
                if mx > 1.05 and (not pop or mx > pop[0]): pop = (min(1.25, round(mx, 2)), t0, t1)
        elif kind == "r":
            vs = [v[0] - base[0] for _, v in kf]
            end, amp = vs[-1], max(abs(x) for x in vs)
            if abs(end) >= 45 and not deep:
                if not spin or abs(end) > abs(spin[0]): spin = (end, t0, t1)
            elif amp >= 4 or (deep and abs(end) >= 45):
                flips = sum(1 for a, b in zip(vs, vs[1:]) if a * b < 0)
                if deep and abs(end) >= 45: amp, flips = 10, 2  # bộ phận nhỏ quay: cả icon chỉ lắc nhẹ
                if not wig or amp > wig[0]: wig = (min(18, amp), max(1, min(4, flips)), t0, t1)
        elif kind == "p":
            d = [(v[0] - base[0], v[1] - base[1]) for _, v in kf]
            far = max(d, key=lambda q: math.hypot(*q))
            if math.hypot(*far) >= 20 and (not move or math.hypot(*far) > math.hypot(*move[0])):
                move = (far, t0, t1)
    return flip, spin, wig, move, squash, pop

def sp(name): return "spring:" + name

def k(*pts): return [[round(p[0]), round(p[1], 3), p[2] if len(p) > 2 else E] for p in pts]

def build(feat):
    flip, spin, wig, move, squash, pop = feat
    root, kind = {"o": "vb 9 9"}, None
    # Bản 2 (09/12/2026): đoạn về đích dùng lò xo ("spring:<tên>", motion/springs.json) thay cho nảy tính tay.
    if flip:
        ax, t0, t1 = flip; m = (t0 + t1) / 2
        root["sx" if ax == "x" else "sy"] = k((t0, 1, EIO), (m, -1, sp("snappy")), (t1, 1)); kind = "flip"
    elif spin:
        end, t0, t1 = spin; d = t1 - t0
        if abs(end) >= 135:
            a = 360 if end > 0 else -360
            root["r"] = k((t0, 0, sp("snappy")), (t1, a)); kind = "spin"
        else:
            a = 25 if end > 0 else -25
            root["r"] = k((t0, 0, EO), (t0 + 0.3 * d, a, sp("wobbly")), (t1, 0)); kind = "tilt"
    elif wig:
        amp, n, t0, t1 = wig; d = t1 - t0
        root["r"] = k((t0, 0, EO), (t0 + min(80, 0.15 * d), amp * 0.9, sp("shake")), (t1, 0)); kind = "wiggle"
    elif move:
        (dx, dy), t0, t1 = move; d = t1 - t0
        L = math.hypot(dx, dy); u = min(3.4, L * 18 / 512 * 0.5)
        ux, uy = dx / L * u, dy / L * u
        if abs(ux) > 0.2: root["tx"] = k((t0, 0, EO), (t0 + 0.35 * d, ux, sp("bouncy")), (t1, 0))
        if abs(uy) > 0.2: root["ty"] = k((t0, 0, EO), (t0 + 0.35 * d, uy, sp("bouncy")), (t1, 0))
        kind = "move"
    if squash:
        (ax, ay), t0, t1 = squash; d = t1 - t0
        if ay < ax: root["o"] = "vb 9 16.5" if kind in (None, "move") else root["o"]
        root["sx2"] = k((t0, 1), (t0 + 0.3 * d, ax, sp("wobbly")), (t1, 1))
        root["sy2"] = k((t0, 1), (t0 + 0.3 * d, ay, sp("wobbly")), (t1, 1))
        kind = kind or "squash"
    elif pop and not kind:
        mx, t0, t1 = pop; d = t1 - t0
        root["s"] = k((t0, 1, EO), (t0 + 0.3 * d, mx, sp("wobbly")), (t1, 1)); kind = "pop"
    if not kind: return None
    dur = max(p[0] for kk, v in root.items() if kk != "o" for p in v)
    return to24({"dur": int(dur), "kind": kind, "root": root})  # số trong hàm này theo khung 18

if __name__ == "__main__":
    idx = {a["id"]: a for a in json.load(open(os.path.join(REF, "index.json")))}
    assign = json.load(open(os.path.join(WORK, "assign.json")))
    custom = json.load(open(os.path.join(ROOT, "motion/keyframes/custom.json")))
    out, stat = {}, {}
    nf = no_flip()
    for name, a in sorted(assign.items()):
        if a["tier"] > 1 or name in custom: continue
        src = a["c"][0][0]
        spec = build(classify(json.load(open(os.path.join(REF, idx[src]["file"])))))
        if not spec: stat["none"] = stat.get("none", 0) + 1; continue
        if name in nf and spec["kind"] == "flip": unflip(spec, nf[name])
        spec["src"] = f'{idx[src]["name"]} ({src})'
        out[name] = spec; stat[spec["kind"]] = stat.get(spec["kind"], 0) + 1
    json.dump(out, open(os.path.join(ROOT, "motion/keyframes/auto.json"), "w"), separators=(",", ":"), ensure_ascii=False)
    print(len(out), "icon", stat, os.path.getsize(os.path.join(ROOT, "motion/keyframes/auto.json")) // 1024, "KB")
