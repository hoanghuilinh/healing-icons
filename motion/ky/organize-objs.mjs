import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua, hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== Dùng chung: thân mũi tên thẳng đứng có hai đầu đi riêng, nét luôn dày 2 =====
const so = (n) => +n.toFixed(4);
/** Thân vẽ từ đầu a tới đầu b (toạ độ y lúc nghỉ), dài nhất `toi`. ma, mb: dãy mốc đầu a, đầu b đi bao nhiêu theo y; them: kênh khác (tx). Lúc nghỉ thân phải ẩn (lớp `yen`). */
export const thanDoc = (dur, { x, a, b, toi }, ma, mb, them = {}) => {
  const A = doc("ty", ma ?? "1L 0", dur), B = doc("ty", mb ?? "1L 0", dur), h = Math.sign(b - a);
  const d = gonMoc((t) => { const l = h * (b + B(t) - a - A(t)); if (l > toi || l < 1) throw Error(`thân dài ${l.toFixed(1)} lúc ${t.toFixed()} ms`); return (1 - l / toi) / 1.01; }, dur, 0.002, nutCua(ma, mb), 0, 4);
  return gon({ o: `${x} ${a}`, ty: ma, d, op: hienDong(dur), ...them });
};
/** Nét của thân ở trên. */
export const veThanDoc = (part, { x, a, b, toi }, c) => net(part, `M${x} ${a}V${so(a + Math.sign(b - a) * toi)}`, c, AN);
/** Đầu mũi: [x, y] đỉnh, w nửa bề ngang, h: 1 chỉ xuống, -1 chỉ lên. */
export const dauDoc = (part, [x, y], w, h, c, them = AN) => net(part, `M${so(x - w)} ${so(y - h * w)}L${x} ${y}L${so(x + w)} ${so(y - h * w)}`, c, them);
/** Quay đều tay: từ v0 tới v1 trong [f0, f1] khung (lưới 60), vào và ra êm trong `a`, `b` khung, giữa chừng tốc độ không đổi nên không khung nào nhảy quá xa. a = f1 - f0, b = 0: nhanh dần đều như rơi. */
export const quayDeu = (f0, f1, v0, v1, a = 5, b = 5) => {
  const V = (v1 - v0) / (f1 - f0 - a / 2 - b / 2), s = (x) => { const n = f1 - f0; return x < a ? (V * x * x) / 2 / a : x > n - b ? v1 - v0 - (V * (n - x) ** 2) / 2 / b : V * (x - a / 2); }, K = 50 / 3;
  return [...Array(a + 1).keys(), ...Array.from({ length: b + 1 }, (_, i) => f1 - f0 - b + i)].map((x) => `${so((f0 + x) * K)}L ${so(v0 + s(x))}`).filter((m, i, M) => m !== M[i - 1]).join(", ");
};
// ===== organize-objs =====
export const THAN = { x: 17, a: 3.6667, b: 20.3333, toi: 23 };
/** tren, duoi: hai đỉnh mũi đi theo y; ngang: cả mũi dạt ngang; o1 (trên), o2 (dưới): kênh của hai ô. Ô nét và ô tô lệch tâm 0,33 nên mỗi ô có hai bộ phận cùng mốc. */
export const gatO = (dur, { tren, duoi, ngang, o1, o2 }) => spec(dur, {
  yen: yenNghi(dur), tl: thanDoc(dur, THAN, tren, duoi, { tx: ngang }), mt: { o: "17 3.6667", ty: tren, tx: ngang, op: hienDong(dur) }, md: { o: "17 20.3333", ty: duoi, tx: ngang, op: hienDong(dur) },
  o1: { o: "7 7", ...o1 }, o2: { o: "7 17", ...o2 }, t1: { o: "6.6667 6.6667", ...o1 }, t2: { o: "6.6667 17.3333", ...o2 },
}, { tron: true });
const VUONG = (y) => `M9 ${y}H5C4.2636 ${y} 3.6667 ${so(y + 0.5969)} 3.6667 ${so(y + 1.3333)}V${so(y + 5.3333)}C3.6667 ${so(y + 6.0697)} 4.2636 ${so(y + 6.6666)} 5 ${so(y + 6.6666)}H9C9.7364 ${so(y + 6.6666)} 10.3333 ${so(y + 6.0697)} 10.3333 ${so(y + 5.3333)}V${so(y + 1.3333)}C10.3333 ${so(y + 0.5969)} 9.7364 ${y} 9 ${y}Z`;
const O1 = VUONG(3.6667), O2 = VUONG(13.6667);
const T2 = "M8.5128 13.3333H4.8205C3.6309 13.3333 2.6667 14.2983 2.6667 15.4872V19.1795C2.6667 20.3684 3.6309 21.3333 4.8205 21.3333H8.5128C9.7024 21.3333 10.6667 20.3684 10.6667 19.1795V15.4872C10.6667 14.2983 9.7024 13.3333 8.5128 13.3333Z", T1 = "M8.5128 2.6667H4.8205C3.6309 2.6667 2.6667 3.6316 2.6667 4.8206V8.5128C2.6667 9.7017 3.6309 10.6667 4.8205 10.6667H8.5128C9.7024 10.6667 10.6667 9.7017 10.6667 8.5128V4.8206C10.6667 3.6316 9.7024 2.6667 8.5128 2.6667Z";
const MF = "M19.6267 16.2933 18 17.92V6.0813L19.6267 7.708C19.8213 7.9027 20.0773 8.0013 20.3333 8.0013 20.5893 8.0013 20.8453 7.904 21.04 7.708 21.4307 7.3174 21.4307 6.684 21.04 6.2933L17.7067 2.96C17.316 2.5693 16.6827 2.5693 16.292 2.96L12.9587 6.2933C12.568 6.684 12.568 7.3174 12.9587 7.708 13.3493 8.0987 13.9827 8.0987 14.3733 7.708L16 6.0813V17.9188L14.3733 16.2921C13.9827 15.9015 13.3493 15.9015 12.9587 16.2921 12.568 16.6828 12.568 17.3161 12.9587 17.7068L16.292 21.0401C16.4867 21.2348 16.7427 21.3335 16.9987 21.3335 17.2547 21.3335 17.5107 21.2361 17.7053 21.0401L21.0387 17.7068C21.4293 17.3161 21.4293 16.6828 21.0387 16.2921 20.648 15.9015 20.0147 15.9015 19.624 16.2921L19.6267 16.2933Z";
const ten = (c, yen) => yen + veThanDoc("tl", THAN, c) + dauDoc("mt", [17, 3.6667], 3.3333, -1, c) + dauDoc("md", [17, 20.3333], 3.3333, 1, c);
const tenNet = (c) => ten(c, dauDoc("yen", [17, 20.3333], 3.3333, 1, c, "") + dauDoc("yen", [17, 3.6667], 3.3333, -1, c, "") + net("yen", "M17 20V4", c));
const DUR = 950;
export default {
  y: "Hai ô tuột xộc xệch ra khỏi hàng, mũi tên hai đầu thu ngắn nép xuống dưới rồi vuốt ngược lên như thước gạt, ô nào bị ngạnh gạt trúng thì bật vào thẳng hàng, vuốt xong mũi thả đầu dưới dài xuống như cũ",
  spec: gatO(DUR, {
    tren: "166.667S 7.4, 216.667L 7.4, 400S -1.9, 466.667L -1.9, 650S .3, 800S 0", duoi: "166.667S .9, 233.333L .9, 416.667S -6.6, 466.667L -6.6, 616.667F 1.1, 683.333L 1.1, 850S 0", ngang: "166.667S 2, 233.333L 2, 316.667S 1.5, 350L 1.5, 433.333S .8, 616.667S 0",
    o2: { tx: "180S 2.1, 283L 2.1, 385O -1, 560G 0", ty: "180S .6, 283L .6, 385O 0", r: "180S 13, 283L 13, 385O -5, 570G 0" }, o1: { ty: "180S -.7, 350L -.7, 455O 0", tx: "210S 1.7, 350L 1.7, 455O -.7, 640G 0", r: "210S -14, 350L -14, 455O 5, 650G 0" },
  }),
  ve: {
    outline: tenNet(2) + net("o2", O2) + net("o1", O1),
    "outline-duo": mang("o2", O2, 2, 'opacity=".3"') + net("o2", O2) + mang("o1", O1, 2, 'opacity=".3"') + net("o1", O1) + tenNet(1),
    fill: ten(2, mang("yen", MF, 2)) + mang("t2", T2) + mang("t1", T1),
    "fill-duo": mang("t2", T2, 2, 'opacity=".4"') + mang("t1", T1, 2, 'opacity=".4"') + ten(1, mang("yen", MF)),
  },
};
