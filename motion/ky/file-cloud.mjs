import { spec, net, mang, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 11.7341V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H9.0829", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
const MAY = "M19.3333 15.6667C17.6396 15.6667 16.2281 16.8213 15.8071 18.3819C15.654 18.3503 15.4956 18.3333 15.3333 18.3333C14.0447 18.3333 13 19.378 13 20.6667C13 21.9553 14.0447 23 15.3333 23H19.3333C21.3584 23 23 21.3583 23 19.3333C23 17.3084 21.3584 15.6667 19.3333 15.6667Z", MAYT = "M15.1295 17.3395C15.8735 15.7661 17.4653 14.6667 19.3333 14.6667C21.9107 14.6667 24 16.7561 24 19.3333C24 21.9105 21.9107 24 19.3333 24H15.3333C13.4924 24 12 22.5076 12 20.6667C12 18.8941 13.3835 17.4448 15.1295 17.3395Z";
const HO = den("dau", MAYT, 'stroke="#000" stroke-width="4" stroke-linejoin="round"'), DUR = 900, T = 290;
/** Mây dùng chung cho các họ (folder-cloud, user-cloud...): gốc ở giữa đáy phẳng. Bẹp xuống nghiêng về bên phải, phồng sang trái nổi lên, rồi lắc sang phải và đậu xuống. Đáy và mép phải chạm 24 nên lúc động giữ lùi vào 0,12 đến 0,2. */
export const troi = (dur, o) => ({
  o, k: "150O -4, 175L -4, 420G 9, 600G -4, 770G 0", sx: "150O 1.03, 175L 1.03, 420G .98, 600G 1.02, 770G 1", sy: "150O .87, 175L .87, 420G 1.05, 600G .97, 770G 1",
  tx: `2L -.2, 150O -.8533, 175L -.8533, 420G -1.0667, 600G -.8533, 770G -.2, ${dur - 1.4}L -.2, ${dur - 0.7}L 0`, ty: `2L -.16, 150O -.2667, 175L -.2667, 420G -1.6, 600G -.4267, 770G -.2, ${dur - 1.4}L -.2, ${dur - 0.7}L 0`,
});
export default {
  y: "Mây bẹp xuống nghiêng một bên, phồng sang bên kia rồi nổi lên trôi vào trang giấy, đẩy trang ngả ra, lắc nhẹ rồi đậu lại chỗ cũ",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: `${T}L 0, 460O -5.5, 640G .9, 800G 0`, tx: `${T}L 0, 460O -.5333, 640G 0` },
    ...gap(DUR, `${T + 10}L 1, 480O .44, 655G 1.07, 810G 1`),
    d2: { o: "7.6667 13", up: "than", d: "290L 0, 410O .09, 520L .09, 700G 0" },
    dau: troi(DUR, "18 24"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("dau", MAY, 2),
    "outline-duo": nenDuo(HO + den("than", MAYT, 'stroke="#000" stroke-width="3.7333" stroke-linejoin="round"') + den("than", "M10.1333 19.3333H24V24H10.1333z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + mang("dau", MAY, 2, 'opacity=".3"') + net("dau", MAY),
    fill: trangTo(HO + netDen("than", L1) + netDen("d2", L2)) + mang("dau", MAYT, 2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("d2", L2) + mang("dau", MAYT),
  },
};
