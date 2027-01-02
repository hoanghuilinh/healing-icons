import { spec } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { veDivider, chamHang } from "./divider-x.mjs";
/** Ống hạt: hai khối là thành ống (ong: dãy mốc ty), năm hạt trong ống: hat(i) là dãy mốc ty của hạt i, 0 trên cùng. Mốc đếm bằng khung 60 Hz. */
export const ongHat = (dur, ong, hat) => spec(dur, { a: { o: "5.6667 12", ty: k60(ong) }, b: { o: "18.3333 12", ty: k60(ong) }, ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`h${i}`, { o: "12 12", ty: k60(hat(i)) }])) });
const Y = [3.6667, 7.8333, 12, 16.1667, 20.3333], so = (n) => +n.toFixed(3);
/** Quãng đi để năm hạt dồn sát thành chồng: hạt i tới cao độ y0 + i * buoc. */
export const don = (y0, buoc) => (i) => so(y0 + i * buoc - Y[i]);
export const veOng = veDivider(true, (c) => Y.map((y, i) => chamHang(`h${i}`, 12, y, c)).join(""));
const TREN = don(2.1, 2.95);
export default {
  y: "Xóc ống hạt: hai khối là thành ống hạ xuống rồi giật phắt lên, năm hạt bị hất dồn đống ở miệng ống, ống dằn xuống thì hạt tuột về từng viên, viên dưới rơi trước, nẩy nhẹ một cái",
  spec: ongHat(950, "8S 1.6, 9L 1.6, 15O -1.9, 23L -1.9, 29F .7, 36S -.3, 43S 0", (i) => {
    const r = 23 + (4 - i) * 2.25, n = r + 4 + i * 0.75;
    return `8S ${so(0.5 + 0.1 * i)}, 9L ${so(0.5 + 0.1 * i)}, ${16 + i * 0.5}O ${TREN(i)}, ${r}L ${TREN(i)}, ${n}F 0, ${n + 4}O ${so(-0.35 - 0.1 * i)}, ${n + 8}F 0`;
  }),
  ve: veOng,
};
