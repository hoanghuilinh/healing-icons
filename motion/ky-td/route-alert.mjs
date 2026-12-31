import { spec } from "./_td.mjs";
import goc, { vong2 } from "../ky/route-alert.mjs";
const DUR = 880, T = 310;
export default {
  y: "Dấu than thu mình nhấc lên rồi nện thật mạnh xuống lòng vòng tròn, cả vòng lún sâu kéo hai đoạn đường hai bên võng gập theo như dây căng, đường bật vòng nảy vọt ngược lên rồi rung nhỏ dần và căng thẳng lại",
  spec: spec(DUR, {
    ...vong2(DUR, `${T}L 0, ${T + 115}O 5.2, ${T + 135}L 5.2, ${T + 275}S -2.6, ${T + 415}S 1, ${T + 540}S 0`, { co: 0.13, sup: 0.3, truot: 2 }),
    dau: { o: "12 16.6667", up: "tron", ty: `155O -2.3, 210L -2.3, ${T}F 1, ${T + 125}L 1, ${T + 275}G -.9, ${T + 420}G .2, ${T + 530}G 0`, sy: `155O .82, 210L .82, ${T}F 1.05, ${T + 60}O .88, ${T + 220}G 1`, sx: `155O .96, 210L .96, ${T}F 1` },
  }, { tron: true }),
  ve: goc.ve,
};
