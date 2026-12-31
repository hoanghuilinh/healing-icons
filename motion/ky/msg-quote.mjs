import { spec, net, mang, khoet } from "./_dung.mjs";
import { haiNgoac } from "./chat-bubble-quote.mjs";
export const BONG = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12c0 1.7587.4773 3.4027 1.2973 4.8227.5733 1.0747-.0707 3.616-1.2973 4.844 1.6667.0907 3.8627-.6627 4.844-1.2973.652.376 1.6853.8747 3.0387 1.1307.5773.1093 1.1747.1667 1.784.1667 5.3387 0 9.6667-4.328 9.6667-9.6667S17.3387 2.3333 12 2.3333Z";
export const KHOI = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12c0 1.8613.4947 3.7013 1.416 5.2947.3173.5947-.1267 2.6693-1.1227 3.6653-.2787.2787-.368.696-.2267 1.064.1413.368.4867.62.88.6413.1053.0053.2133.008.3213.008 1.5267 0 3.38-.5427 4.5867-1.1613.9.4573 1.8533.7827 2.8413.9707.6453.1227 1.3093.184 1.9707.184 5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
export const KHOID = "M12 1.3333C6.1091 1.3333 1.3334 6.1091 1.3334 12 1.3334 13.9341 1.8566 15.7424 2.7532 17.3027 2.7906 17.3791 2.8415 17.5563 2.8424 17.8629 2.8432 18.1691 2.7936 18.5385 2.6899 18.9329 2.4777 19.7403 2.0791 20.5063 1.6259 20.96 1.3471 21.2391 1.2584 21.656 1.3995 22.0244 1.5406 22.3928 1.8851 22.6437 2.279 22.6652 3.2655 22.7188 4.3509 22.5243 5.292 22.2501 5.9829 22.0488 6.648 21.7895 7.1891 21.5127 7.8931 21.8701 8.8513 22.2596 10.03 22.4825 10.6684 22.6035 11.328 22.6667 12 22.6667 17.8909 22.6667 22.6667 17.8909 22.6667 12 22.6667 6.1091 17.8909 1.3333 12 1.3333Z";
/** Bốn style của thân tròn kín góc (bộ phận `than`), dấu bên trong khai `up: "than"`. phu(c): dấu bản nét, phut(c): dấu Fill Duo, lo: lỗ khoét bản Fill. */
export const veTron = ({ phu, phut = phu, lo }) => ({
  outline: net("than", BONG) + phu(2),
  "outline-duo": mang("than", BONG, 2, 'opacity=".3"') + net("than", BONG) + phu(1),
  fill: khoet(lo, mang("than", KHOI)),
  "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + phut(1),
});
/** Quay từ góc a tới góc b trong khoảng T0 đến T1, tốc độ gần đều để mỗi khung không quay quá 21 độ. */
export const quayDeu = (T0, T1, a, b, n = 14) => Array.from({ length: n }, (_, i) => { const u = (i + 1) / n, e = 0.4 * u + 0.6 * u * u * (3 - 2 * u); return `${+(T0 + (T1 - T0) * u).toFixed(1)}L ${+(a + (b - a) * e).toFixed(2)}`; }).join(", ");
/** Hai dấu là một cặp cứng, quay quanh giữa cặp. r: góc quay của cặp so với bong bóng; than: bong bóng lăn quanh tâm. */
export const quayNgoac = (r, than) => { const n = { o: "12 11.3333", up: "than", r }; return { n1: n, n2: n, than: { o: "12 12", ...than } }; };
export default {
  y: "Cặp dấu mở ngoặc nhích tới lấy đà rồi lộn ngược nửa vòng thành dấu đóng ngoặc, khựng lại cho kịp đọc, lộn nốt nửa vòng nữa thành mở ngoặc như cũ, mỗi cú lộn đẩy bong bóng lăn về một bên",
  spec: spec(940, quayNgoac(`105S 12, ${quayDeu(105, 318, 12, -185)}, 375S -181, ${quayDeu(375, 572, -181, -367)}, 715G -357, 850G -360`, {
    r: "105S -4, 330S 11, 390L 11, 595S -10, 745G 2.5, 880G 0", tx: "105S 0, 330S .95, 390L .95, 595S -.1, 745G .25, 880G 0", ty: "105S -.4, 330S 0, 390L 0, 595S -.9, 745G 0",
  })),
  ve: veTron(haiNgoac(12.3333)),
};
