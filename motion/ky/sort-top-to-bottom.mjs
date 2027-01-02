import { spec, net, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-top-to-bottom: ba dòng là nan mành, đuôi mũi tên là dây kéo: mành tuột thì đuôi rút dọc vòng cung theo. =====
const Y = [5.6667, 12, 18.3333], R = 6.3333, so = (x) => +x.toFixed(3);
// Thân vẽ từ mũi ngược về đuôi; cung chẻ khúc 15 độ cho nét chạy dừng đúng chỗ. Dài 25,56.
const DAI = 3.3333 + Math.PI * R + 2.3333, N = 12, k = (4 / 3) * Math.tan(Math.PI / N / 4) * R, P = (i) => { const a = Math.PI / 2 + (i * Math.PI) / N; return [8.6667 + R * Math.cos(a), 12 + R * Math.sin(a), -Math.sin(a), Math.cos(a)]; };
const THAN = "M12 18.3333H8.6667" + Array.from({ length: N }, (_, i) => { const [a, b, u, v] = P(i), [x, y, p, q] = P(i + 1); return "C" + [a + u * k, b + v * k, x - p * k, y - q * k, x, y].map(so).join(" "); }).join("") + "H11";
/** rut: đuôi rút ngắn mấy đơn vị; ten: cả mũi tên; d1, d2, d3: dòng trên, giữa, dưới. Mọi mốc viết bằng số khung 60 Hz. */
export const manh = (dur, { rut, ten, d1, d2, d3 }) => {
  const kenh = (m) => Object.fromEntries(Object.entries(m).map(([a, v]) => [a, k60(v)])), T = k60(rut), f = doc("tx", T, dur), op = hienDong(dur);
  return spec(dur, {
    ten: { o: "8.6667 12", ...kenh(ten) }, yen: { ...yenNghi(dur), up: "ten" }, than: gon({ o: "12 12", up: "ten", op, d: gonMoc((t) => f(t) / DAI / 1.01, dur, 0.002, nutCua(T), 0, 4) }),
    ...Object.fromEntries([d1, d2, d3].map((m, i) => ["d" + (i + 1), { o: `18.6667 ${Y[i]}`, ...kenh(m) }])),
  }, { tron: true });
};
const MUI = "M9 15.3333 12 18.3333 9 21.3333", dong = (c) => Y.map((y, i) => net("d" + (i + 1), `M15.6667 ${y}H21.6667`, c)).join(""), ten = (c) => net("yen", "M12 18.3333h-3.3333c-3.4973 0-6.3333-2.836-6.3333-6.3333h0c0-3.4973 2.836-6.3333 6.3333-6.3333h2.3333", c) + net("than", THAN, c, AN) + net("ten", MUI, c);
export const VE = { outline: ten(2) + dong(1), "outline-duo": ten(1) + dong(1), fill: ten(2) + dong(1), "fill-duo": mo(0.4, dong(2)) + ten(1) };
export default {
  y: "Kéo mành: dòng trên nhấc lên rồi rơi tuột xuống, xô dòng giữa dồn lên dòng cuối thành một chồng sát đáy, đuôi mũi tên như dây kéo cũng tuột dọc vòng cung theo, rồi mành giãn đều trở lại từ dưới lên",
  spec: manh(950, {
    rut: "10L 0, 23F 11.5, 28L 11.5, 45S 0", ten: { ty: "8S -1, 10L -1, 22F 1.4, 27L 1.4, 42S -.3, 52S 0" },
    d1: { ty: "8S -1.6, 10L -1.6, 18F 3.5, 23O 9.3333, 27L 9.3333, 44S -.5, 54S 0" }, d2: { ty: "8S -.8, 10L -.8, 18F 0, 23O 6, 27.5L 6, 41S -.5, 51S 0" }, d3: { ty: "18.5L 0, 23.5O 2.6667, 28L 2.6667, 37S -.5, 48S 0" },
  }),
  ve: VE,
};
