import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { netDen } from "./file.mjs";
// Ô và khe hở của nó là một vành liền bị hai miếng mặt nạ trượt cắt: "con" (con trỏ) cắt ngay dưới thân con trỏ, "ho" là đầu nét bên phải khe (không đi vào góc bo).
// Chữ: bốn nét đứng trong dải "chu", dải trôi sang trái khi hết chỗ; chỉ thấy trong lòng ô nhờ mặt nạ cửa sổ "khung".
const O = (d) => { const r = 2.6667 - d, [x, y, X, Y] = [2.3333 + d, 6.3333 + d, 21.6667 - d, 17.6667 - d], a = (p, q) => `A${r} ${r} 0 0 1 ${p} ${q}`; return `M${x + r} ${y}H${X - r}${a(X, y + r)}V${Y - r}${a(X - r, Y)}H${x + r}${a(x, Y - r)}V${y + r}${a(x + r, y)}Z`; };
const THAN = "M14.3333 5V19", CONG = "M11.6667 2.3333C13.14 2.3333 14.3333 3.5267 14.3333 5C14.3333 3.5267 15.5267 2.3333 17 2.3333M11.6667 21.6667C13.14 21.6667 14.3333 20.4733 14.3333 19C14.3333 20.4733 15.5267 21.6667 17 21.6667", NGANG = "M12.3333 13H16.3333";
const con = (c) => net("con", THAN + CONG + NGANG, c);
const CHU = [[5.3, 9.4], [8.7, 11.4], [12.1, 9.4], [15.5, 11.4]], chu = (ve) => CHU.map(([x], i) => ve("c" + i, i % 2 ? `M${x} 12.4V14.2M${x} 9.4V9.41` : `M${x} 9.4V14.2`)).join("");
const CAT = den("con", "M14.3333 3.3333H16.6V9.3333H14.3333ZM14.3333 14.6667H16.6V20.6667H14.3333Z") + den("ho", [6.3333, 17.6667].map((y) => `M14.6 ${y - 3}H18.3333V${+(y - 1).toFixed(4)}A1 1 0 0 0 18.3333 ${+(y + 1).toFixed(4)}V${y + 3}H14.6Z`).join(""));
const CUA = (l) => den("khung", `M-12-12H${l}V36H-12Z`);
const dong = (c, l, id) => khoet(CUA(l), chu((p, d) => net(p, d, c, AN)), id);
const LO = netDen("con", "M14.3333-6V30", 6) + netDen("con", NGANG, 6) + netDen("con", CONG, 4);
export const VE = {
  outline: khoet(CAT, net("o", O(0)), "o") + dong(1, 3.3333, "c") + con(2),
  "outline-duo": mo(0.3, khoet(den("con", "M12.3333 6.6667A2.6667 2.6667 0 0 1 15 9.3333V14.6667A2.6667 2.6667 0 0 1 12.3333 17.3333V30H40V-6H12.3333Z"), mang("o", "M5.3333 6.6667H21V17.3333H5.3333A2.6667 2.6667 0 0 1 2.6667 14.6667V9.3333A2.6667 2.6667 0 0 1 5.3333 6.6667Z", 2), "n")) + khoet(CAT, net("o", O(0)), "o") + dong(1, 3.3333, "c") + con(1),
  // Fill: chữ là lỗ trắng; cửa sổ che chữ trước khi lỗ ăn vào mép trái ô.
  fill: khoet(chu((p, d) => netDen(p, d, 2, AN)) + `<path data-part="khung" fill="#fff" d="M-12-12H3.3V36H-12Z"/>` + LO, mang("o", O(-1)), "o") + con(2),
  "fill-duo": mo(0.4, mang("o", O(-1), 2)) + dong(1, 3.3, "c") + con(1),
};
/** x: con trỏ chạy, nga: con trỏ ngả (độ); phim: [khung hình chữ hiện, ...]; dai: dải chữ trôi; het: khung hình chữ tắt; root: cả ô. Mốc đếm bằng khung 60 Hz. */
export const goChu = (dur, { x, nga, phim, dai, het, root }) => {
  const k = (o, b) => ({ o, ...Object.fromEntries(Object.entries(b).map(([n, m]) => [n, k60(m)])) }), F = 50 / 3;
  const kep = x.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${Math.min(0.6667, +v)}`);
  return spec(dur, {
    ...(root ? { root: k(root.o ?? "12 12", Object.fromEntries(Object.entries(root).filter(([n]) => n !== "o"))) } : {}), o: { o: "12 12" }, khung: { o: "12 12" },
    con: k("14.3333 12", { tx: x, r: nga }), ho: k("18.3333 12", { tx: kep }),
    chu: k("12 12", { tx: dai }),
    ...Object.fromEntries(phim.map((t, i) => ["c" + i, { o: `${CHU[i][0]} 15.2`, up: "chu", sy: k60(`${t}L .35, ${t + 3}O 1.12, ${t + 6}S 1`), op: `0L 0, ${+(t * F - 1).toFixed(2)}L 0, ${+(t * F).toFixed(2)}L 1, ${+(het * F).toFixed(2)}L 1, ${+(het * F + 1).toFixed(2)}L 0` }])),
  }, { tron: true });
};
export default {
  y: "Gõ chữ: con trỏ lướt phắt về đầu dòng, khe hở trên viền chạy theo, rồi gõ từng phím không đều tay, mỗi phím con trỏ nhảy sang phải nhả lại một chữ, ô nhún theo, hết chỗ thì cả dòng dồn sang trái, gõ xong cả dòng vụt đi, con trỏ về chỗ",
  spec: goChu(1000, {
    x: "4S .6, 13S -7, 15L -7, 18O -2, 21L -2, 24O 1.3333, 38L 1.3333, 45S -.2, 52S 0",
    nga: "4S 1.5, 9S -7, 14S 2, 15L 1, 17O 7, 21S 0, 23O 6, 27S 0, 37L 0, 40S -5, 48S 0",
    phim: [17, 23, 31, 36], dai: "28L 0, 31O -3.4, 33L -3.4, 35O -6.8, 38L -6.8, 44F -14", het: 44,
    root: { ty: "15L 0, 17F .9, 20S 0, 21L 0, 23F .9, 26S 0, 29L 0, 31F .9, 33S 0, 36F 1, 40S 0", tx: "9L 0, 13S -.5, 18S 0, 38L 0, 43S -.8, 52S 0" },
  }),
  ve: VE,
};
