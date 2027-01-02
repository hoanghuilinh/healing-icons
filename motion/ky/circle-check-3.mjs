import { spec, net, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Cành trúc: nhát dài của dấu tích uốn quanh khuỷu, gốc cong ít ngọn cong nhiều, chiều dài không đổi =====
const TICH = "M7.3333 12C8.484 13.156 9.3827 14.4907 10.1333 15.9493C11.876 12.628 14.0533 9.9947 16.6667 8.052";
const s2 = (n) => `${+n.toFixed(2)}`.replace(/^(-?)0\./, "$1."), noi = (...V) => V.map(s2).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
const P = [[10.1333, 15.9493], [11.876, 12.628], [14.0533, 9.9947], [16.6667, 8.052]], RAD = Math.PI / 180, N = 60;
const be = (u) => [0, 1].map((i) => (1 - u) ** 3 * P[0][i] + 3 * (1 - u) ** 2 * u * P[1][i] + 3 * (1 - u) * u * u * P[2][i] + u ** 3 * P[3][i]);
/** g: ngọn cành ngả thêm bao nhiêu độ (dương là rạp sang phải), k: khuỷu và nhát ngắn ngả theo. Trả điểm đầu ngọn và đường vẽ. */
export const canh = ([g, k]) => {
  const quay = ([x, y], a) => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [x * c - y * s, x * s + y * c]; }, Q = [P[0]], H = [];
  for (let i = 0; i < N; i++) { const a = be(i / N), b = be((i + 1) / N), v = quay([b[0] - a[0], b[1] - a[1]], g * ((i + 0.5) / N) ** 0.6); H.push(Math.atan2(v[1], v[0])); Q.push([Q[i][0] + v[0], Q[i][1] + v[1]]); }
  const huong = (i) => (i ? (i < N ? (H[i - 1] + H[i]) / 2 : H[N - 1]) : H[0]), M = 3, n = N / M; let d = "";
  for (let j = 0; j < M; j++) { const a = Q[j * n], b = Q[(j + 1) * n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 3, u = huong(j * n), w = huong((j + 1) * n); d += `${j ? " " : "C"}${noi(a[0] + l * Math.cos(u), a[1] + l * Math.sin(u), b[0] - l * Math.cos(w), b[1] - l * Math.sin(w), ...b)}`; }
  const o = P[0], t = ([x, y]) => { const [a, b] = quay([x - o[0], y - o[1]], k); return noi(o[0] + a, o[1] + b); };
  return { ngon: Q[N], d: `M${t([7.3333, 12])}C${t([8.484, 13.156])} ${t([9.3827, 14.4907])} ${noi(...o)}${d}` };
};
/** uon: độ ngả của ngọn, goc: nhát ngắn ngả quanh khuỷu; vong: như nhipVong ở circle-arrow-down.mjs; tich: cả dấu dời theo (tx, ty). Mốc theo số khung 60 Hz. */
export const bung = (dur, { uon, goc = "1L 0", vong, tich, cach = 0.5, sai = 0.35 }) => {
  const K = (o) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, typeof m === "string" && k !== "o" ? k60(m) : m])), U = doc("r", k60(uon), dur), G = doc("r", k60(goc), dur), T = tich && K(tich), [X, Y] = ["tx", "ty"].map((k) => (T?.[k] ? doc(k, T[k], dur) : () => 0));
  const Z = gomNac(dur, (t) => [U(t), G(t)], [0, 0], (p, q) => Math.max(Math.abs(p[0] - q[0]) * 0.11, Math.abs(p[1] - q[1]) * 0.08), "n", sai, 0.1), parts = Object.fromEntries(Object.entries(Z.parts).filter(([k]) => k !== "ny"));
  const { yen, ...W } = nhipVong(dur, { cach, ...K(vong), diem: [(t) => { const e = canh([U(t), G(t)]).ngon; return [e[0] + X(t), e[1] + Y(t)]; }] });
  // Nấc nghỉ cũng là một hình động, để lỗ khoét ở bản tô mở đúng lúc với đĩa.
  const bp = { ...W, yen, n: { ...Z.parts.ny, op: Z.parts.ny.op.replace(/^0L 1/, "0L 0, 1L 1").replace(/, [^,]*$/, (m) => `${m}, ${dur - 1.6}L 1, ${dur - 0.6}L 0`) }, ...parts }, them = T ? { tich: { o: "10.1333 15.9493", ...T } } : {};
  if (T) for (const k of ["n", ...Object.keys(parts)]) bp[k] = { ...bp[k], up: "tich" };
  const dong = (c) => net("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">") + `<path data-part="n" d="${TICH}" ${AN}/>` + Z.nac.map((v, i) => `<path data-part="n${i}" d="${canh(v).d}" ${AN}/>`).join("") + "</g>";
  return {
    nac: Z.nac, spec: spec(dur, { ...bp, ...them }, { tron: true }),
    ve: veVong({ net: TICH, dong, to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm5.2627 7.5213c-2.4787 1.8427-4.58 4.3867-6.244 7.5587-.172.3293-.5133.536-.8853.536-.3693.004-.7173-.2093-.8893-.5427-.7667-1.4893-1.624-2.7-2.62-3.7013-.3893-.3907-.388-1.0253.004-1.4147.3893-.3893 1.024-.3893 1.4147.004.764.768 1.4533 1.6373 2.084 2.6293 1.652-2.7267 3.6453-4.968 5.944-6.676.4427-.328 1.0693-.2373 1.3987.2067.3293.4427.2373 1.0693-.2067 1.3987Z" }),
  };
};
export default {
  y: "Cành trúc: nhát dài của dấu tích bị vít rạp xuống sát vách phải, vòng bị tì lồi về phía đó, buông tay thì cành búng thẳng dậy vung quá sang trái, rung một cái rồi đứng yên",
  ...bung(900, {
    uon: "15S 62, 20L 62, 27O -27, 36S 13, 45S -5, 53S 0", goc: "15S 8, 20L 8, 27O -10, 36S 4, 46S 0",
    tich: { tx: "15S -.9, 20L -.9, 22L -.9, 29O .4, 39S 0" },
    vong: { h: 0, dat: "9L 0, 16S .55, 20L .55, 28O -.8, 38S .2, 48S 0", doc: "9L 0, 16S .06, 20L .06, 28O -.04, 38S .015, 48S 0", ngang: "9L 0, 16S -.05, 20L -.05, 28O .03, 38S -.01, 48S 0" },
  }),
};
