import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// ===== Dùng chung: cánh cửa có tay nắm, khuyết góc trên phải cho mũi tên (enter-door, dành cho cả exit-door) =====
// Cánh quay quanh bản lề bên trái ra phía sau: mép phải lùi vào, mép trên chúi xuống, mép dưới nhấc khỏi vạch sàn. Mọi nét đổi độ dài thật nên luôn dày 2.
// Dùng: spec(DUR, nhe({ ...cuaHe(DUR, { mo }, ten), ...tenKeo(DUR, T, ten) }), { tron: true }), ve: veCuaHe(T, { tren, mieng, yen }).
//   mo: bề rộng cánh nhìn thấy, 1 là khép kín, 0,62 là mở rộng (nhỏ hơn 0,55 thì tay nắm chạm mép); rut: mép trên thụt thêm (đơn vị) để né mũi tên.
//   tren: x của đầu hở mép trên lúc nghỉ; mieng: vùng bên phải mũi tên bị bỏ trống ở bản tô, đi theo chóp mũi tên.
const X0 = 5.6667, X1 = 18.3333, Y0 = 2.3333, Y1 = 21.6667, W = X1 - X0, SAU = 3.8, L = 24, RAD = Math.PI / 180, so = (n) => +n.toFixed(4);
const QUET = 130, CONG = 2 * QUET * RAD, TRU = 17.3333, BAN = `M${X0} ${Y1}V4.3333` + Array.from({ length: QUET / 10 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A2 2 0 0 1 ${so(7.6667 - 2 * Math.cos(u))} ${so(4.3333 - 2 * Math.sin(u))}`; }).join("");
export const cuaHe = (dur, { mo: m, rut, tren = 12.6771 }) => {
  const C = doc("s", m, dur), U = rut ? doc("tx", rut, dur) : () => 0, op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], K = (g, o = "12 12", an = true) => ({ ...khung(dur, o, undefined, g, DOI), ...(an ? { op: op.dong } : {}) });
  const d = (t) => { const c = Math.min(1, C(t)), s = SAU * Math.sqrt(1 - c * c); return { c, s, g: Math.atan2(s, W * c), f: (x, y) => [X0 + (x - X0) * c, y + (s * (x - X0) * (1 - (2 * (y - Y0)) / (Y1 - Y0))) / W] }; };
  const doan = (f) => K((t) => { const [[a, b], [x, y]] = f(d(t), t); return { tx: a - 12, ty: b - 12, r: Math.atan2(y - b, x - a) / RAD, d: (1 - Math.hypot(x - a, y - b) / (L + 12)) / 1.01 }; });
  const dau = ({ g }) => [7.6667 + 2 * Math.sin(g), 4.3333 - 2 * Math.cos(g)], toi = (D, x) => { const [a, b] = dau(D), e = D.f(x, 0)[0]; return [[a, b], [Math.max(a + 0.01, e), b + Math.max(0.01, e - a) * Math.tan(D.g)]]; };
  const nua = (h) => K((t) => { const D = d(t); return tach(D.c, (h * D.s) / W, 0, 1); }, `${X0} 12`, false);
  return {
    yen: { o: "12 12", op: op.yen }, ban: K((t) => ({ d: (CONG - 2 * (90 * RAD + d(t).g)) / (TRU + CONG) / 1.01 })),
    tren: doan((D, t) => toi(D, tren - U(t))), trenf: doan((D) => toi(D, X1)), tuong: doan((D) => [D.f(X1, Y1), D.f(X1, 13)]), tuongf: doan((D) => [D.f(X1, Y1), toi(D, X1)[1]]), day: doan((D) => [[X0, Y1], D.f(X1, Y1)]), ...Object.fromEntries([["nam", 12.3333], ["namf", 13.6667]].map(([k, y]) => [k, doan((D) => [13.6667, 15].map((x) => { const [a, b] = D.f(x, y); return [a - 3.2 * (1 - D.c), b]; }))])) /* tay nắm dịch thêm về bản lề cho khỏi dính mép cánh */,
    nt: nua(1), nd: nua(-1), khuyet: K((t) => ({ sx: d(t).c }), `${X0} 12`),
  };
};
const DOAN = `M12 12h${L}v4v-8`, SAN = `M3.6667 ${Y1}H20.3333`, NAM = "M13.6667 12.3333H15", NAMF = "M13.6667 13.6667H15";
export const veCuaHe = (T, { tren = 12.6771, mieng, them = "" }) => {
  const vien = net("san", SAN) + net("yen", `M${tren} ${Y0}H7.6667C6.5621 ${Y0} ${X0} 3.2288 ${X0} 4.3333V${Y1}M${X1} ${Y1}V13${NAM}`) + net("ban", BAN, 1, AN) + ["tren", "tuong", "day", "nam"].map((n) => net(n, DOAN, 1, AN)).join("");
  const nen = (c) => mang("nt", `M${X0} 14V4.3333C${X0} 3.2288 6.5621 ${Y0} 7.6667 ${Y0}H${X1}V14Z`, c) + mang("nd", `M${X0} 10H${X1}V${Y1}H${X0}Z`, c);
  const ho = veTen(T, 1, (p, d, a = "") => netDen(p, d, 6, a)) + `<path data-part="chop" fill="#000" d="${mieng}"/>`;
  const khuyet = [`M${T.canh[0].join(" ")}L${T.chop.join(" ")}L${T.canh[1].join(" ")}M${T.chop.join(" ")}L${T.duoi.join(" ")}`].map((d) => netDen("khuyet", d, 6, AN)).join("") + (mieng + them.replace(/^.* d="|"\/>$/g, "")).split(/(?=M)/).map((d) => `<path data-part="khuyet" fill="#000" d="${d}" ${AN}/>`).join(""); // chỗ khuyết lúc nghỉ đi theo cánh cửa, để mũi tên lùi xa mà mảng nhạt không lòi khỏi hai đầu nét
  const no = 0.7, k = 2.7 * 0.5523, nenNo = (c) => mang("nt", `M${X0 - no} 14V4.3333C${X0 - no} ${so(4.3333 - k)} ${so(7.6667 - k)} ${Y0 - no} 7.6667 ${Y0 - no}H${X1 + no}V14Z`, c) + mang("nd", `M${X0 - no} 10H${X1 + no}V${Y1 + no}H${X0 - no}Z`, c); // nở 0,7 dưới nét viền cho khỏi hở sọc
  const khoi = (c) => nenNo(c) + net("yen", `M${X1} ${Y0}H7.6667C6.5621 ${Y0} ${X0} 3.2288 ${X0} 4.3333V${Y1}H${X1}V${Y0}`, c) + net("ban", BAN, c, AN) + ["trenf", "tuongf", "day"].map((n) => net(n, DOAN, c, AN)).join("");
  return {
    outline: vien + veTen(T, 2),
    "outline-duo": khoet(ho + them + khuyet, mo(0.3, nen(2)), "n") + vien + veTen(T, 1),
    fill: khoet(ho + netDen("yen", NAMF) + netDen("namf", DOAN, 2, AN), khoi(1), "f") + net("san", SAN) + veTen(T, 2),
    "fill-duo": khoet(ho, mo(0.4, khoi(2)), "d") + net("san", SAN) + net("yen", NAMF) + net("namf", DOAN, 1, AN) + veTen(T, 1),
  };
};
// ===== enter-door =====
const T = { chop: [15, 5.6667], canh: [[18.3333, 2.3333], [18.3333, 9]], duoi: [21.6667, 5.6667] };
export const vao = (dur, cua, ten) => spec(dur, nhe({ ...cuaHe(dur, cua), ...tenKeo(dur, T, ten) }), { tron: true });
export default {
  y: "Mũi tên gõ cửa hai tiếng, tiếng sau mạnh hơn, cánh cửa giật mình hé ra ngó một thoáng rồi mở rộng quanh bản lề, mũi tên lách vào chỗ trống, cửa sập lại tiễn mũi tên về ngưỡng và nảy hé một cái",
  spec: vao(1000, {
    mo: "130L 1, 165O .9, 215G 1, 272L 1, 308O .82, 355G .84, 400L .84, 520S .62, 640L .62, 755F 1, 820O .9, 920G 1", rut: "400L 0, 500S 1.1, 665L 1.1, 800G 0",
  }, {
    mui: "70S -2.3, 135F 1.4, 205O -2.4, 275F 1.6, 370O -1.2, 420L -1.2, 555S 3.1, 635L 3.1, 755S -.6, 880O 0", duoi: "70S -1.1, 135F 1.3, 205O -1.1, 275F 1.5, 370O -.8, 425L -.8, 570S 2.6, 640L 2.6, 765S -.6, 890O 0", cup: "420L 0, 500S 9, 640L 9, 750S 0",
  }),
  ve: veCuaHe(T, { mieng: "M15 5.6667L18.3333 2.3333V-6H46V9H18.3333Z", them: '<path data-part="chop" fill="#000" d="M12.9792 2.3333L13.4101 3.0142L15.4 2.3333V1H12.9Z"/>' }),
};
