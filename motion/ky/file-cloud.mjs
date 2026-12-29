import { spec, net, mang, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 8.8006V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.8122", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25";
const MAY = "M14.5 11.75C13.2297 11.75 12.1711 12.616 11.8553 13.7864C11.7405 13.7627 11.6217 13.75 11.5 13.75C10.5335 13.75 9.75 14.5335 9.75 15.5C9.75 16.4665 10.5335 17.25 11.5 17.25H14.5C16.0188 17.25 17.25 16.0187 17.25 14.5C17.25 12.9813 16.0188 11.75 14.5 11.75Z", MAYT = "M11.3471 13.0046C11.9051 11.8246 13.099 11 14.5 11C16.433 11 18 12.5671 18 14.5C18 16.4329 16.433 18 14.5 18H11.5C10.1193 18 9 16.8807 9 15.5C9 14.1706 10.0376 13.0836 11.3471 13.0046Z";
const HO = den("dau", MAYT, 'stroke="#000" stroke-width="3" stroke-linejoin="round"'), DUR = 900, T = 290;
/** Mây dùng chung cho các họ (folder-cloud, user-cloud...): gốc ở giữa đáy phẳng. Bẹp xuống nghiêng về bên phải, phồng sang trái nổi lên, rồi lắc sang phải và đậu xuống. Đáy và mép phải chạm 18 nên lúc động giữ lùi vào 0,12 đến 0,2. */
export const troi = (dur, o) => ({
  o, k: "150O -4, 175L -4, 420G 9, 600G -4, 770G 0", sx: "150O 1.03, 175L 1.03, 420G .98, 600G 1.02, 770G 1", sy: "150O .87, 175L .87, 420G 1.05, 600G .97, 770G 1",
  tx: `2L -.15, 150O -.64, 175L -.64, 420G -.8, 600G -.64, 770G -.15, ${dur - 1.4}L -.15, ${dur - 0.7}L 0`, ty: `2L -.12, 150O -.2, 175L -.2, 420G -1.2, 600G -.32, 770G -.15, ${dur - 1.4}L -.15, ${dur - 0.7}L 0`,
});
export default {
  y: "Mây bẹp xuống nghiêng một bên, phồng sang bên kia rồi nổi lên trôi vào trang giấy, đẩy trang ngả ra, lắc nhẹ rồi đậu lại chỗ cũ",
  spec: spec(DUR, {
    than: { o: "9 17", r: `${T}L 0, 460O -5.5, 640G .9, 800G 0`, tx: `${T}L 0, 460O -.4, 640G 0` },
    ...gap(DUR, `${T + 10}L 1, 480O .44, 655G 1.07, 810G 1`),
    d2: { o: "5.75 9.75", up: "than", d: "290L 0, 410O .09, 520L .09, 700G 0" },
    dau: troi(DUR, "13.5 18"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("dau", MAY, 2),
    "outline-duo": nenDuo(HO + den("than", MAYT, 'stroke="#000" stroke-width="2.8" stroke-linejoin="round"') + den("than", "M7.6 14.5H18V18H7.6z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + mang("dau", MAY, 2, 'opacity=".3"') + net("dau", MAY),
    fill: trangTo(HO + netDen("than", L1) + netDen("d2", L2)) + mang("dau", MAYT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("d2", L2) + mang("dau", MAYT),
  },
};
