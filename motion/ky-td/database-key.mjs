import { spec, doc, ghi } from "./_td.mjs";
import goc, { nacTru } from "../ky/database-key.mjs";
const DUR = 1000, A = 280, B = 440, VE = 510, C = 640;
// Chìa vặn nửa vòng quanh thân cho răng lật lên trên, giữ một nhịp rồi vặn về. Răng dài ngắn theo cos góc vặn; quãng nằm dẹt rơi đúng lúc vặn nhanh nhất.
const goc_ = doc("r", `${A}L 0, ${B}S 180, ${VE}L 180, ${C}S 0`, DUR), c = (t) => Math.cos((goc_(t) * Math.PI) / 180);
// Vòng chìa không dẹt hẳn thành một nét (còn từ 0,55 bề rộng), để lúc nào cũng đọc ra chìa khoá.
const rong = (t) => Math.sqrt(0.3 + 0.7 * c(t) ** 2);
const rut = (d) => ({ d: `155O ${d}, 180L ${d}, ${A}F 0` });
export default {
  y: "Chìa khoá lùi lại chúi mũi, đâm vọt chéo xuống rồi vặn nửa vòng cho răng lật lên trên, trụ được mở khoá: từng tầng nấc lên dứt khoát, mặt đĩa bật cao như nắp mở, chìa vặn về thì cả ba tầng cùng sập xuống một lượt",
  spec: spec(DUR, {
    chia: { o: "15 19", tx: `155O -2, 180L -2, ${A}F 1.2, 560L 1.2, 760G -.2, 900G 0`, ty: `155O .2, 180L .2, ${A}F 1, 560L 1, 780G 0`, r: `155O 16, 180L 16, ${A}F 14, 560L 14, 760G -4, 900G 0` },
    vong: { o: "15 19", up: "chia", sy: ghi((t) => (2 * rong(t) + 0.75) / 2.75, DUR) },
    ruot: { o: "15 19", up: "chia", sy: ghi((t) => (2 * rong(t) - 0.75) / 1.25, DUR) },
    rang: { o: "21 19", up: "chia", sy: ghi(c, DUR) },
    ...nacTru(DUR, 310, { cao: [1.2, 1.2667, 4.6], tre: 55, len: 75, sap: 525, roi: 105, dan: [0, 0.4, 0.9333] }, { day: rut(0.32), giua: rut(0.22) }),
  }, { tron: true }),
  ve: goc.ve,
};
