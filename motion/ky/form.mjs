import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Hai ô nhập thay nhau mở: ô đang điền cao lên, ô kia bẹp nhường chỗ. Ô xén bằng mặt nạ trượt, không có nấc nào, nét luôn dày 2. =====
//   dienDong(DUR, { a, b, nhan, dai }, root): a, b là mốc mép trên, mép dưới, mép phải (y0, y1, x1) của ô trên, ô dưới; nhan: ty của nhãn; dai: nhãn mọc dài thêm bao nhiêu. Mốc đếm bằng khung 60 Hz.
const X0 = 2.6667, X1 = 21.3333, O = { a: [6, 12.6667], b: [14.6667, 21.3333] }, so = (n) => +n.toFixed(4);
/** Phần bị cắt ở ba mép chạy, lùi vào trong ô `d`. Mép phải có chạy (nới) thì góc phải của hai mép ngang đi theo mép phải. */
const xen = (n, noi, d = 0, c = "#000") => {
  const bo = Math.max(0.3333, 2.3333 - d), l = X0 + d, r = X1 - d, mau = (p, D) => den(p, D).replace("#000", c);
  return [[n + "t", O[n][0] + d, -1], [n + "d", O[n][1] - d, 1]].map(([p, m, s]) => {
    const tai = so(m - s * bo), xa = so(m + s * 30), q = s > 0 ? 0 : 1, cung = (x) => `A${so(bo)} ${so(bo)} 0 0 ${q} ${so(x)} `;
    const trai = `M${so(l - 1)} ${tai}H${so(l)}${cung(l + bo)}${so(m)}`, phai = `H${so(r - bo)}${cung(r)}${tai}H${so(r + 1)}V${xa}`;
    return noi ? mau(p, `${trai}H${so(r + 24)}V${xa}H${so(l - 1)}Z`) + mau(p + "p", `M${so(r - bo)} ${so(m)}${cung(r)}${tai}H${so(r + 1)}V${xa}H${so(r - bo)}Z`) : mau(p, `${trai}${phai}H${so(l - 1)}Z`);
  }).join("") + (noi ? mau(n + "p", `M${so(r)} -12H${so(r + 24)}V36H${so(r)}Z`) : "");
};
const tho = (n, noi, d = 0) => `M${so(X0 + d)} ${so(O[n][0] - 4 + d)}H${so(X1 - d + (noi ? 8 : 0))}V${so(O[n][1] + 6 - d)}H${so(X0 + d)}Z`;
const tam = (n, noi, c) => khoet(xen(n, noi), mang("yen", tho(n, noi), c), n), nen = (n, noi) => khoet(xen(n, noi, 1), mang("yen", tho(n, noi, 1), 2), "n" + n);
const vanh = (n, noi) => khoet(den("yen", tho(n, noi, 2)) + xen(n, noi, 2, "#fff") + xen(n, noi), mang("yen", tho(n, noi)), n);
// Nhãn lúc động là một nét liền dài DAI, kênh d giấu phần chưa mọc: không chồng hai thanh nên không dày lên ở giữa.
const DAI = 11, dNhan = (s) => `0L ${d0(0)}, ${s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${d0(+v)}`)}`, d0 = (e) => +((1 - (5.3333 + e) / DAI) / 1.01).toFixed(5);
export const dienDong = (dur, { a, b, nhan, dai }, root) => {
  const M = { a, b }, hai = (f, c) => f("a", !!a.x1, c) + f("b", !!b.x1, c), chu = (c) => net("nhan", "M5 3H10.3333", c) + net("dai", `M5 3H${5 + DAI}`, c, 'data-an="" opacity="0"');
  const canh = Object.fromEntries(["a", "b"].flatMap((n) => { const m = M[n], x = m.x1, o = "12 12", t = { o, ty: k60(m.y0) }, d = { o, ty: k60(m.y1) }; return [[n + "t", t], [n + "d", d], ...(x ? [[n + "p", { o, tx: k60(x) }], [n + "tp", { ...t, up: n + "p" }], [n + "dp", { ...d, up: n + "p" }]] : [])]; }));
  return {
    spec: spec(dur, { ...(root ? { root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])) } : {}), yen: { o: "12 12" }, ...canh, nhan: { o: "5 3", ty: k60(nhan), op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, dai: { o: "5 3", ty: k60(nhan), d: k60(dNhan(dai)), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` } }, { tron: true }),
    ve: { outline: hai(vanh) + chu(2), "outline-duo": mo(0.3, hai(nen)) + hai(vanh) + chu(1), fill: hai(tam) + chu(2), "fill-duo": mo(0.4, hai(tam, 2)) + chu(1) },
  };
};
export default {
  y: "Điền xong xuống dòng: ô trên mở cao ra để gõ, nhãn dài theo, ô dưới bẹp xuống nhường chỗ, rồi xuống dòng tới lượt ô dưới mở cao, ô trên bẹp lại sát nhãn, xong thì cả hai về cỡ cũ",
  ...dienDong(950, {
    a: { y0: "4S .5, 13S -.9, 20L -.9, 30S -1.2, 37L -1.2, 46S .2, 53S 0", y1: "4S -.5, 13S 3.4, 20L 3.4, 30S -2.9, 37L -2.9, 46S .3, 53S 0" },
    b: { y0: "4S -.3, 13S 3.3, 20L 3.3, 30S -3, 37L -3, 46S .3, 53S 0", y1: "4S 0, 13S 1.7, 20L 1.7, 30S 1.5, 37L 1.5, 46S -.2, 53S 0" },
    nhan: "4S .2, 13S -.9, 20L -.9, 30S -1, 37L -1, 46S .1, 53S 0", dai: "4L 0, 16S 4.7, 21L 4.7, 30S 0",
  }),
};
