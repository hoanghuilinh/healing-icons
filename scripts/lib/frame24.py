"""Các bộ sinh chuyển động viết trước 31/12/2026 ghi số theo khung 18 x 18. to24 nhân gốc "vb" và quãng dịch tx, ty với 4/3
để ra dữ liệu khung 24 x 24; góc, tỉ lệ, thời gian giữ nguyên."""

K = 4 / 3


def _num(v):
    v = round(v * K, 3)
    return int(v) if v == int(v) else v


def _part(ps):
    out = {}
    for key, v in ps.items():
        if key == "o" and v.startswith("vb "):
            out[key] = "vb " + " ".join(str(_num(float(x))) for x in v[3:].split())
        elif key.startswith(("tx", "ty")):
            out[key] = [[p[0], _num(p[1]), *p[2:]] for p in v]
        else:
            out[key] = v
    return out


def to24(spec):
    out = dict(spec)
    if "root" in spec:
        out["root"] = _part(spec["root"])
    if "parts" in spec:
        out["parts"] = {name: _part(ps) for name, ps in spec["parts"].items()}
    return out
