import { spec } from "./_td.mjs";
import goc, { khoaDat } from "../ky/earth-lock.mjs";
const DUR = 980, T = 540;
export default {
  y: "Khoá nhún rồi bật lên, càng mở toang, lục địa tuột neo trôi dạt sang trái, khoá rơi sập mạnh xuống giật lục địa về, quả đất bị kéo dúi về phía khoá rồi nảy lại và đứng yên",
  spec: spec(DUR, khoaDat(DUR, {
    khoa: { ty: `130O 0, 340O -3.6, ${T - 130}G -3.4, ${T}F 0`, tx: `130G 0, 340O 1.6, ${T}F 0`, r: `130G 0, 340O 11, ${T - 130}G 10, ${T}F 0`, sy: `130O .82, 290O 1.05, 410G 1, ${T}L 1, ${T + 70}O .82, ${T + 230}P 1`, sx: `130O 1.06, 290O .97, 410G 1, ${T}L 1, ${T + 70}O 1.07, ${T + 230}P 1` },
    cang: { r: `120G 0, 320P 48, ${T - 120}G 45, ${T}F 0`, ty: `120G 0, 300O -.9, ${T - 120}G -.9, ${T}F 0` },
    q: `150L 0, 430S -4.4, ${T}L -4.9, ${T + 125}S 1.7, ${T + 260}G -.5, ${T + 380}G 0`,
    tx: `150L 0, 330O -1.8, ${T}L -1.8, ${T + 100}O 1.4, ${T + 250}G -.4, ${T + 380}G 0`, ty: `150L 0, 330O -1.6, ${T}L -1.6, ${T + 100}O 1.6, ${T + 250}G -.4, ${T + 380}G 0`,
  }).bp, { tron: true }),
  ve: goc.ve,
};
