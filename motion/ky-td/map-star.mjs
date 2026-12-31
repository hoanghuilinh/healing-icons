import { spec } from "./_td.mjs";
import goc, { bat } from "../ky/map-star.mjs";
import { doiThem } from "../ky/map-refresh.mjs";
import { track } from "../ky/_dung.mjs";
import { tai } from "../ky/file.mjs";
import { nhaySao } from "../ky/file-star.mjs";
const DUR = 1000, T = 615, S = nhaySao(DUR, 18, 14.7573, T, { cao: 5.6, ngang: 4, co: 1 }), khongLui = (m) => m.replaceAll("-.1733", "0").replaceAll("-.5333", ".45");
const DOI = `175L 0, 290O 3.6, ${T - 60}L 3.6, ${T + 30}G 0`, CHO = track("tx", DOI, DUR);
const G = bat(DUR, `140O 2.2, 157L 2.2, 304G -2.6, ${T - 115}L -2.2, ${T}F .2, ${T + 85}O 1.8, ${T + 220}G -.4, ${T + 325}G 0`, [0.4, 0.85, 0.9, 0.6], { rut: { phai: `188L 0, 280O 5.9, ${T - 45}L 5.9, ${T + 60}G 0`, day: `0L 0, 110O 1, 200L 1.5, ${T - 60}L 1.5, ${T + 60}O 1, ${T + 240}G 0` } });
export default {
  y: "Sao nhún sâu xuống làm tờ bản đồ võng hẳn như tấm bạt, tờ giấy bật căng vồng lên hất sao văng chếch ra ngoài mép phải xoay hai cánh trên không, sao rơi về đáp xuống thì tờ giấy võng thêm một nhịp nhỏ rồi phẳng lại",
  spec: spec(DUR, {
    ...G,
    // Nền Outline Duo ở đáy theo sao sang phải, không để khoảng trống giữa giấy và sao.
    ...doiThem(G, DUR, "bj", (t) => [tai(CHO, t), 0]),
    cat: { o: "12 12", tx: `180L 0, 290O 3.4, ${T - 30}L 3.4, ${T + 50}G 0`, ty: `180L 0, 290O -5.2, ${T - 30}L -5.2, ${T + 50}G 0` },
    cho: { o: "12 12", tx: DOI },
    nhay: { ...S.nhay, tx: khongLui(S.nhay.tx), ty: khongLui(S.nhay.ty), sy: `150O .76, 190L .76, 335O 1.06, ${T - 135}L 1, ${T}F 1.03, ${T + 65}O .82, ${T + 200}G 1.03, ${T + 310}G 1` },
    sao: { ...S.sao, r: `190L 0, ${T}S 147, ${T + 100}O 145, ${T + 220}G 144` },
  }, { tron: true }),
  ve: goc.ve,
};
