import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung: hộp có mũi tên và vạch tường (layout-move-to-*, sidebar-*-hide, -show cùng khung 19,33 x 16,67) =====
// Mọi quãng viết theo hướng mũi chỉ u: dương là tới trước; ngang v là bên phải của u. Cả hộp dời bằng `root`, nên mũi và vạch tính trong hộp.
// H: { ten: { chop, canh, duoi } lúc nghỉ, tuong: [x, y] giữa vạch, nua: nửa chiều dài vạch }.
const V = (x, y, a, b, c, d) => ({ ten: { chop: [x, y], canh: [[x - 2.828 * (a - b), y - 2.828 * (b + a)], [x - 2.828 * (a + b), y - 2.828 * (b - a)]], duoi: [x - a * c, y - b * c] }, tuong: [x + a * d, y + b * d], nua: a ? 4.3333 : 5.6667 });
export const HOP = { duoi: V(12, 12.6667, 0, 1, 5.3333, 3.6667), tren: V(12, 11.3333, 0, -1, 5.3333, 3.6667), trai: V(11, 12, -1, 0, 6, 4.6667), phai: V(13, 12, 1, 0, 6, 4.6667) };
const s = (n) => `${+n.toFixed(2) + 0}`, RAD = Math.PI / 180;
const huong = ({ chop: [x, y], duoi: [p, q] }) => { const l = Math.hypot(x - p, y - q); return { l, a: (x - p) / l, b: (y - q) / l }; };
/** Vạch thẳng, dùng khi vạch chỉ dời và ngả. Dáng vạch là các điểm Bezier bậc ba [ngang, tới trước] tính từ giữa vạch. */
export const thang = (H) => () => [-1, -0.33, 0.33, 1].map((k) => [k * H.nua, 0]);
/** Ván kẹp một đầu: đầu phía ngang dương đứng yên, đầu kia chúi tới b, bật ngược khi b âm. */
export const van = (H) => ([b]) => { const L = 2 * H.nua, l = L - (0.5 * b * b) / L, x = (k) => H.nua - k * l; return [[x(0), 0], [x(0.3), 0], [x(0.62), b * 0.42], [x(1), b]]; };
/** Cục u ở giữa vạch cao h, hai đầu cụp ngược lại một chút. */
export const u = (H) => ([h]) => { const n = H.nua, e = -0.4 * h; return [[-n, e], [-2.7, e], [-2, h], [0, h], [2, h], [2.7, e], [n, e]]; };
/**
 * ten: mốc mui, duoi (quãng đầu và đuôi đi tới, tính dọc thân), lech (đuôi dạt ngang), nghieng (độ, xoay quanh đuôi), cup (cánh gập về thân).
 * vach: { o, tx, ty, r: vạch dời, ngả; cong: mốc của dáng; dang: hàm dáng, mặc định thẳng; nac }. root: cả hộp. cham: khe nhỏ nhất giữa mũi và vạch; mũi bị giữ lại chứ không đâm vào vạch.
 * Trả { spec, ve, do }: do chỉ để đo khe.
 */
export const mocTuong = (dur, H, { ten, vach = {}, root, cham = 0.62 }) => {
  const T = H.ten, { l, a, b } = huong(T), K = Object.fromEntries(["mui", "duoi", "lech", "nghieng", "cup"].map((k) => [k, ten[k] ? doc("tx", ten[k], dur) : () => 0]));
  const { dang = thang(H), cong, nac = 0.22, o = H.tuong.map(s).join(" "), ...doi } = vach, [ox, oy] = o.split(" ").map(Number), C = cong ? doc("tx", cong, dur) : () => 0, W = Object.fromEntries(["tx", "ty", "r"].map((k) => [k, doi[k] ? doc("tx", doi[k], dur) : () => 0]));
  const tuyet = (p) => p.map(([v, f]) => [H.tuong[0] + a * f - b * v, H.tuong[1] + b * f + a * v]);
  const diem = (t) => { const p = tuyet(dang([C(t)])), R = W.r(t) * RAD, ra = []; for (let i = 0; i + 3 < p.length; i += 3) for (let k = 0; k <= 1; k += 0.04) { const w = [(1 - k) ** 3, 3 * k * (1 - k) ** 2, 3 * k * k * (1 - k), k ** 3], [x, y] = [0, 1].map((j) => w.reduce((g, c, n) => g + c * p[i + n][j], 0)); ra.push([ox + (x - ox) * Math.cos(R) - (y - oy) * Math.sin(R) + W.tx(t), oy + (x - ox) * Math.sin(R) + (y - oy) * Math.cos(R) + W.ty(t)]); } return ra; };
  // Dáng mũi tên: đuôi dời rồi cả thân xoay quanh đuôi.
  const dau = (t, m) => { const L = l + m - K.duoi(t), R = K.nghieng(t) * RAD, f = K.duoi(t) + L * Math.cos(R) - l, g = K.lech(t) + L * Math.sin(R); return { f, g, L, x: T.chop[0] + a * f - b * g, y: T.chop[1] + b * f + a * g }; };
  const khe = (t, m, D) => { const q = dau(t, m), P = [[q.x, q.y], ...T.canh.flatMap(([e, f]) => { const c = [e - T.chop[0], f - T.chop[1]], R = (K.nghieng(t) + Math.sign(c[0] * -b + c[1] * a) * K.cup(t)) * RAD; return [0.33, 0.66, 1].map((w) => [q.x + w * (c[0] * Math.cos(R) - c[1] * Math.sin(R)), q.y + w * (c[0] * Math.sin(R) + c[1] * Math.cos(R))]); })]; let n = 1e9; for (const [x, y] of D) for (const [c, d] of P) n = Math.min(n, Math.hypot(x - c, y - d)); return n - 2; };
  const nho = new Map(), mui = (t) => { if (t <= 0 || t >= dur) return 0; if (nho.has(t)) return nho.get(t); const D = [-9, 0, 9].map((e) => diem(Math.min(dur, Math.max(0, t + e)))), hong = (m) => D.some((d) => khe(t, m, d) < cham); let m = K.mui(t); if (hong(m)) { let c = 0; while (c < 6 && hong(m - c)) c += 0.05; m -= c; } nho.set(t, m); return m; };
  const A = tenKeo(dur, T, { mui: ghi((t) => dau(t, mui(t)).f, dur), duoi: ghi((t) => { const q = dau(t, mui(t)); return q.f - q.L + l; }, dur), lech: ghi((t) => dau(t, mui(t)).g, dur), ...(ten.nghieng ? { nghieng: ten.nghieng } : {}), ...(ten.cup ? { cup: ten.cup } : {}) });
  const P = cong ? dangNe(dur, "v", (t) => [C(t)], [nac], { o, up: "vach", tranh: Object.values(doi) }) : { bp: {}, hinh: [["vach", [0]]] };
  const duong = (q) => tuyet(dang(q)).map(([x, y], i) => `${i === 0 ? "M" : i % 3 === 1 ? "C" : " "}${s(x)} ${s(y)}`).join(""), lop = (c) => lopDang(P, duong, "net", c);
  return {
    do: { khe: (t) => khe(t, mui(t), diem(t)), diem },
    spec: spec(dur, { ...(root ? { root: { o: "12 12", ...root } } : {}), vach: { o, ...doi }, ...P.bp, ...nhe(A) }, { tron: true }),
    ve: noi({
      outline: net("hop", VO) + lop(2) + veTen(T, 2), "outline-duo": mang("hop", VO, 2, 'opacity=".3"') + net("hop", VO) + lop(1) + veTen(T, 1),
      fill: khoet(lop("#000") + veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), mang("hop", KHOI)), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + lop(1) + veTen(T, 1),
    }, T),
  };
};
export const VO = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
export const KHOI = "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V17.6667C1.3333 19.6893 2.9773 21.3333 5 21.3333H19C21.0227 21.3333 22.6667 19.6893 22.6667 17.6667V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z";
export const gon = ({ spec, ve }) => ({ spec, ve });
// ===== layout-move-to-bottom: nhảy cầu. Ngang dương là bên trái, nơi ván bị kẹp. =====
export default {
  y: "Nhảy cầu: vạch là tấm ván kẹp đầu trái, mũi tên bật lên lách ra phía đầu ván, giậm xuống làm đầu phải ván chúi hẳn, cả hộp trũng theo, rồi ván quật ngược lên hất mũi tên bay về giữa, ván còn rung mấy nhịp tắt dần",
  ...gon(mocTuong(900, HOP.duoi, {
    ten: {
      mui: "150S -2, 185L -2, 272F 1, 330O 2.4, 390L 2.4, 500O -2.1, 560L -2.1, 720S .5, 850S 0", duoi: "150S -1, 190L -1, 280F .7, 335O 1.6, 390L 1.6, 510O -1.15, 560L -1.15, 725S .3, 850S 0",
      lech: "150O -2, 395L -2, 540S .5, 720S 0", nghieng: "150S -5, 200L -5, 272F 3, 390L 5, 510O -8, 720S 2, 850S 0", cup: "190L 0, 272F 7, 340O -9, 395L -9, 480O 3, 640S 0",
    },
    vach: { dang: van(HOP.duoi), cong: "271L 0, 335O 1.45, 390L 1.45, 475O -3.3, 585S 1.2, 690S -.9, 790S .4, 870S 0" },
    root: { ty: "150S -.5, 200L -.5, 272F 0, 345O 2.2, 395L 2.2, 510O -2.1, 690S .5, 850S 0" },
  })),
};
