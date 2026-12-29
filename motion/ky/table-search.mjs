import { spec, net, mang } from "./_dung.mjs";
import { keChu, bangDau } from "./table-download.mjs";
const KINH = "M12.5 14.75C13.7426 14.75 14.75 13.74 14.75 12.5C14.75 11.26 13.7426 10.25 12.5 10.25C11.2574 10.25 10.25 11.26 10.25 12.5C10.25 13.74 11.2574 14.75 12.5 14.75Z", CAN = "M14.09 14.09L15.75 15.75";
// Hai bản tô: vành liền cán của hình gốc.
const KINHT = "M15.075 14.01C15.338 13.5699 15.5 13.05 15.5 12.5C15.5 10.85 14.154 9.5 12.5 9.5C10.846 9.5 9.5 10.85 9.5 12.5C9.5 14.15 10.846 15.5 12.5 15.5C13.055 15.5 13.568 15.34 14.014 15.08L15.22 16.2802C15.366 16.4302 15.558 16.5001 15.75 16.5001C15.942 16.5001 16.134 16.4303 16.28 16.2802C16.573 15.9902 16.573 15.5101 16.28 15.22L15.075 14.01ZM11 12.5C11 11.67 11.673 11 12.5 11C13.327 11 14 11.67 14 12.5C14 12.91 13.832 13.29 13.562 13.5601H13.558C13.287 13.83 12.913 14 12.5 14C11.673 14 11 13.33 11 12.5Z";
// Kính đi trọn một vòng tròn bán kính R trong ô bảng, theo chiều kim đồng hồ từ góc dưới phải: qua cột đầu, qua hàng tiêu đề rồi về. LUI: quãng lùi ra góc lúc lấy đà.
const DUR = 900, [T0, T1, N, R, LUI] = [140, 590, 24, 1.45, 0.7], n3 = (v) => +v.toFixed(3);
const vong = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.45 * u + 0.55 * u * u * (3 - 2 * u), g = Math.PI * (0.25 + 2 * e), r = R + LUI * Math.max(0, 1 - u / 0.3) ** 2; return { t: Math.round(T0 + (T1 - T0) * u), x: r * Math.cos(g) - R * Math.SQRT1_2, y: r * Math.sin(g) - R * Math.SQRT1_2 }; });
const moc = (k) => `${vong.map((v, i) => `${v.t}${i ? "L" : "O"} ${n3(v[k])}`).join(", ")}, 700G ${k === "x" ? -0.1 : 0.1}, 820G 0`;
/** Đường kẻ bị kính lùa: bắt đầu lúc a, xa nhất lúc b, giữ tới c. */
const ne = (a, b, c, x) => [[a, "L", 0], [b, "S", x], [c, "L", x], [c + 180, "G", -x * 0.14], [c + 310, "G", 0]];
export default {
  y: "Kính lúp lùi ra góc rồi lia trọn một vòng trong ô bảng để dò, tới gần cột đầu thì đường kẻ dọc né sang trái, lên gần tiêu đề thì đường kẻ ngang né lên, kính về chỗ thì hai đường lần lượt trả về",
  spec: spec(DUR, {
    kinh: { o: "12.5 12.5", tx: moc("x"), ty: moc("y"), r: "140O -8, 330G 12, 480G 6, 600G -3, 730G 0", s: "140O .9, 290G 1, 590G 1.05, 710G .98, 830G 1" },
    than: { o: "3 15.5", tx: "217L 0, 317S -.5, 375L -.5, 560G .08, 690G 0", ty: "295L 0, 405S -.45, 465L -.45, 655G .08, 790G 0", r: "295L 0, 405S -1.4, 465L -1.4, 655G .3, 790G 0" },
    ...keChu(DUR, ne(290, 400, 465, -1.2), ne(212, 312, 380, -1.2)),
  }, { tron: true }),
  ve: bangDau((c) => net("kinh", KINH, c) + net("kinh", CAN, c), (c) => mang("kinh", KINHT, c, 'fill-rule="evenodd"')),
};
