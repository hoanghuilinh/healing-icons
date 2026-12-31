import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
// ===== Dùng chung: tấm bốn góc bo tròn đổi dáng tự do (folder-4, folder-5-open) =====
// Bốn cạnh là nét dài đổi độ dài thật, bốn góc là cung bán kính r đổi góc quét, ruột là hai tam giác và một nét chéo. Nét luôn dày 2, góc luôn tròn dù tấm nghiêng, dẹt hay lật.
const RAD = Math.PI / 180, DAI = 30, QUET = 170, so = (n) => +n.toFixed(4);
const cungR = (r) => "M12 12" + Array.from({ length: QUET / 10 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A${r} ${r} 0 0 1 ${so(12 + r * Math.sin(u))} ${so(12 + r * (1 - Math.cos(u)))}`; }).join("");
/** Bộ phận của tấm. f(t) trả về bốn đỉnh nhọn [trên trái, trên phải, dưới phải, dưới trái]; r: bán kính góc; them: { up, op }. */
export const tam = (dur, ten, f, r, { up, op } = {}) => {
  const hinh = (t) => {
    const P = f(t), dt = P.reduce((s, [x, y], i) => { const [a, b] = P[(i + 1) % 4]; return s + x * b - a * y; }, 0) / 2, dau = dt < 0 ? -1 : 1;
    const huong = P.map(([x, y], i) => { const [a, b] = P[(i + 1) % 4], l = Math.hypot(a - x, b - y) || 1e-6; return [(a - x) / l, (b - y) / l, l]; });
    // Góc i nằm giữa cạnh i-1 và cạnh i.
    const G = P.map((p, i) => { const u = huong[(i + 3) % 4], v = huong[i], re = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))), tg = Math.tan(Math.min(re, QUET * RAD) / 2), k = Math.min(1, (0.48 * Math.min(u[2], v[2])) / (r * tg)); return { p, u, v, re, k, tl: r * tg * k }; });
    const trong = P.map(([x, y], i) => { const { u, v, re, k: q } = G[i], s = Math.max(0.05, Math.abs(u[0] * v[1] - u[1] * v[0])), k = Math.max(0.05, r * q * (1 - Math.cos(re / 2))) / s; // đỉnh ruột nằm đúng trên cung góc
      return [x + (v[0] - u[0]) * k, y + (v[1] - u[1]) * k]; });
    const day = Math.abs(dt) / Math.max(huong[0][2], huong[1][2]), sau = Math.min(2.2, day / 2), giua = P.map(([x, y], i) => { const { u, v } = G[i], k = sau / Math.max(0.05, Math.abs(u[0] * v[1] - u[1] * v[0])); return [x + (v[0] - u[0]) * k, y + (v[1] - u[1]) * k]; });
    return { P, dau, huong, G, trong, giua, day };
  };
  const k0 = (g) => { const o = khung(dur, "12 12", up, (t) => g(hinh(t))); return { ...o, ...(op ? { op } : {}) }; };
  const doan = ([x, y], [a, b]) => ({ tx: x - 12, ty: y - 12, r: Math.atan2(b - y, a - x) / RAD, d: (1 - Math.max(0.01, Math.hypot(a - x, b - y)) / (DAI + 12)) / 1.01 });
  // Góc quay tính liền mạch để không giật vòng giữa hai khung.
  const lien = (p) => { if (!p.r) return p; let truoc = null; p.r = p.r.split(", ").map((m) => { const [t, v] = m.split(" "); let x = +v; if (truoc !== null) x -= 360 * Math.round((x - truoc) / 360); truoc = x; return `${t} ${x.toFixed(4)}`; }).join(", "); return p; };
  const B = {};
  for (const i of [0, 1, 2, 3]) {
    B[`${ten}c${i}`] = lien(k0(({ P, G, huong }) => { const [x, y] = P[i], [a, b] = P[(i + 1) % 4], u = huong[i], m = G[i].tl, n = G[(i + 1) % 4].tl; return doan([x + u[0] * m, y + u[1] * m], [a - u[0] * n, b - u[1] * n]); }));
    B[`${ten}g${i}`] = lien(k0(({ G, dau }) => { const { p, u, re, k, tl } = G[i]; return { tx: p[0] - u[0] * tl - 12, ty: p[1] - u[1] * tl - 12, r: Math.atan2(u[1], u[0]) / RAD, sx: k, sy: k * dau * Math.min(1, re / 0.5), d: (1 - Math.min(QUET, re / RAD) / QUET) / 1.01 }; }));
  }
  const tamGiac = (i) => { const p = lien(k0(({ trong }) => { const A = trong[i], X = trong[(i + 1) % 4], Y = trong[(i + 3) % 4], a = (X[0] - A[0]) / 10, b = (X[1] - A[1]) / 10, c = (Y[0] - A[0]) / 10, d = (Y[1] - A[1]) / 10, D = a * d - b * c, sx = Math.hypot(a, b); return { tx: A[0] - 12, ty: A[1] - 12, r: Math.atan2(b, a) / RAD, k: Math.atan((a * c + b * d) / (Math.abs(D) < 1e-4 ? 1e-4 : D)) / RAD, sx, sy: D / sx }; })); return p; };
  B[`${ten}t0`] = tamGiac(0); B[`${ten}t2`] = tamGiac(2);
  B[`${ten}x`] = lien(k0(({ giua, day }) => ({ ...doan(giua[1], giua[3]), sy: Math.min(2, day / 2 + 0.5) / 2 })));
  return B;
};
/** Vẽ tấm. Đoạn v4v-8 ở cuối nét cạnh không bao giờ được vẽ, chỉ để khung bao rộng ra cho mép nét nghiêng khỏi răng cưa. c: 1, 2 hoặc "den" (trong mặt nạ). ruot, vien: lấy phần nào. */
export const veTam = (ten, r, c = 1, { ruot = true, vien = true } = {}) => {
  const mau = c === "den" ? (s) => s.replace(/stroke="currentColor"/g, 'stroke="#000"').replace(/fill="currentColor"/g, 'fill="#000"') : (s) => s, m = c === "den" ? 1 : c;
  const N = `M12 12h${DAI}v4v-8`, C = cungR(r), ii = [0, 1, 2, 3];
  return mau((ruot ? mang(ten + "t0", "M12 12h10l-10 10z", m, AN) + mang(ten + "t2", "M12 12h10l-10 10z", m, AN) + net(ten + "x", N, m, AN).replace('stroke-width="2"', 'stroke-width="4"') : "") + (vien ? ii.map((i) => net(`${ten}c${i}`, N, m, AN) + net(`${ten}g${i}`, C, m, AN)).join("") : ""));
};
/** Bật phần động, tắt phần nghỉ. */
export const hien = (dur) => `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
export const nghi = (dur) => `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1`;
// ===== folder-4 =====
const LUNG = "M20.3333 7C20.3333 6.264 19.736 5.6667 19 5.6667H11L9.7253 3.6267C9.4813 3.2373 9.0547 3 8.5947 3H5C4.264 3 3.6667 3.5973 3.6667 4.3333V7", LUNGT = "M3.6667 8c.552 0 1-.448 1-1V4.3333c0-.184.1493-.3333.3333-.3333h3.5933c.116 0 .2227.0587.284.1573l1.2747 2.04c.1827.292.5027.4707.848.4707h8c.184 0 .3333.1493.3333.3333 0 .552.448 1 1 1s1-.448 1-1c0-1.2867-1.0467-2.3333-2.3333-2.3333h-7.4453l-.9813-1.5693c-.428-.688-1.168-1.0973-1.9787-1.0973H5c-1.2867 0-2.3333 1.0467-2.3333 2.3333v2.6667c0 .552.448 1 1 1Z";
const LUNGD = "M5.3333 2C4.0451 2 3 3.0451 3 4.3333V14H21V7C21 5.7117 19.9549 4.6667 18.6667 4.6667H11.5543L10.5727 3.0956C10.1467 2.4158 9.4006 2 8.5947 2H5.3333Z";
const TRUOC = "M3.8907 10.3333H20.1093C20.928 10.3333 21.5533 11.064 21.4267 11.872L20.176 19.872C20.0747 20.5213 19.516 21 18.8587 21H5.1413C4.484 21 3.9253 20.5213 3.824 19.872L2.5733 11.872C2.4467 11.064 3.072 10.3333 3.8907 10.3333Z";
const TRUOCT = "M21.8813 10.1493c-.444-.5187-1.0893-.816-1.772-.816H3.8907c-.6827 0-1.328.2973-1.772.816-.444.5187-.6387 1.2027-.532 1.8773l1.2507 8c.18 1.1427 1.148 1.9733 2.3053 1.9733H18.86c1.156 0 2.1253-.8307 2.3053-1.9733l1.2507-8c.1053-.6747-.088-1.3587-.532-1.8773Z";
const TRUOCD = "M1.5853 12.0265C1.3637 10.6113 2.4588 9.3333 3.8907 9.3333H20.1093C21.5413 9.3333 22.6364 10.6116 22.4145 12.0269L21.164 20.0261C20.9868 21.162 20.0091 22 18.8587 22H5.1413C3.9909 22 3.0133 21.1621 2.836 20.0264Z";
const R4 = 1.3333;
/** cao: mép trên mặt trước ở độ cao nào (nghỉ 10,3333; bản lề ở 21, quá 21 là đã ngả lật ra nằm trên mặt bàn); xoe: mép trên rộng thêm mỗi bên bao nhiêu (gần người xem thì rộng); lui: lưng ngả ra sau, tỉ lệ cao quanh y 10,3. */
export const nga4 = (dur, { cao, xoe, lui }) => {
  const C = track("tx", `0L 10.3333, ${cao}`, dur), X = track("tx", xoe, dur), L = track("sy", lui, dur), op = hien(dur);
  const chan = (x) => ({ ...khung(dur, `${x} 7`, undefined, (t) => { const y = tai(C, t), y7 = 10.3 - 3.3 * tai(L, t), cuoi = y < 17 ? y - 3.3333 : Math.min(20.4, 13.6667 + (y - 17) * 1.9); return { ty: y7 - 7, d: (1 - Math.max(0.02, cuoi - y7) / 14) / 1.01 }; }), op });
  return { yen: { o: "12 21", op: nghi(dur) }, lung: { o: "12 10.3", sy: lui }, day: { o: "12 21" }, cp: chan(20.3333), ct: chan(3.6667), ...tam(dur, "m", (t) => { const y = tai(C, t), x = tai(X, t); return [[2.3328 - x, y], [21.6672 + x, y], [20, 21], [4, 21]]; }, R4, { op }) };
};
const chan = (c) => net("cp", "M20.3333 7v14", c, AN) + net("ct", "M3.6667 7v14", c, AN);
const DUR = 960;
export default {
  y: "Mặt trước ép sát vào lưng lấy đà rồi đổ ngả ra phía người xem, mép trên xoè rộng, khựng lại một nhịp, rồi bị giật khép phập làm cả bìa dúi xuống, mặt trước dội hé ra một cái rồi mới khít",
  spec: spec(DUR, {
    root: { o: "12 22", sy: "150O .95, 190L .95, 310O 1, 560L 1, 615O .89, 715G 1.02, 800G .985, 880G 1", sx: "560L 1, 615O 1.03, 715G .99, 800G 1" },
    ...nga4(DUR, { cao: "150O 9.9, 190L 9.9, 370F 15.5, 430O 14.6, 480G 15.2, 565F 9.8, 660O 12, 755F 10.1, 840G 10.3333", xoe: "150O -.7, 190L -.7, 370F 1.2, 480L 1.2, 565F -.5, 660O .3, 755F -.1, 840G 0", lui: "150O 1.03, 190L 1.03, 385G .87, 480L .87, 565F 1.06, 690G .99, 800G 1" }),
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG, 2) + chan(2) + net("yen", TRUOC) + veTam("m", R4, 1, { ruot: false }),
    "outline-duo": mo(0.3, mang("yen", TRUOC, 2), veTam("m", R4, 2, { vien: false })) + net("lung", LUNG) + chan(1) + net("yen", TRUOC) + veTam("m", R4, 1, { ruot: false }),
    fill: mang("lung", LUNGT, 2) + chan(2) + mang("yen", TRUOCT) + veTam("m", R4),
    "fill-duo": mo(0.4, mang("yen", TRUOCD, 2), veTam("m", R4, 2)) + khoet(den("yen", TRUOCD) + veTam("m", R4, "den"), mang("lung", LUNGD) + mang("day", "M3 9.5H21V19.9A1.4 1.4 0 0 1 19.6 21.3H4.4A1.4 1.4 0 0 1 3 19.9Z")),
  },
};
