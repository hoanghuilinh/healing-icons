import { spec } from "./_dung.mjs";
import { nhan, pip, vePip } from "./pict-in-pict-bottom-left.mjs";
export const G = [1, -1];
/** Dời dọc đường chéo: m dương là về góc dưới trái. */
export const cheo = (m, x = "tx", y = "ty") => ({ [x]: nhan(m, -1), [y]: m });
const DUR = 950;
export default {
  y: "Cửa sổ nhỏ tuột khỏi góc rơi chéo vào lòng khung, mũi tên nhún người đỡ lấy, cả khung lún theo, rồi mũi tên hất một phát tâng nó bay xoay một phần tư vòng về đúng góc như tâng cầu",
  spec: spec(DUR, pip(DUR, G, {
    cua: { o: "16.6667 7.3333", deu: 90, ...cheo("116.67S -.7, 133.33L -.7, 300F 3, 383.33O 3.7, 433.33L 3.7, 583.33O -1.6, 733.33G .3, 866.67G 0"), r: "450L 0, 633.33S 96, 750G 88, 866.67G 90" },
    rong: "250L 0, 300F -.7, 383.33O -1.4, 433.33L -1.4, 500S 0", cao: "250L 0, 300F -.7, 383.33O -1.4, 433.33L -1.4, 500S 0", heDoc: null, heNgang: null,
    ten: {
      ...cheo("100L 0, 200S .6, 233.33L .6, 300F 1.5, 383.33O 2.1, 433.33L 2.1, 533.33O -1.5, 733.33G .3, 866.67G 0", "x", "y"),
      ngan: "100L 0, 200S .6, 300L .6, 383.33O 1.6, 433.33L 1.6, 533.33O -.9, 733.33G .3, 866.67G 0", cup: "283.33L 0, 383.33O -8, 433.33L -8, 533.33O 8, 733.33G 0",
    },
    khung: cheo("233.33L 0, 300F .95, 383.33O 1.5, 433.33L 1.5, 566.67O -.6, 733.33G 0"),
  }), { tron: true }),
  ve: vePip(G, { hep: false, lien: true }),
};
