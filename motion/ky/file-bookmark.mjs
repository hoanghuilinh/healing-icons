import { spec, net, mang, mo, den, AN } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
// Dải đánh dấu dùng chung cho các họ (folder-bookmark, user-bookmark...), cùng cách vẽ với archive-bookmark: kéo dài mà nét không mỏng đi. (x, y) là giữa đỉnh dải.
// Lúc nghỉ là hình gốc (yen). Bản nét: hai nửa vòm vẽ từ giữa đỉnh xuống, đầu nét luôn trùng hai đầu chữ V. Bản tô: đúng các nét đó cộng ba mảng lấp lòng.
const DAIN = 15.428, NGHI = 11.0947;
export const dai = (x, y) => {
  const GOC = `M${x + 3} ${y + 8.6667}l-3-3l-3 3v-7.3333c0-.736.5973-1.3333 1.3333-1.3333h3.3333c.736 0 1.3333 .5973 1.3333 1.3333z`;
  const GOCT = `M${x + 1.6667} ${y - 1}h-3.3333c-1.2867 0-2.3333 1.0467-2.3333 2.3333v7.3333c0 .404.244.7693.6173.924c.372.1547.8053.0693 1.0893-.2173l2.2933-2.2933l2.2933 2.2933c.192.192.4467.2933.7067.2933c.1293 0 .2587-.0253.3827-.076c.3733-.1547.6173-.52.6173-.924v-7.3333c0-1.2867-1.0467-2.3333-2.3333-2.3333`;
  const net2 = (c) => [-1.3333, 1.3333].map((k) => net("nua", `M${x} ${y}h${k * 1.25}c${k * 0.552} 0 ${k} .5973 ${k} 1.3333v11.6667`, c, AN)).join("") + net("duoi", `M${x - 3} ${y + 8.6667}l3-3l3 3`, c, AN);
  const NEN = [["dau2", `M${x - 3} ${y + 3.0667}v-1.7333c0-.736.5973-1.3333 1.3333-1.3333h3.3333c.736 0 1.3333 .5973 1.3333 1.3333v1.7333z`], ["giua2", `M${x - 3} ${y + 0.9333}h6v4h-6z`], ["duoi2", `M${x - 3} ${y + 3.4667}v5.2l3-3l3 3v-5.2z`]];
  return {
    /** Khoảng hở gần 1,4 quanh dải, dài ngắn theo dải. */
    ho: NEN.map(([p, d]) => den(p, d, 'stroke="#000" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"')).join(""),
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
const VIEN = "M20.3333 10.3333V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H13", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2T = "M7.6667 13H13";
// Góc khuyết vốn có của trang đi theo trang, khoảng hở quanh dải đi theo dải: đuôi rụt lên thì trang không lòi góc ra dưới.
const D = dai(20, 14.3333), HO = den("than", "M18.3333 11.3333A4.3333 4.3333 0 0 0 14 15.6667V26.6667H26.6667V11.3333z") + D.ho, DUR = 880, T = 340;
export default {
  y: "Dải đánh dấu cuộn rụt lên rồi thả tuột xuống dài hết cỡ, đuôi chữ V tới trước, đầu dải theo sau, chạm đáy thì co bật lên và hất trang giấy ngả ra",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: `${T}L 0, ${T + 115}O -4.4, 640G .8, 790G 0`, tx: `${T}L 0, ${T + 115}O -.4, 650G 0` },
    ...gap(DUR, `${T + 5}L 1, ${T + 130}O .44, 665G 1.07, 800G 1`),
    // Đáy và mép phải dải chạm 24: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.1467], [160, "O", -1.0933, -2.9333], [185, "G", -1.0933, -2.9333], [T, "F", -1.0933, -0.1467], [T + 85, "L", -1.0933, -0.1467], [T + 215, "G", 0.0667, -0.8667], [700, "G", -0.1467, -0.1467], [878.6, "L", -0.1467, -0.1467], [879.3, "L", 0, 0]], "2L -.1467, 878.6L -.1467, 879.3L 0"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + D.ve(2, "outline"),
    "outline-duo": nenDuo(HO) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + D.ve(1, "outline-duo"),
    fill: trangTo(HO + netDen("than", L1) + netDen("than", L2T)) + D.ve(2, "fill"),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("than", L2T) + D.ve(1, "fill-duo"),
  },
};
