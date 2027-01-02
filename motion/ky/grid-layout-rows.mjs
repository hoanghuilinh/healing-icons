import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { luoiO } from "./grid-empty-obj-bottom-left.mjs";
import { nenDuong, itDang } from "./grid-layout-9.mjs";
// Hai tấm kệ, mỗi tấm đóng hai đinh; chỉ đinh phải sút nên cả hai quay quanh đinh trái. Kệ dưới nghiêng liên tục (r), phần oằn vẽ sẵn theo nấc nên đầu kệ luôn đúng chỗ ở mọi tần số.
const [X0, Y0, X1, Y1] = [3.6667, 14.3333, 20.3333, 20.3333], W = X1 - X0, s = (n) => +n.toFixed(3);
/** Tấm ván oằn: u là độ võng ở giữa (dương là xuống), hai đầu ván đứng yên. R: góc bo của đường giữa nét (Fill Duo bo nhỏ hơn). */
export const vanOan = ([u], R = 2) => {
  const g = (x) => (4 * u * (x - X0) * (X1 - x)) / W / W, dg = (x) => (4 * u * (X0 + X1 - 2 * x)) / W / W, a = X0 + R, b = X1 - R, h = (b - a) / 3, q = 0.5523 * R, k = R - q;
  const ngang = (p, t, y) => `C${s(p + t * h)} ${s(y + g(p) + t * h * dg(p))} ${s(24 - p - t * h)} ${s(y + g(p) + t * h * dg(p))} ${s(24 - p)} ${s(y + g(p))}`;
  // Góc: từ cạnh bên (đứng) sang cạnh ngang (theo độ dốc của ván) và ngược lại.
  const vao = (x, p, y, d) => `C${s(x)} ${s(y + d * k)} ${s(p + (x - p) * (q / R))} ${s(y + g(p) + (x - p) * (q / R) * dg(p))} ${s(p)} ${s(y + g(p))}`;
  const ra = (x, p, y, d) => `C${s(p + (x - p) * (q / R))} ${s(y + g(p) + (x - p) * (q / R) * dg(p))} ${s(x)} ${s(y + d * k)} ${s(x)} ${s(y + d * R)}`;
  return nenDuong(`M${s(X0)} ${s(Y0 + R)}${vao(X0, a, Y0, 1)}${ngang(a, 1, Y0)}${ra(X1, b, Y0, 1)}L${s(X1)} ${s(Y1 - R)}${vao(X1, b, Y1, -1)}${ngang(b, -1, Y1)}${ra(X0, a, Y1, -1)}Z`);
};
/** tren, duoi: kênh của kệ trên, kệ dưới (r quanh đinh trái); oan: độ oằn kệ dưới. Mốc đếm bằng khung 60 Hz. */
export const keSut = (dur, { tren, duoi, oan, root }) => {
  const k = (o, b) => ({ o, ...Object.fromEntries(Object.entries(b).map(([n, m]) => [n, k60(m)])) });
  const tam = (bo) => luoiO(dur, { a: [X0, X0, X1, 9.6667] }, { a: { o: "5 6.6667", ...tren } }, { bo }), L = tam(2), nho = (v) => vanOan(v, 1.3333);
  const f = doc("tx", k60(oan), dur), P = dangNe(dur, "b", itDang(dur, (t) => [f(t)], 0.2, 0.09), [0.01], { up: "b", tranh: [k60(duoi.r)] });
  return {
    spec: spec(dur, { ...(root ? { root: k("12 12", root) } : {}), ...L.bp, b: k("5 17.3333", duoi), ...P.bp }, { tron: true }),
    ve: {
      outline: lopDang(P, vanOan, "net", 2) + L.net("a"), "outline-duo": mo(0.3, L.nen("a", 2), lopDang(P, vanOan, "mang", 2)) + lopDang(P, vanOan, "net") + L.net("a"),
      fill: lopDang(P, vanOan, "dac", 2) + L.dac("a"), "fill-duo": mo(0.4, lopDang(P, nho, "dac", 2)) + tam(1.3333).dac("a"),
    },
  };
};
export default {
  y: "Kệ sút đinh: đinh bên phải của kệ trên tuột, kệ xệ một nấc, khựng, rồi rơi chúi gõ lên đầu kệ dưới, kệ dưới oằn mình đỡ rồi bật lên hất kệ trên vểnh ngược, kệ trên sập về gài lại vào đinh",
  ...keSut(950, {
    tren: { r: "4S -1.5, 7F 3, 10L 3.4, 15F 8.8, 20O 12, 23L 12, 30S -6.5, 37F 1.4, 42O -.7, 49S 0" },
    duoi: { r: "15L 0, 20O 8.2, 23L 8.2, 28S -3, 34S 1.4, 40S -.5, 47S 0" }, oan: "15L 0, 20O -.8, 23L -.8, 27S 1.1, 32S -.7, 37S .4, 43S 0",
  }),
};
