import { spec } from "./_td.mjs";
import goc, { xoeNgon, sapVach } from "../ky/hand-2-ban.mjs";
const DUR = 1080, T = 590;
export default {
  y: "Bàn tay co ngón thu về rồi đẩy mạnh tới trước, các ngón bật xoè rộng ra hiệu dừng lại, vạch cấm mở ngược rồi sập phập vào chỗ chặn làm biển cấm nảy lên, bàn tay giật ngửa theo rồi khép ngón về",
  spec: spec(DUR, {
    tay: { o: "11 22", s: `170S .92, 200L .92, 370O 1.12, ${T}L 1.12, ${T + 95}O 1.05, 880G 1`, r: `170S 5, 200L 5, 370O -3, ${T}L -3, ${T + 95}O -13, ${T + 125}L -13, 900G 2, 1030G 0`, ty: "170S -.5, 200L -.5, 370O 0", tx: `370L 0, ${T}L 0, ${T + 95}O -.6, 900G 0` },
    ...xoeNgon({ T, bat: 170, dinh: 370, xoe: 13, cup: 0.68, dai: 1.06, quat: -5, xong: 1030 }),
    dau: { o: "18.6667 18.6667", s: `170S .86, 440L .86, ${T}F 1, ${T + 90}O 1.12, 860G .97, 1000G 1`, r: `${T}L 0, ${T + 90}O 24, 850G -6, 1000G 0`, ty: "170S -.5, 200L -.5, 370O 0", tx: `370L 0, ${T}L .8, ${T + 90}O 1.6, 860G -.1, 1000G 0`, ty: `370L 0, ${T}L .5, ${T + 90}O -1, 860G .2, 1000G 0` },
    vach: { o: "18.6667 18.6667", up: "dau", r: sapVach(T, [140, 370], 150) },
  }, { tron: true }),
  ve: goc.ve,
};
