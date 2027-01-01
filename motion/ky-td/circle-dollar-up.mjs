import goc, { no } from "../ky/circle-dollar-up.mjs";
const b = { vong: 0.84, cao: 0.9, dola: 0.82, y: 0.6, mep: 11, lech: 0.5 }, c = { vong: 0.93, dola: 0.96, x: -0.6, y: -0.2, mep: 14, lech: 0 }, d = { vong: 1.02, cao: 1.01, dola: 1.14, x: -1.45, y: -0.8, mep: 19, lech: -0.7 }, e = { vong: 1.12, cao: 1.02, dola: 1.36, x: -2.3, y: -1, mep: 21, lech: -1.4 };
export default {
  y: "Giá tăng vọt: mũi tên nhún sâu làm đồng tiền xẹp dí xuống, rồi leo ba bậc mỗi lúc một cao, mỗi bậc đồng tiền nở thêm một cỡ và nhấc khỏi đáy, phồng căng quá khung một nhịp rồi xì từ từ về cỡ cũ",
  spec: no(1220, {
    mui: "180S -2.6, 195L -2.6, 305S 1, 350L 1, 470S 4.2, 520L 4.2, 660S 8, 730L 8, 1060S -.35, 1180G 0",
    duoi: "180S -2.6, 195L -2.6, 305S .3, 350L 1, 470S 3.4, 520L 4.2, 660S 6.9, 730L 8, 1060S -.35, 1180G 0",
    xoe: "180S 0, 195L 0, 305S -5, 350L 0, 470S -5, 520L 0, 660S -6, 730L 0, 1060L 0, 1180L 0",
  }, [["190S", b], ["240L", b], ["345S", c], ["400L", c], ["510S", d], ["575L", d], ["705S", e], ["770L", e], ["1070S", { vong: 0.97, dola: 0.94, mep: 3 }], ["1185G", {}]]),
  ve: goc.ve,
};
