#!/usr/bin/env python3
"""Đo ngược dàn đèn của một style từ một quả cầu nhựa màu rực trong ảnh mẫu.

  python -I do-den.py <ảnh mẫu> <tâm x> <tâm y> <bán kính> <thư mục ra> [trái|phải|trên|dưới ...]

Tâm và bán kính tính bằng pixel. Cầu phải là một màu thật rực (đỏ, xanh dương, xanh lá): kênh màu nhỏ nhất gần như bằng 0,
nên phần có ở kênh đó chính là ánh phản chiếu của đèn. Các chữ ở cuối là phía bị vật khác che, sẽ bỏ qua khi tính.
In ra hướng (phải, lên, về phía máy ảnh) và độ sáng của từng vùng đèn, rồi đưa vào DEN trong kit3d.py; ra env.png là bản đồ
ánh sáng quanh vật (giữa ảnh là phía máy ảnh) và den.png để so quả cầu thật với quả cầu tính lại.
Cần: numpy pillow scipy.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.optimize import nnls

if len(sys.argv) < 6:
    raise SystemExit(__doc__)
cx, cy, R = (float(a) for a in sys.argv[2:5])
RA = Path(sys.argv[5]).resolve()
RA.mkdir(parents=True, exist_ok=True)
CHE = set(sys.argv[6:])
N = 64
rgb = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(float) / 255
lin = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
g = (np.arange(N) + 0.5) / N * 2 - 1
X, Y = np.meshgrid(g, -g)
rr = X * X + Y * Y
b = 2 * R / N
o = np.stack([[lin[int(cy - R + i * b) : int(cy - R + (i + 1) * b) + 1, int(cx - R + j * b) : int(cx - R + (j + 1) * b) + 1].mean((0, 1)) for j in range(N)] for i in range(N)])
ok = rr < 0.93
for phia, bo in (("trái", X < -0.62), ("phải", X > 0.62), ("trên", Y > 0.62), ("dưới", Y < -0.62)):
    if phia in CHE:
        ok &= ~bo
tb = o[ok].mean(0)
lon, nho = int(tb.argmax()), int(tb.argmin())
bong, khuech = o[..., nho], o[..., lon] - o[..., nho]  # phần phản chiếu, phần màu của nhựa

n = np.stack([X, Y, np.sqrt(np.clip(1 - rr, 0, 1))], -1)[ok]
v = np.array([0, 0, 1.0])


def cau_deu(k):
    i = np.arange(k) + 0.5
    ph, th = np.arccos(1 - 2 * i / k), np.pi * (1 + 5**0.5) * i
    return np.stack([np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)], -1)


W, C, B = cau_deu(1200), cau_deu(150), 150
dw = 4 * np.pi / len(W)
M = np.zeros((len(W), B))
M[np.arange(len(W)), (W @ C.T).argmax(1)] = 1
nl = np.clip(n @ W.T, 0, 1)
nv = n[:, 2:3]
A_mau = 0.62 * nl * dw / np.pi @ M
tot = None
for nham in (0.2, 0.25, 0.3, 0.35, 0.4, 0.5):
    al = nham**2
    H = W + v
    H = H / np.linalg.norm(H, axis=-1, keepdims=True)
    nh, vh = np.clip(n @ H.T, 0, 1), np.clip(H @ v, 0, 1)[None]
    k = al / 2
    A_bong = al**2 / (np.pi * (nh**2 * (al**2 - 1) + 1) ** 2) / ((nl * (1 - k) + k) * (nv * (1 - k) + k) + 1e-6) / 4 * (0.04 + 0.96 * (1 - vh) ** 5) * nl * dw @ M
    L, _ = nnls(np.vstack([A_mau, 6 * A_bong, 0.02 * np.eye(B)]), np.r_[khuech[ok], 6 * bong[ok], np.zeros(B)])
    e = np.sqrt(np.mean((A_mau @ L - khuech[ok]) ** 2)) + 3 * np.sqrt(np.mean((A_bong @ L - bong[ok]) ** 2))
    if tot is None or e < tot[0]:
        tot = (e, nham, L, A_mau @ L, A_bong @ L)
e, nham, L, p_mau, p_bong = tot
print(f"Độ nhám của cầu khoảng {nham}; sai số {e:.4f}")
for k in np.argsort(-L)[:14]:
    print("hướng ({:.2f}, {:.2f}, {:.2f})  sáng {:.2f}".format(*C[k], L[k]))
vung = {"trên": C[:, 1] > 0.5, "dưới": C[:, 1] < -0.5, "trái": C[:, 0] < -0.5, "phải": C[:, 0] > 0.5, "trước": C[:, 2] > 0.5, "sau": C[:, 2] < -0.5}
print("Tổng theo phía:", ", ".join(f"{t} {L[m].sum():.0f}" for t, m in vung.items()))


def ra_anh(x):
    return (np.where(x <= 0.0031308, x * 12.92, 1.055 * np.clip(x, 0, 1) ** (1 / 2.4) - 0.055) * 255).clip(0, 255).astype(np.uint8)


def o_vuong(p):
    t = np.ones((N, N))
    t[ok] = p
    return t


Image.fromarray(ra_anh(np.hstack([o_vuong(khuech[ok]), o_vuong(p_mau), o_vuong(bong[ok] * 4), o_vuong(p_bong * 4)]))).resize((N * 16, N * 4), 0).save(RA / "den.png")
lo, la = np.meshgrid((np.arange(360) + 0.5) / 180 * np.pi - np.pi, np.pi / 2 - (np.arange(180) + 0.5) / 180 * np.pi)
huong = np.stack([np.cos(la) * np.sin(lo), np.sin(la), np.cos(la) * np.cos(lo)], -1)
Image.fromarray(ra_anh(np.clip(L[(huong @ C.T).argmax(-1)] / np.percentile(L, 97), 0, 1))).resize((1080, 540), 0).save(RA / "env.png")
