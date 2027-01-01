import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { nhanMoc } from "./arrows-cross.mjs";
import { k60 } from "./repeat-2.mjs";
const so = (n) => +n.toFixed(2), R = 6.3333, CUNG = (173.957 * Math.PI * R) / 180, DAI = CUNG + 3.6667, N = 18;
const diem = (g, x0 = 15.3333) => [x0 + R * Math.cos((g * Math.PI) / 180), 12 + R * Math.sin((g * Math.PI) / 180)];
/** Nửa nhộng bên phải: từ đầu hở trên, vòng qua phải, xuống cạnh đáy tới mũi. doi: nửa trái (quay nửa vòng). */
const ve = (doi) => { const f = ([x, y]) => (doi ? `${so(24 - x)} ${so(24 - y)}` : `${so(x)} ${so(y)}`); return `M${f(diem(-83.957))}` + Array.from({ length: N }, (_, i) => `A6.33 6.33 0 0 1 ${f(diem(-83.957 + (173.957 * (i + 1)) / N))}`).join("") + `L${f([11.6667, 18.3333])}`; };
/**
 * mo: mỗi nửa lùi ra xa nhau (âm là ép vào); rut: cánh tay ngang của mỗi nửa rút lại (0 đến 3,6), ngạnh đi theo; xoe: ngạnh vểnh (độ, dương là xoè ra xa thân);
 * nghieng: mỗi nửa xoay quanh tâm đầu tròn của nó; root: cả viên.
 */
export const nhong = (dur, { mo: m, rut, xoe, lech, root }) => {
  const op = hienDong(dur), o = { root, yen: yenNghi(dur) };
  [["a", 1], ["b", -1]].forEach(([n, h]) => {
    o["n" + n] = gon({ o: "12 12", tx: nhanMoc(m, h), ty: lech && nhanMoc(lech, h) });
    o["t" + n] = gon({ o: "12 12", up: "n" + n, d: nhanMoc(rut, 1 / DAI / 1.01), op }); o["g" + n] = { o: h > 0 ? "11.6667 18.3333" : "12.3333 5.6667", up: "n" + n, tx: nhanMoc(rut, h), r: xoe, op };
  });
  // Tấm nhạt cũng là hai nửa, mép phẳng ở giữa, gối nhau 0,3.
  for (const n of ["a", "b"]) o["p" + n] = { ...o["n" + n], op };
  return o;
};
const YB = "M16 5.7013c3.184.3333 5.6667 3.0267 5.6667 6.2987h0c0 3.4973-2.836 6.3333-6.3333 6.3333h-3.6667l3.3333 3.3333", YA = "M8 18.2987c-3.184-.3333-5.6667-3.0267-5.6667-6.2987h0c0-3.4973 2.836-6.3333 6.3333-6.3333h3.6667L9 2.3333";
const TB = "M22.6667 12c0-3.7667-2.8213-6.9013-6.5627-7.2933-.532-.0413-1.0413.3413-1.0987.8907-.0573.5493.3413 1.0413.8907 1.0987 2.72.284 4.7707 2.564 4.7707 5.304 0 2.9413-2.392 5.3333-5.3333 5.3333h-3.6667c-.552 0-1 .448-1 1 0 .188.0653.3533.156.5027.0093.052.048.1147.1373.204l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6267-1.6267h1.252c4.0427 0 7.3333-3.2893 7.3333-7.3333Z";
const TA = "M8.104 17.304c-2.72-.284-4.7707-2.564-4.7707-5.304 0-2.9413 2.392-5.3333 5.3333-5.3333h3.6667c.552 0 1-.448 1-1 0-.276-.112-.5267-.2933-.7067L9.7067 1.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267h-1.252C4.624 4.6667 1.3333 7.956 1.3333 12c0 3.7667 2.8213 6.9013 6.5627 7.2933.0347.0027.0707.0053.1053.0053.5053 0 .94-.3827.9933-.896.0573-.5493-.3413-1.0413-.8907-1.0987Z";
const a = (c) => net("ta", ve(0), c, AN) + net("ga", "M11.6667 18.3333 15 21.6667", c, AN), b = (c) => net("tb", ve(1), c, AN) + net("gb", "M12.3333 5.6667 9 2.3333", c, AN);
const DUR = 950;
export default {
  y: "Viên nhộng: hai nửa tách khỏi nhau mở hở cả bụng, rồi đóng đánh cộp làm viên nhộng ngắn tròn lại, hai ngạnh xoè ra vì cú va, viên nhộng lăn nghiêng bập bênh rồi dài ra nằm yên",
  spec: spec(DUR, nhong(DUR, {
    mo: k60("9S 1.1, 12L 1.1, 18F -2.9, 22L -2.9, 31O 0"), rut: k60("9S 3.2, 12L 3.2, 18F 2.4, 22L 2.4, 32O 0"), xoe: k60("12S 8, 18F 0, 22O -24, 29S 8, 38S 0"),
    root: { o: "12 12", r: k60("9S -7, 12L -7, 18F 0, 27O 17, 38S -7, 48S 0"), ty: k60("18L 0, 27S .3, 38S 0") },
  }), { tron: true }),
  ve: {
    outline: net("yen", YB, 2) + a(2) + net("yen", YA) + b(1),
    "outline-duo": mo(0.3, mang("yen", "M9.33 5.33H14.67A6.67 6.67 0 0 1 14.67 18.67H9.33A6.67 6.67 0 0 1 9.33 5.33Z", 2), mang("pa", "M11.85 5.33H14.67A6.67 6.67 0 0 1 14.67 18.67H11.85Z", 2, AN), mang("pb", "M12.15 5.33H9.33A6.67 6.67 0 0 0 9.33 18.67H12.15Z", 2, AN)) + net("yen", YB) + a(1) + net("yen", YA) + b(1),
    fill: mang("yen", TB, 2) + a(2) + mang("yen", TA) + b(1), "fill-duo": mo(0.4, mang("yen", TB, 2), a(2)) + mang("yen", TA) + b(1),
  },
};
