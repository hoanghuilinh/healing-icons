import { spec, net, mang } from "./_dung.mjs";
import { veBaO } from "./grid-plus.mjs";
const KINH = "M13 15.25C14.2426 15.25 15.25 14.2426 15.25 13C15.25 11.7574 14.2426 10.75 13 10.75C11.7574 10.75 10.75 11.7574 10.75 13C10.75 14.2426 11.7574 15.25 13 15.25Z", CAN = "M14.57 14.612L16.208 16.25";
const KINHT = "M15.56 14.542C15.833 14.09 16 13.566 16 13C16 11.346 14.654 10 13 10C11.346 10 10 11.346 10 13C10 14.654 11.346 16 13 16C13.544 16 14.047 15.844 14.487 15.59L15.677 16.781C15.823 16.927 16.015 17.001 16.207 17.001C16.399 17.001 16.591 16.928 16.737 16.781C17.03 16.489 17.03 16.013 16.737 15.72L15.559 14.542ZM11.5 13C11.5 12.173 12.173 11.5 13 11.5C13.827 11.5 14.5 12.173 14.5 13C14.5 13.827 13.827 14.5 13 14.5C12.173 14.5 11.5 13.827 11.5 13Z";
// Kính đi trọn một vòng tròn bán kính R từ góc dưới phải, theo chiều kim đồng hồ: qua ô dưới trái, ô chéo, ô trên phải rồi về. LUI: quãng lùi ra góc lúc lấy đà.
const [T0, T1, N, R, LUI] = [140, 620, 24, 1.52, 0.65], n2 = (v) => +v.toFixed(3);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), g = Math.PI * (0.25 + 2 * e), r = R + LUI * Math.max(0, 1 - u / 0.3) ** 2; return { t: Math.round(T0 + (T1 - T0) * u), x: r * Math.cos(g) - R * Math.SQRT1_2, y: r * Math.sin(g) - R * Math.SQRT1_2 }; });
const moc = (k) => `${vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n2(v[k])}`).join(", ")}, 720G ${k === "x" ? -0.1 : 0.1}, 840G 0`;
/** Ô bị kính tới gần: bắt đầu nhích lúc a, xa nhất lúc b, giữ tới c. */
const ne = (a, b, c, x) => `${a}L 0, ${b}S ${x}, ${c}L ${x}, ${c + 175}G ${n2(-x * 0.12)}, ${c + 305}G 0`;
export default {
  y: "Kính lúp lùi ra góc rồi lia trọn một vòng nhỏ để tìm, tới gần ô nào thì ô đó nhích né ra, lần lượt ô dưới, ô chéo, ô trên, kính về chỗ thì cả ba dồn lại",
  spec: spec(900, {
    kinh: { o: "13 13", tx: moc("x"), ty: moc("y"), r: "140O -8, 330G 10, 480G 6, 620G -3, 740G 0", s: "140O .92, 300G 1, 620G 1.05, 740G .98, 850G 1" },
    ngang: { o: "5 13", tx: ne(180, 275, 365, -1.55), r: ne(180, 275, 365, -5) },
    cheo: { o: "5 5", tx: ne(245, 355, 410, -1.2), ty: ne(245, 355, 410, -1.2) },
    doc: { o: "13 5", ty: ne(270, 375, 515, -1.62), r: ne(275, 380, 510, 5) },
  }, { tron: true }),
  ve: veBaO((c) => net("kinh", KINH, c) + net("kinh", CAN, c), { phut: (c) => mang("kinh", KINHT, c, 'fill-rule="evenodd"') }),
};
