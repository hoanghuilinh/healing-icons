import { spec, net, mang, mo, den, AN } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
// Dải đánh dấu dùng chung cho các họ (folder-bookmark, user-bookmark...), cùng cách vẽ với archive-bookmark: kéo dài mà nét không mỏng đi. (x, y) là giữa đỉnh dải.
// Lúc nghỉ là hình gốc (yen). Bản nét: hai nửa vòm vẽ từ giữa đỉnh xuống, đầu nét luôn trùng hai đầu chữ V. Bản tô: đúng các nét đó cộng ba mảng lấp lòng.
const DAIN = 11.571, NGHI = 8.321;
export const dai = (x, y) => {
  const GOC = `M${x + 2.25} ${y + 6.5}l-2.25-2.25l-2.25 2.25v-5.5c0-.552.448-1 1-1h2.5c.552 0 1 .448 1 1z`;
  const GOCT = `M${x + 1.25} ${y - 0.75}h-2.5c-.965 0-1.75.785-1.75 1.75v5.5c0 .303.183.577.463.693c.279.116.604.052.817-.163l1.72-1.72l1.72 1.72c.144.144.335.22.53.22c.097 0 .194-.019.287-.057c.28-.116.463-.39.463-.693v-5.5c0-.965-.785-1.75-1.75-1.75`;
  const net2 = (c) => [-1, 1].map((k) => net("nua", `M${x} ${y}h${k * 1.25}c${k * 0.552} 0 ${k} .448 ${k} 1v8.75`, c, AN)).join("") + net("duoi", `M${x - 2.25} ${y + 6.5}l2.25-2.25l2.25 2.25`, c, AN);
  const NEN = [["dau2", `M${x - 2.25} ${y + 2.3}v-1.3c0-.552.448-1 1-1h2.5c.552 0 1 .448 1 1v1.3z`], ["giua2", `M${x - 2.25} ${y + 0.7}h4.5v3h-4.5z`], ["duoi2", `M${x - 2.25} ${y + 2.6}v3.9l2.25-2.25l2.25 2.25v-3.9z`]];
  return {
    /** Khoảng hở gần 1,4 quanh dải, dài ngắn theo dải. */
    ho: NEN.map(([p, d]) => den(p, d, 'stroke="#000" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"')).join(""),
    /** Dải ở từng style. */
    ve: (c, s) => s === "fill" || s === "fill-duo"
      ? mang("yen", GOCT, c) + net2(c) + NEN.map(([p, d]) => mang(p + "b", d, c, AN)).join("")
      : (s === "outline-duo" ? mo(0.3, ...NEN.map(([p, d]) => mang(p, d, 2))) : "") + net("yen", GOC, c) + net2(c),
    /** moc: [lúc, đường cong, đầu dải dời, đuôi dời]; tx: dời ngang chung. */
    bp: (dur, moc, tx) => {
      const theo = (f) => moc.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "), o = `${x} ${y}`, op = (a, b) => `0L ${a}, 1L ${b}, ${dur - 1.4}L ${b}, ${dur - 0.7}L ${a}`;
      const p = (f, them) => ({ o, tx, ty: theo(f), ...them }), H = { op: op(0, 1) }, dau = (a) => a, duoi = (a, b) => b, giua = (a, b) => (a + b) / 2;
      return { yen: { o, op: op(1, 0) }, dau: p(dau, H), duoi: p(duoi, H), nua: p(dau, { ...H, d: (moc[0][0] ? `0L ${(1 - NGHI / DAIN).toFixed(4)}, ` : "") + theo((a, b) => 1 - (NGHI + b - a) / DAIN) }), dau2: p(dau), duoi2: p(duoi), giua2: p(giua), dau2b: p(dau, H), duoi2b: p(duoi, H), giua2b: p(giua, H) };
    },
  };
};
const VIEN = "M15.25 7.75V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H9.75", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2T = "M5.75 9.75H9.75";
// Góc khuyết vốn có của trang đi theo trang, khoảng hở quanh dải đi theo dải: đuôi rụt lên thì trang không lòi góc ra dưới.
const D = dai(15, 10.75), HO = den("than", "M13.75 8.5A3.25 3.25 0 0 0 10.5 11.75V20H20V8.5z") + D.ho, DUR = 880, T = 340;
export default {
  y: "Dải đánh dấu cuộn rụt lên rồi thả tuột xuống dài hết cỡ, đuôi chữ V tới trước, đầu dải theo sau, chạm đáy thì co bật lên và hất trang giấy ngả ra",
  spec: spec(DUR, {
    than: { o: "9 17", r: `${T}L 0, ${T + 115}O -4.4, 640G .8, 790G 0`, tx: `${T}L 0, ${T + 115}O -.3, 650G 0` },
    ...gap(DUR, `${T + 5}L 1, ${T + 130}O .44, 665G 1.07, 800G 1`),
    // Đáy và mép phải dải chạm 18: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.11], [160, "O", -0.82, -2.2], [185, "G", -0.82, -2.2], [T, "F", -0.82, -0.11], [T + 85, "L", -0.82, -0.11], [T + 215, "G", 0.05, -0.65], [700, "G", -0.11, -0.11], [878.6, "L", -0.11, -0.11], [879.3, "L", 0, 0]], "2L -.11, 878.6L -.11, 879.3L 0"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + D.ve(2, "outline"),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + D.ve(1, "outline-duo"),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + D.ve(2, "fill"),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + D.ve(1, "fill-duo"),
  },
};
