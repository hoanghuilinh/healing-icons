// Thư mục có dấu ở góc dưới phải (folder-plus, folder-check, folder-download, folder-lock): hình nghỉ hở viền để chừa chỗ cho dấu, lưng dừng ngay sau mặt trước.
// Bản tự do lưng nhô lên khỏi mặt trước (miệng há) và dấu rời xa, nên chân lưng nối dài sẵn, cạnh phải và cạnh đáy của mặt trước mọc theo dấu (mốc do `moc` ở _vien.mjs tính).
import { doc } from "./_td.mjs";
import { net, AN } from "../ky/_dung.mjs";
import { netThieu } from "./_vien.mjs";
const so = (n) => +n.toFixed(3), L = 5;
const cung = (a, b) => Array.from({ length: 7 }, (_, i) => { const g = ((a + ((b - a) * i) / 6) * Math.PI) / 180; return [so(18.3333 + 2.6667 * Math.cos(g)), so(17.6667 + 2.6667 * Math.sin(g))]; });
/** Hai đoạn viền còn thiếu của mặt trước: cạnh phải từ độ cao y đi xuống, cạnh đáy từ x đi sang, gặp nhau giữa góc bo. */
export const thieuBia = (y, x) => [[[21, y], ...cung(0, 45)], [[x, 20.3333], ...cung(90, 45)]];
const NEN = "M5.6667 9H18.3333A2.6667 2.6667 0 0 1 21 11.6667V17.6667A2.6667 2.6667 0 0 1 18.3333 20.3333H5.6667A2.6667 2.6667 0 0 1 3 17.6667V11.6667A2.6667 2.6667 0 0 1 5.6667 9Z";
const LUNGT = "M22 17H20V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333V17H2V6.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667Z";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667L2.13 10.5V17H21.87V10.5L22 8.6667V8.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z";
const thay = (h, part, d) => h.replace(new RegExp(`(data-part="${part}"[^>]*? d=")[^"]*`), `$1${d}`);
/** Hình bản tự do từ hình bản trong khung. y là chỗ cạnh phải của lưng dừng lúc nghỉ. */
export const hinhBia = (ve, hai, y) => Object.fromEntries(Object.entries(ve).map(([s, h]) => {
  if (s === "fill") return [s, thay(h, "lung", LUNGT)];
  // Mặt nạ của Fill Duo cũng có bộ phận "truoc": chỉ đổi mảng lưng.
  if (s === "fill-duo") return [s, thay(h, "lung", LUNGD)];
  const k = h.replace(/M3 11\.6667v-5\.3333/, "M3 16.5v-10.1667");
  return [s, netThieu(hai) + net("canh", `M21 ${y}V${y + L}`, 1, AN) + (s === "outline-duo" ? k.replace(/M5\.6667 9H18\.3333C[^"]*|M18\.3333 9C19\.8067[^"]*/, NEN) : k)];
}));
/** Lưng nhô lên khỏi mặt trước g đơn vị (chuỗi mốc): lưng đi lên, cạnh phải của lưng nối dài xuống tới góc mặt trước. */
export const haMieng = (dur, g) => {
  const G = doc("ty", g, dur), M = g.split(",").map((m) => /^\s*([\d.]+[OGFPSL]?)\s+(-?[\d.]+)/.exec(m));
  const n = Math.round(dur / 16.5), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), e = (t) => so(1 - Math.min(1, Math.max(0.2, G(t) + 0.2) / L)), co = T.filter((t) => G(t) > 0.05);
  const D = T.map((t) => [so(t), e(t)]).filter((m, i, A) => !i || i === n || m[1] !== A[i - 1][1] || m[1] !== A[i + 1][1]);
  const ty = M.map((m) => `${m[1]} ${so(-m[2])}`).join(", ");
  // Bộ máy chỉ nhận một cấp "up", nên cạnh nối đi theo bìa và lặp lại đường đi của lưng.
  return { lung: { o: "12 12", up: "than", ty }, canh: { o: "12 12", up: "than", ty, d: D.map(([t, x]) => `${t}L ${x}`).join(", "), op: `0L 0, ${so(co[0] - 17)}L 0, ${so(co[0] - 16)}L 1, ${so(co.at(-1) + 16)}L 1, ${so(co.at(-1) + 17)}L 0` } };
};
/** Cho hai đoạn viền của `moc` khép ở góc cùng một lúc và khép dứt khoát: còn dưới một phần tư thì nối luôn, không để khấc lơ lửng ở góc. */
export const khep = (dur, p) => {
  const [a, b] = ["noi0", "noi1"].map((k) => doc("d", p[k].d, dur)), n = Math.round(dur / 16.5);
  const D = Array.from({ length: n + 1 }, (_, i) => { const t = (dur * i) / n, x = Math.max(a(t), b(t)); return [so(t), x < 0.25 ? 0 : so(x)]; }).filter((m, i, A) => !i || i === n || m[1] !== A[i - 1][1] || m[1] !== A[i + 1][1]);
  return Object.fromEntries(Object.entries(p).map(([k, v]) => [k, { ...v, d: D.map(([t, x]) => `${t}L ${x}`).join(", ") }]));
};
