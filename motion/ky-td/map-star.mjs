import { spec } from "./_td.mjs";
import goc, { bat } from "../ky/map-star.mjs";
import { nhaySao } from "../ky/file-star.mjs";
const DUR = 1000, T = 615, S = nhaySao(DUR, 18, 14.7573, T, { cao: 9, ngang: -3.6, co: 1 }), khongLui = (m) => m.replaceAll("-.1733", "0").replaceAll("-.5333", ".45");
export default {
  y: "Sao nhún sâu xuống làm tờ bản đồ võng hẳn như tấm bạt, tờ giấy bật căng vồng lên hất sao bay bổng vào giữa bản đồ xoay hai cánh trên không, sao rơi về đáp xuống thì tờ giấy võng thêm một nhịp nhỏ rồi phẳng lại",
  spec: spec(DUR, {
    ...bat(DUR, `140O 2.2, 157L 2.2, 304G -4, ${T - 115}L -3.2, ${T}F .2, ${T + 85}O 1.8, ${T + 220}G -.4, ${T + 325}G 0`, [0.25, 0.6, 1, 0.45], { rut: { phai: `180L 0, 290O 5, ${T - 30}L 5, ${T + 80}G 0`, day: `0L 0, 110O 1, 200L 1.5, ${T - 60}L 1.5, ${T + 60}O 1, ${T + 240}G 0` } }),
    cat: { o: "12 12", tx: `175L 0, 270O -2.3, ${T - 60}L -2.3, ${T + 50}G 0` },
    nhay: { ...S.nhay, tx: khongLui(S.nhay.tx), ty: khongLui(S.nhay.ty), sy: `150O .76, 190L .76, 335O 1.06, ${T - 135}L 1, ${T}F 1.03, ${T + 65}O .82, ${T + 200}G 1.03, ${T + 310}G 1` },
    sao: { ...S.sao, r: `190L 0, ${T}S 147, ${T + 100}O 145, ${T + 220}G 144` },
  }, { tron: true }),
  ve: goc.ve,
};
