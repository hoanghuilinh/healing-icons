import { net, mang, mo, khoet, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { netDen } from "./file.mjs";
import { nacHinh } from "./split-3.mjs";
// ===== Ống mềm có ba vạch trượt bên trong: mỗi đầu ống phình, thót riêng, chiều dài không đổi =====
//   napDay(DUR, { trai, phai }, [v0, v1, v2], { root, sai, yen }). trai, phai: bán kính đầu ống thêm bao nhiêu; v0..v2: kênh từng vạch từ trái sang. Mốc đếm bằng khung 60 Hz.
const so = (n) => +n.toFixed(2);
/** e: 0 là đường giữa nét, 1 là mép ngoài. */
const ong = ([t, p], e = 0) => {
  const a = so(4.3333 + t + e), b = so(4.3333 + p + e), x = so(1 - e + a), y = so(23 + e - b), m = so((x + y) / 2);
  return `M${x} ${so(12 - a)}C${m} ${so(12 - a)} ${m} ${so(12 - b)} ${y} ${so(12 - b)}A${b} ${b} 0 0 1 ${y} ${so(12 + b)}C${m} ${so(12 + b)} ${m} ${so(12 + a)} ${x} ${so(12 + a)}A${a} ${a} 0 0 1 ${x} ${so(12 - a)}Z`;
};
const V = "M18.6667 7.6667H5.3333C2.9401 7.6667 1 9.6068 1 12 1 14.3932 2.9401 16.3333 5.3333 16.3333H18.6667C21.0599 16.3333 23 14.3932 23 12 23 9.6068 21.0599 7.6667 18.6667 7.6667Z", F = "M18.6667 6.6667H5.3333C2.392 6.6667 0 9.0587 0 12 0 14.9413 2.392 17.3333 5.3333 17.3333H18.6667C21.608 17.3333 24 14.9413 24 12 24 9.0587 21.608 6.6667 18.6667 6.6667Z";
const lop = (m, goc, nac, c, e) => `${m("ny", goc, c)}${m("x", "", c).replace(/^<path /, '<g data-lop="" ').replace(/ ?data-part="x"/, "").replace(/ d="".*$/, ">")}${nac.map((v, i) => `<path data-part="n${i}" d="${ong(v, e)}" ${AN}/>`).join("")}</g>`;
const vach = (f, X, h) => X.map((x, i) => f("v" + i, `M${x} ${12 - h}V${12 + h}`)).join("");
export const napDay = (dur, dau, v, { root, sai = 0.25, yen = 0.09 } = {}) => {
  const k = (m) => Object.fromEntries(Object.entries(m).map(([n, s]) => [n, n === "o" ? s : k60(s)]));
  const B = nacHinh(dur, ["trai", "phai"], dau, (d) => [[d[0], 0], [d[1], 0]], { root: root && k(root), them: Object.fromEntries(v.map((m, i) => ["v" + i, k({ o: "12 12", ...m })])), sai, yen });
  const O = [5, 8.3333, 11.6667], T = [5, 9, 13], h = 1.6667;
  return { spec: B.spec, ve: {
    outline: lop(net, V, B.nac, 1) + vach((n, d) => net(n, d, 2), O, 1), "outline-duo": mo(0.3, lop(mang, V, B.nac, 2)) + lop(net, V, B.nac, 1) + vach((n, d) => net(n, d), O, 1),
    fill: khoet(vach((n, d) => netDen(n, d), T, h), lop(mang, F, B.nac, 1, 1)), "fill-duo": mo(0.4, lop(mang, F, B.nac, 2, 1)) + vach((n, d) => net(n, d), T, h),
  } };
};
const CAO = (a, b) => `${a}L 1, ${a + 4}O 1.35, ${b}L 1.35, ${b + 7}S 1`;
export default {
  y: "Nạp đầy: ba vạch nhích dồn về đầu trái lấy đà, rồi lần lượt phóng hết ống sang phải, vạch nào tới nơi thì đầu phải của ống phình thêm một nấc, căng hết cỡ thì ống bóp lại đẩy từng vạch dội về chỗ cũ",
  ...napDay(1000, { trai: "6S .5, 9L .5, 15S .1, 22S .5, 29L .5, 37S .8, 46S -.15, 54S 0", phai: "6S -.5, 13L -.5, 16O .9, 18S .8, 20O 1.3, 22S 1.2, 24O 1.7, 29L 1.7, 40S -.5, 47S .2, 54S 0" }, [
    { tx: "6S -.5, 11L -.5, 22F 8.3, 28L 8.3, 37S -.4, 46S .15, 53S 0", sy: CAO(21, 28) },
    { tx: "6S -.82, 9L -.82, 18.5F 8, 30L 8, 40S -.3, 48S .1, 54S 0", sy: CAO(17.5, 30) },
    { tx: "6S -1.14, 7L -1.14, 15F 7.7, 32L 7.7, 43S -.2, 51S 0", sy: CAO(14, 32) },
  ]),
};
