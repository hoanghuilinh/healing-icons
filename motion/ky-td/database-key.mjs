import { spec, doc, ghi } from "./_td.mjs";
import { den } from "../ky/_dung.mjs";
import { veChia, tron } from "../ky/database-key.mjs";
import { songTru } from "../ky/database-check.mjs";
import { GIAN } from "./database-check.mjs";
const DUR = 1000, A = 285, B = 640;
// Chìa vặn trọn một vòng quanh thân: goc(t) là góc vặn, bề rộng nhìn thấy là cos của nó; răng lật lên trên rồi về dưới.
const vong = doc("r", `${A}L 0, ${B}S 360`, DUR), c = (t) => Math.cos((vong(t) * Math.PI) / 180);
// Vòng chìa không dẹt hẳn thành một nét (còn từ 0,42 bề rộng), để lúc nào cũng đọc ra chìa khoá.
const rong = (t) => Math.sqrt(0.18 + 0.82 * c(t) ** 2);
const rut = (d) => ({ d: `155O ${d}, 180L ${d}, ${A}F 0` });
export default {
  y: "Chìa khoá lùi lại chúi mũi, đâm vọt chéo xuống rồi vặn trọn một vòng quanh thân, răng lật lên trên rồi về dưới, cú vặn bung ba tầng trụ giãn ra như đàn xếp rồi sập khít xuống lần lượt",
  spec: spec(DUR, {
    chia: { o: "15 19", tx: `155O -2, 180L -2, ${A}F 2, ${B - 75}L 2, 820G -.3, 920G 0`, ty: `155O .2, 180L .2, ${A}F 1.8, ${B - 75}L 1.8, 820G 0`, r: `155O 16, 180L 16, ${B - 75}L 16, 820G -4, 920G 0` },
    vong: { o: "15 19", up: "chia", sy: ghi((t) => (2 * rong(t) + 0.75) / 2.75, DUR) },
    ruot: { o: "15 19", up: "chia", sy: ghi((t) => Math.max(0.01, (2 * rong(t) - 0.75) / 1.25), DUR) },
    rang: { o: "21 19", up: "chia", sy: ghi(c, DUR) },
    ...songTru(DUR, 345, GIAN, { day: rut(0.32), giua: rut(0.22) }),
  }, { tron: true }),
  // Lỗ thêm đi theo vành dưới: chìa đi xa thì khối mờ Fill Duo vẫn giữ mép khuyết như lúc nghỉ, không lòi vết cắt.
  ve: veChia(den("day", tron(5.6667))),
};
