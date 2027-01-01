import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: đám mây mềm có miệng hở ở đáy (cloud-download-2, cloud-upload-2) =====
// Mây là ba múi tròn: trái (L), chóp (T), phải (R). Mỗi múi dời riêng, viền là ba cung nối nhau đúng ở giao điểm hai múi, nên mây méo thật mà nét vẫn dày 2 và không hở. Lúc nghỉ là nét gốc ("my").
// Dùng: const H = hinhMay(dy, mép đáy nền Outline Duo); spec: nhe({ ...mayMem(DUR, H, moc), ...tenMay(...) }); ve: veMayTen(H, T, nét gốc, nền gốc, khối gốc).
// moc: L, T, R: { x, y } múi dời; ml, mr: hai mép miệng đáy dời ngang (nghỉ ở 8 và 16); x, y: cả mây dời.
const RAD = Math.PI / 180, QUET = 300, so = (n) => +n.toFixed(4);
export const hinhMay = (dy = 0, day = 16) => ({ L: [6.3333, 12.3333 + dy, 4], T: [12, 7 + dy, 6], R: [16.6667, 11.3333 + dy, 5], day });
const cung = (r) => `M${12 + r} 12` + Array.from({ length: QUET / 10 }, (_, i) => `A${r} ${r} 0 0 1 ${so(12 + r * Math.cos((i + 1) * 10 * RAD))} ${so(12 + r * Math.sin((i + 1) * 10 * RAD))}`).join("");
// Giao điểm phía trên ngoài của hai múi: ben -1 lấy bên trái, 1 lấy bên phải của đường nối tâm T tới múi bên.
const giao = ([a, b, r], [c, d, q], ben) => { const l = Math.hypot(c - a, d - b), h = (l * l + r * r - q * q) / (2 * l), k = Math.sqrt(Math.max(0, r * r - h * h)), u = (c - a) / l, v = (d - b) / l; return [a + u * h + ben * v * k, b + v * h - ben * u * k]; };
const goc = ([a, b], [x, y]) => Math.atan2(y - b, x - a) / RAD, duong = (g) => ((g % 360) + 360) % 360;
export const mayMem = (dur, H, moc) => {
  const f = (v) => (v ? doc("tx", v, dur) : () => 0), X = f(moc.x), Y = f(moc.y), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const M = Object.fromEntries(["L", "T", "R"].map((k) => { const x = f(moc[k]?.x), y = f(moc[k]?.y), [a, b, r] = H[k]; return [k, (t) => [a + x(t) + X(t), b + y(t) + Y(t), r]]; })), ml = f(moc.ml), mr = f(moc.mr);
  const dang = (t) => {
    const [L, T, R] = [M.L(t), M.T(t), M.R(t)], p = giao(T, L, -1), q = giao(T, R, 1), xl = 8 + ml(t) + X(t), xr = 16 + mr(t) + X(t);
    // Mép miệng lấn vào trong múi thì cung dứt sớm, không còn khúc thẳng.
    const aL = xl < L[0] ? 180 - Math.acos((L[0] - xl) / L[2]) / RAD : 90, aR = xr > R[0] ? Math.acos((xr - R[0]) / R[2]) / RAD : 90;
    return { L, T, R, xl, xr, aL: [aL, goc(L, p)], aT: [goc(T, p), goc(T, q)], aR: [goc(R, q), aR] };
  };
  const K = (g, o = "12 12") => { const q = khung(dur, o, undefined, g, DOI); let tr = null; if (q.r) q.r = q.r.split(", ").map((m) => { const [t, v] = m.split(" "); let x = +v; if (tr !== null) x -= 360 * Math.round((x - tr) / 360); tr = x; return `${t} ${so(x)}`; }).join(", "); return { ...q, op: op.dong }; };
  const cungK = (k) => K((t) => { const d = dang(t), c = d[k], [a, b] = d["a" + k]; return { tx: c[0] - 12, ty: c[1] - 12, r: a, d: (1 - duong(b - a) / QUET) / 1.01 }; });
  const NGANG = 18, ke = (x, y, dai) => ({ tx: x - 12, ty: y - 12, d: (1 - Math.max(0.01, dai) / NGANG) / 1.01 });
  const tam = (P, Q) => { const u = (Q[0] - P[0]) / 10, v = (Q[1] - P[1]) / 10; return { tx: P[0] - 12, ty: P[1] - 12, ...tach(u, v, 0, 1) }; };
  return {
    my: { o: "12 12", op: op.yen },
    cL: cungK("L"), cT: cungK("T"), cR: cungK("R"),
    nL: K((t) => { const { L, xl } = dang(t); return ke(Math.min(L[0], xl), L[1] + (xl < L[0] ? Math.sqrt(L[2] ** 2 - (L[0] - xl) ** 2) : L[2]), xl - L[0]); }),
    nR: K((t) => { const { R, xr } = dang(t); return ke(Math.max(R[0], xr), R[1] + (xr > R[0] ? Math.sqrt(R[2] ** 2 - (xr - R[0]) ** 2) : R[2]), R[0] - xr); }),
    ...Object.fromEntries(["L", "T", "R"].map((k) => ["d" + k, K((t) => { const c = M[k](t); return { tx: c[0] - 12, ty: c[1] - 12 }; })])),
    // Phần giữa: nền nhạt và khối đặc đều nối hai đáy múi.
    gn: K((t) => { const { L, R } = dang(t), lui = H.L[1] + 4 - H.day; return tam([L[0], L[1] + 4 - lui], [R[0], R[1] + 5 - lui]); }),
    gk: K((t) => { const { L, R } = dang(t); return tam([L[0], L[1] + 5], [R[0], R[1] + 6]); }),
  };
};
// Thân tên thẳng đứng mà nghiêng vài độ thì Chromium cắt mép thành răng cưa: nối thêm khúc ngang ở phần không vẽ để nới khung bao.
const NOI = 8, noi = (ve) => ve.replace(/(data-part="can"[^>]* d="[^"]+)"/, '$1h2h-4h2"');
/** Mũi tên của mây, như tenKeo; dùng kèm veMayTen. */
export const tenMay = (dur, T, moc) => {
  const B = tenKeo(dur, T, moc), dai = Math.abs(T.chop[1] - T.duoi[1]) + 14;
  return { ...B, can: { ...B.can, d: B.can.d.split(", ").map((m) => { const [t, v] = m.split(" "); return `${t} ${so((1 - (dai * (1 - 1.01 * v)) / (dai + NOI)) / 1.01)}`; }).join(", ") } };
};
const dia = (r) => `M${12 - r} 12A${r} ${r} 0 0 1 ${12 + r} 12A${r} ${r} 0 0 1 ${12 - r} 12Z`, GIUA = "M12 12H22V4H12Z";
/** Bốn style: vien, nen, khoi là path gốc của nét mây, nền Outline Duo, khối mây đặc. */
export const veMayTen = (H, T, { vien, nen, khoi }) => {
  const B = { L: H.L[2], T: H.T[2], R: H.R[2] }, v = net("my", vien) + Object.entries(B).map(([k, r]) => net("c" + k, cung(r), 1, AN)).join("") + net("nL", "M12 12h12v2v-4", 1, AN) + net("nR", "M12 12h-12v2v-4", 1, AN);
  const khoi_ = (d, ve, giua, them) => ve("my", d, "") + Object.entries(B).map(([k, r]) => ve("d" + k, dia(r + them), AN)).join("") + ve(giua, GIUA, AN);
  const to = (c) => khoi_(khoi, (p, d, a) => mang(p, d, c, a), "gk", 1), denN = (p, d, a) => netDen(p, d, 2, a), ten = (...a) => noi(veTen(T, ...a));
  return {
    outline: v + ten(2),
    "outline-duo": mo(0.3, khoi_(nen, (p, d, a) => mang(p, d, 2, a), "gn", 0)) + v + ten(1),
    fill: khoet(ten(1, denN), to(1), "f") + khoet(khoi_(khoi, den, "gk", 1), ten(2), "g"),
    "fill-duo": mo(0.4, to(2)) + ten(1),
  };
};
// ===== cloud-download-2 =====
const H = hinhMay(), T = { chop: [12, 23], canh: [[15, 20], [9, 20]], duoi: [12, 11.6667] };
/** Một lượt vắt: may là mốc của mây, ten là mốc mũi tên. */
export const vat = (dur, may, ten) => spec(dur, nhe({ ...mayMem(dur, H, may), ...tenMay(dur, T, ten) }), { tron: true });
export default {
  y: "Mây bị vắt như miếng bọt biển: xoắn nghiêng một bên hút mũi tên khép ngạnh vào lòng, rồi xoắn ngược lại và bóp thắt ngang, mũi tên bị vắt tuột ra khỏi đáy như giọt nước, rơi xuống xoè ngạnh, mây nhả ra phồng tròn lại và mọc lại đuôi mũi tên",
  spec: vat(960, {
    L: { x: "170S -.5, 225L -.5, 392S 1.75, 418L 1.75, 590O -.7, 770S 0", y: "170S -.5, 225L -.5, 340S .1, 418L .28, 620S -.1, 770S 0" },
    R: { x: "170S .5, 225L .5, 392S -1.85, 418L -1.85, 590O .7, 770S 0", y: "170S .5, 225L .5, 340S -.1, 418L -.28, 620S .1, 770S 0" },
    T: { x: "170S .7, 225L .7, 392S -.5, 418L -.5, 620S .1, 770S 0", y: "1L .14, 170S .5, 225L .5, 400S .2, 957L .16, 958L 0" },
    ml: "70S -1.3, 400L -1.3, 470S .6, 650S 0", mr: "70S 1.3, 400L 1.3, 470S -.6, 650S 0",
  }, {
    mui: "1L -.16, 185S -7.6, 265L -7.6, 400F -.16, 957L -.16, 958L 0", duoi: "185S -3, 275L -3, 425F 5.6, 470L 5.6, 660S -.5, 810G 0", cup: "75S 24, 125L 24, 185S 3, 275L 3, 318S 25, 397L 25, 475O -6, 630S 0",
  }),
  ve: veMayTen(H, T, {
    vien: "M16 16.333h.667a5 5 0 0 0 5-5c0-2.314-1.58-4.242-3.715-4.812C17.704 3.436 15.149 1 12 1a6 6 0 0 0-6 6c0 .467.065.915.165 1.35a3.99 3.99 0 0 0-3.832 3.983 4 4 0 0 0 4 4H8",
    nen: "M4.732 16H18.4655C20.338 15.2777 21.6667 13.4607 21.6667 11.3333 21.6667 9.0187 20.0867 7.0907 17.952 6.5213 17.704 3.436 15.1493 1 12 1 8.6867 1 6 3.6867 6 7 6 7.4667 6.0653 7.9147 6.1653 8.3507 4.036 8.44 2.3333 10.1827 2.3333 12.3333 2.3333 13.9732 3.3199 15.3825 4.732 16Z",
    khoi: "M18.8613 5.7694C18.272 2.4854 15.38 0 12 0 8.14 0 5 3.14 5 7 5 7.1707 5.0067 7.344 5.0227 7.52 2.884 8.0947 1.3333 10.0333 1.3333 12.3333 1.3333 15.0907 3.576 17.3333 6.3333 17.3333H16.6667C19.9747 17.3333 22.6667 14.6413 22.6667 11.3333 22.6667 8.8613 21.1333 6.6627 18.8613 5.7694Z",
  }),
};
