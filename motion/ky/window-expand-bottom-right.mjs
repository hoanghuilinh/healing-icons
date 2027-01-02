import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { duongHop } from "./square-caret-down.mjs";
// ===== Dùng chung cho window-expand-bottom-right, -top-left, -top-right: căn phòng hở góc, ô là nhân vật ở góc hở, mũi tên chỉ ra xa ô =====
// Phòng dời, xoay cả mảnh (`khung`); ô dời, xoay (`o`) và đổi cỡ thật bằng dáng; mũi tên luôn cách mặt ô ở phía đuôi và cách vách ở phía chóp ít nhất `khe`.
const RAD = Math.PI / 180, s = (n) => `${+n.toFixed(4)}`, NUA = 3.6667, BO = 2.6667;
/** Khoảng cách từ [x, y] tới hộp bo góc nửa cỡ a, b, tâm 0 (âm là ở trong). */
const xaHop = (x, y, a, b, r = BO) => { const u = Math.abs(x) - a + r, v = Math.abs(y) - b + r; return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - r; };
const nguoc = ([x, y], [cx, cy, r], [ox, oy]) => { const u = x - ox - cx, v = y - oy - cy, c = Math.cos(r * RAD), k = Math.sin(r * RAD); return [u * c + v * k + ox, v * c - u * k + oy]; };
/** huong [±1, ±1]: mũi chỉ về đâu. o: { tx, ty, r, w, h (rộng thêm, cao thêm), p (số: hai cạnh phía mũi vồng bằng mấy phần h); w là số thì cũng tính theo h, [lúc thấp, lúc cao] thì hai tỉ lệ }, neo: cạnh nào của ô đứng yên lúc đổi cỡ ([1, 1]: góc trên trái), goc: gốc xoay; khung: { tx, ty, r }; ten: { mui, duoi, cup }; h: cả khối. */
export const phongO = (dur, [a, b], { o, neo = [0, 0], goc, khung = {}, ten, h, khe = 0.72, nac = [0.35, 0.35] }) => {
  const P = (x, y) => `${s(12 + a * (x - 12))} ${s(12 + b * (y - 12))}`, X = (x) => s(12 + a * (x - 12)), Y = (y) => s(12 + b * (y - 12)), w = a * b > 0 ? 1 : 0, tam = [12 - a * 4.6667, 12 - b * 4.6667];
  const T = { chop: [12 + a * 4.3333, 12 + b * 4.3333], canh: [[12 + a * 0.3333, 12 + b * 4.3333], [12 + a * 4.3333, 12 + b * 0.3333]], duoi: [12 + a * 0.6667, 12 + b * 0.6667] }, D2 = Math.SQRT1_2;
  const KHUNG = `M${P(14.3333, 3.6667)}H${X(17.6667)}A2.6667 2.6667 0 0 ${w} ${P(20.3333, 6.3333)}V${Y(17.6667)}A2.6667 2.6667 0 0 ${w} ${P(17.6667, 20.3333)}H${X(6.3333)}A2.6667 2.6667 0 0 ${w} ${P(3.6667, 17.6667)}V${Y(14.3333)}`;
  const TAM = "M6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667Z";
  const f = (m) => (m ? doc("tx", m, dur) : () => 0), so = (v) => typeof v === "number", H = f(o.h), W = so(o.w) || Array.isArray(o.w) ? () => 0 : f(o.w), g0 = goc ?? tam, nacH = giuNac(dur, (t) => [W(t), H(t)], nac), Q = (t) => { const [u, v] = nacH(t); return [so(o.w) || Array.isArray(o.w) ? +((so(o.w) ? o.w : o.w[+(v > 0)]) * v).toFixed(2) + 0 : u, v, +(Math.max(0, v) * (o.p ?? 0)).toFixed(2)]; }, nho = new Map();
  const F = dangNe(dur, "o", (t) => { const q = Q(t); nho.set(Math.round(t / (1000 / 60)), q); return q; }, [0.01, 0.01, 0.01], { up: "o", tranh: [o.tx, o.ty, o.r, h?.tx, h?.r].filter(Boolean) });
  const dang = (no) => ([u, v, p]) => duongHop(no)([b < 0 ? p : 0, a > 0 ? p : 0, b > 0 ? p : 0, a < 0 ? p : 0, NUA - 8.3333 + u / 2, NUA - 8.3333 + v / 2]).replace(/^M(\S+) (-?[\d.]+)/, (_, x, y) => `M${+(+x + tam[0] - 12 + (neo[0] * u) / 2).toFixed(2)} ${+(+y + tam[1] - 12 + (neo[1] * v) / 2).toFixed(2)}`);
  const [ox, oy, or, kx, ky, kr] = [o.tx, o.ty, o.r, khung.tx, khung.ty, khung.r].map(f);
  // Dáng trước, dáng sau quanh lúc t đều được tính, nên màn nào cũng giữ khe.
  const doiO = (t, p) => { const q = nguoc(p, [ox(t), oy(t), or(t)], g0), i = Math.round(t / (1000 / 60)); return Math.min(...[i - 1, i, i + 1].map((j) => { const [u, v, z] = nho.get(j) ?? [0, 0, 0]; return xaHop(q[0] - tam[0] - (neo[0] * u) / 2, q[1] - tam[1] - (neo[1] * v) / 2, NUA + u / 2, NUA + v / 2, Math.min(BO, NUA + Math.min(u, v) / 2)) - 0.45 * z; })) - 2; };
  const C = f(ten.cup), [M, D] = [ten.mui, ten.duoi].map(f);
  const vach = (t, m) => { const x = T.chop[0] + a * m * D2, y = T.chop[1] + b * m * D2, c = C(t) * RAD, l = 4; return Math.min(...[[0, 0], [l * Math.cos(c), l * Math.sin(c)], [l * Math.sin(c), l * Math.cos(c)]].map(([u, v]) => { const q = nguoc([x - a * u, y - b * v], [kx(t), ky(t), kr(t)], [12, 12]); return -xaHop(q[0] - 12, q[1] - 12, 8.3333, 8.3333) - 2; })); };
  const mui = (t) => { let m = M(t); if (t > 2 && t < dur - 2) while (vach(t, m) < khe && m > -3) m -= 0.02; return m; }, duoi = (t) => { let d = D(t); if (t > 2 && t < dur - 2) while (doiO(t, [T.duoi[0] + a * d * D2, T.duoi[1] + b * d * D2]) < khe && d < 12) d += 0.02; return d; };
  const n = Math.round(dur * 0.12), ghi = (g) => Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${g(t).toFixed(3)}`).join(", ");
  const K = tenKeo(dur, T, { mui: ghi(mui), duoi: ghi(duoi), cup: ten.cup }), cho = ({ tx, ty, r }) => Object.fromEntries(Object.entries({ tx, ty, r }).filter(([, v]) => v));
  delete K.chop;
  const ten2 = (c) => veTen(T, c);
  return {
    do: { mui, duoi, vach: (t) => vach(t, mui(t)), dai: (t) => 5.1854 + mui(t) - duoi(t), F },
    spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), khung: { o: "12 12", ...cho(khung) }, o: { o: g0.map(s).join(" "), ...cho(o) }, ...F.bp, ...nhe(K) }, { tron: true }),
    ve: {
      outline: net("khung", KHUNG) + lopDang(F, dang(0), "net", 2) + ten2(2), "outline-duo": net("khung", KHUNG) + mo(0.3, lopDang(F, dang(0), "mang", 2)) + lopDang(F, dang(0), "net") + ten2(1),
      fill: net("khung", KHUNG) + lopDang(F, dang(1), "mang", 2) + ten2(2), "fill-duo": mo(0.4, mang("khung", TAM, 2)) + lopDang(F, dang(1), "mang") + `<g data-lop="" transform="translate(${s(a * 0.6667)} ${s(b * 0.6667)})">${ten2(1)}</g>`,
    },
  };
};
export const gon = ({ spec, ve }) => ({ spec, ve });
/** Cùng mốc cho hai trục, hướng [a, b]. */
export const cheo = (m, [a, b]) => { const d = (k) => m.replace(/([LSOGF]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(k * v).toFixed(3)}`); return { tx: d(a), ty: d(b) }; };
// ===== window-expand-bottom-right: đô vật hích bụng =====
export const hich = (dur, { no, vong, lui, khung, ...c }) => phongO(dur, [1, 1], { ...c, neo: [1, 1], o: { ...cheo(lui, [1, 1]), w: 1, h: no, p: vong }, khung: cheo(khung, [1, 1]) });
export default {
  y: "Đô vật hích bụng: ô hóp bụng thu mình vào góc, mũi tên lùi sát theo, rồi ô ưỡn phắt ra to gần gấp rưỡi, bụng hích mũi tên văng đi, mũi tên húc góc làm cả mảnh khung bật rời ra, ô đứng phồng một nhịp, rồi xì hơi cho mũi tên và khung trả về",
  ...gon(hich(900, {
    no: "135S -1.1, 172L -1.1, 318S 3.6, 470L 3.6, 660S 0", vong: 0.05, lui: "180L 0, 330O -.9, 480L -.9, 680S .25, 810S 0",
    khung: "204L 0, 325S 2.35, 500L 2.35, 690S -.3, 810S 0", nac: [0.5, 0.5],
    ten: { mui: "135S -.9, 172L -.9, 330S 5, 480L 5, 690S -.3, 820S 0", duoi: "135S -.8, 178L -.8, 330O 1.4, 480L 1.4, 700S -.3, 820S 0", cup: "135S -5, 180L -5, 310O 5, 480L 5, 660S 0" },
  })),
};
