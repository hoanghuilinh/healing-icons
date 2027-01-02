import { spec, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo } from "./grid-empty-obj-bottom-left.mjs";
// ===== Cột thắt: một cột cao đứt đôi thành hai ô ở eo (y 12), hoặc hai ô dán lại thành một cột. Vẽ bằng mặt nạ trượt, không có nấc nào, mượt ở mọi tần số. =====
//   const C = cotThat("p", 17.3333, lien);   n: tên bộ phận (một chữ), x: tâm cột rộng 8, lien: true khi lúc nghỉ là một cột liền, false khi lúc nghỉ là hai ô.
//   C.bp({ noi, g, e, t, d, ...kênh cả cột }): g độ mở của khe ở eo (0 khép, 1 như hai ô lúc nghỉ); e độ lành của eo (0 còn khía hai bên và vách ngăn, 1 liền hẳn), chỉ đổi khi g bằng 0;
//     noi: [khung hai ô chạm nhau, khung bắt đầu rời] khi lien = false, [khung bắt đầu đứt, khung chạm lại] khi lien = true: g phải bằng 0 và e bằng 0 đúng ở hai mốc này;
//     t, d: mép trên, mép dưới của cột chạy bao nhiêu (t không dưới -8); tx, ty, r, sx, sy, o là của cả cột. Mốc đếm bằng khung 60 Hz. C.vanh(màu) viền, C.tam(màu) mảng, C.nen(màu) ruột.
//   Mặt nạ: nền đen, hai ô trắng trượt theo mép trong, miếng vá trắng trượt từ giữa ra lấp hai khía; viền thì hai lỗ đen trượt theo, hai cánh đen trượt từ giữa ra mở vách ngăn.
const R = 2.3333, DAY = 1.8333, KHEP = 1.42, f = (n) => +n.toFixed(4);
/** Đổi từng giá trị v của dãy mốc thành k * v + b. */
export const doi = (s, k, b = 0) => s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${f(k * v + b)}`);
const trang = (s) => s.replaceAll('fill="#000"', 'fill="#fff"');
export const cotThat = (n, x, lien) => {
  const A = -6, B = 30, H = lien ? 0 : 1, an = lien ? "" : AN;
  /** Nửa trên (v = -1) hay nửa dưới của cột: mép trong ở cách eo `he`, hai góc bo r, rong là nửa bề ngang; phía ngoài nới rộng ra. */
  const nua = (part, v, rong, he, r, them = 0) => { const y = 12 + v * he, q = v > 0 ? 1 : 0; return den(part, `M${f(x - rong - them)} ${f(12 + v * 30)}V${f(y + v * r)}H${f(x - rong)}A${r} ${r} 0 0 ${q} ${f(x - rong + r)} ${f(y)}H${f(x + rong - r)}A${r} ${r} 0 0 ${q} ${f(x + rong)} ${f(y + v * r)}H${f(x + rong + them)}V${f(12 + v * 30)}Z`); };
  const hop = (part, x0, x1, cao) => den(part, `M${f(x0)} ${f(12 - cao / 2)}H${f(x1)}V${f(12 + cao / 2)}H${f(x0)}Z`, an);
  /** Phần bên ngoài mép trên (v = -1, mép ở y 2,6667 + lui) hay mép dưới, nới rộng sang hai bên 4 đơn vị: nới ít thì ở 16 px còn sợi mờ dọc theo cột. */
  const canh = (rong, lui, bo) => [-1, 1].map((v) => { const y = v < 0 ? 2.6667 + lui : 21.3333 - lui, q = v < 0 ? 1 : 0, c = f(y - v * bo), xa = 12 + v * 60; return den(n + (v < 0 ? "t" : "d"), `M${f(x - rong - 4)} ${xa}V${c}H${f(x - rong)}A${bo} ${bo} 0 0 ${q} ${f(x - rong + bo)} ${f(y)}H${f(x + rong - bo)}A${bo} ${bo} 0 0 ${q} ${f(x + rong)} ${c}H${f(x + rong + 4)}V${xa}Z`); }).join("");
  // Nghỉ liền thì miếng vá nằm sẵn ở ngoài, nghỉ rời thì nằm ở giữa và ẩn.
  const va = (lui) => [-1, 1].map((h) => { const m = x + h * (4.3 - lui - 3 * H); return trang(hop(n + (h < 0 ? 5 : 6), Math.min(m, m - h * 4), Math.max(m, m - h * 4), 5)); }).join("");
  const canhCua = [-1, 1].map((h) => { const m = x + h * (2 - H); return hop(n + (h < 0 ? 7 : 8), Math.min(m, m - h * 2.3), Math.max(m, m - h * 2.3), 2 * DAY + 0.8); }).join("");
  const nen = (d) => den("", "M-54-54h132v132h-132z").replace('data-part="" ', "") + trang(nua(n + 1, -1, 4 - d, (H ? 1.3333 : 1.3333 - KHEP) + d, R - d, 4) + nua(n + 2, 1, 4 - d, (H ? 1.3333 : 1.3333 - KHEP) + d, R - d, 4)) + va(d), ngoai = (d) => canh(4 - d, d, R - d);
  const khoi = (d) => oBo([x - 4 + d, A + d, x + 4 - d, B - d], R - d);
  const lo = (v) => nua(n + (v < 0 ? 3 : 4), v, 2, H ? 3.3333 : 3.3333 - DAY, 0.3333);
  return {
    bp: ({ noi: [u, w], g, e, t = "1L 0", d = "1L 0", o = `${f(x)} 12`, ...K }) => {
      const len = (m) => k60(doi(g, m, -m * H)), truot = (m) => k60(doi(e, m, lien ? -m : 0)), op = k60(`0L ${1 - H}, ${u}L ${1 - H}, ${u + 0.06}L ${H}, ${w - 0.06}L ${H}, ${w}L ${1 - H}`), P = (k) => ({ o: "12 12", up: n, ...k });
      return {
        [n]: { o, ...Object.fromEntries(Object.entries(K).map(([a, s]) => [a, k60(s)])) }, [n + "t"]: P({ ty: k60(t) }), [n + "d"]: P({ ty: k60(d) }),
        [n + 1]: P({ ty: len(-KHEP) }), [n + 2]: P({ ty: len(KHEP) }), [n + 3]: P({ ty: len(-DAY) }), [n + 4]: P({ ty: len(DAY) }),
        [n + 5]: P({ tx: truot(-3), op }), [n + 6]: P({ tx: truot(3), op }), [n + 7]: P({ tx: truot(-1), op }), [n + 8]: P({ tx: truot(1), op }),
      };
    },
    tam: (c) => khoet(nen(0) + ngoai(0), mang(n, khoi(0), c), n),
    nen: (c = 2) => khoet(nen(1) + ngoai(1), mang(n, khoi(1), c), "n" + n),
    vanh: (c) => khoet(nen(0) + lo(-1) + lo(1) + canhCua + trang(canh(2, 2, 0.3333)) + ngoai(0), mang(n, khoi(0), c), n),
  };
};
const T = cotThat("q", 6.6667, false), P = cotThat("p", 17.3333, true);
export const VE = { outline: P.vanh(2) + T.vanh(), "outline-duo": mo(0.3, P.nen()) + T.vanh() + P.vanh(), fill: P.tam(2) + T.tam(), "fill-duo": mo(0.4, P.tam(2)) + T.tam() };
/** trai, phai: mốc của cột trái (nghỉ là hai ô) và cột phải (nghỉ là một cột). */
export const doiVai = (dur, trai, phai) => spec(dur, { ...T.bp(trai), ...P.bp(phai) }, { tron: true });
export default {
  y: "Đổi vai: hai ô trái nhún ra lấy đà rồi dập vào nhau dính liền thành một cột cao, cùng lúc cột phải thắt eo đứt phựt thành hai ô, đứng nhìn nhau một nhịp rồi trả vai",
  spec: doiVai(900, {
    g: "6S 1.35, 7L 1.35, 13F 0, 31L 0, 37O 1.4, 47S 1", noi: [13, 31], e: "13L 0, 17S 1, 27L 1, 31S 0",
    t: "6S -.6, 7L -.6, 13F .9, 18O -1.7, 24S 0, 31L 0, 37O -.9, 47S 0", d: "6S .6, 7L .6, 13F -.9, 18O 1.7, 24S 0, 31L 0, 37O .9, 47S 0",
  }, {
    g: "13L 0, 19O 1.5, 24S 1, 27L 1, 33F 0", noi: [13, 33], e: "7L 1, 13S 0, 33L 0, 37S 1",
    t: "7S 1, 13S -.6, 19O -1.5, 25S 0, 27L 0, 33F .8, 38O -.9, 47S 0", d: "7S -1, 13S .6, 19O 1.5, 25S 0, 27L 0, 33F -.8, 38O .9, 47S 0",
  }), ve: VE,
};
