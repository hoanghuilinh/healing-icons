import { net, mang, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { nacHinh, viet } from "./split-3.mjs";
import { netNac } from "./redo-2.mjs";
// ===== Mí vòm một nét, hai khoé và đỉnh dời riêng; con ngươi chạy liên tục dưới vòm =====
//   liec(DUR, mí, mat, { root, sai, yen }). mí: { ax, ay: đỉnh vòm dời; lx, ly: khoé trái; rx, ry: khoé phải } (lúc nghỉ đều 0); mat: kênh con ngươi. Mốc đếm bằng khung 60 Hz.
const TEN = ["ax", "ay", "lx", "ly", "rx", "ry"];
const vom = ([ax, ay, lx, ly, rx, ry]) => {
  const L = [2.3333 + lx, 12 + ly], D = [12 + ax, 4.6667 + ay], R = [21.6667 + rx, 12 + ry], k = 0.75572;
  return viet([["M", L], ["C", L, [D[0] - (D[0] - L[0]) * k, D[1]], D], ["C", [D[0] + (R[0] - D[0]) * k, D[1]], R, R]]);
};
const TRON = "M12 15.6667C14.0251 15.6667 15.6667 14.0251 15.6667 12 15.6667 9.975 14.0251 8.3333 12 8.3333 9.975 8.3333 8.3333 9.975 8.3333 12 8.3333 14.0251 9.975 15.6667 12 15.6667Z", TRONF = "M12 16.6667C14.5773 16.6667 16.6667 14.5773 16.6667 12 16.6667 9.4227 14.5773 7.3333 12 7.3333 9.4227 7.3333 7.3333 9.4227 7.3333 12 7.3333 14.5773 9.4227 16.6667 12 16.6667Z";
const MI = "M2.3333 12S4.6947 4.6667 12 4.6667s9.6667 7.3333 9.6667 7.3333", MIF = "M2.3333 13c-.1013 0-.204-.016-.3067-.048-.5253-.1693-.8147-.732-.6453-1.2587.0267-.08 2.676-8.0267 10.6187-8.0267s10.5933 7.9493 10.62 8.0293c.1667.5253-.1227 1.0853-.648 1.2547-.5267.1707-1.0867-.1213-1.2573-.6453-.0867-.2707-2.2213-6.6387-8.7147-6.6387S3.3067 12.24 3.2853 12.3067c-.1373.424-.5293.6933-.952.6933Z";
export const liec = (dur, mi, mat, { root, sai = 0.3, yen = 0.1 } = {}) => {
  const k = (m) => Object.fromEntries(Object.entries(m).map(([n, s]) => [n, n === "o" ? s : k60(s)]));
  const B = nacHinh(dur, TEN, mi, (v) => [[v[0], v[1]], [v[2], v[3]], [v[4], v[5]]], { root: root && k(root), them: { mat: k({ o: "12 12", ...mat }) }, sai, yen });
  const dong = (c) => netNac(B.nac.map((_, i) => i), "n", (i) => vom(B.nac[i]), c);
  return { spec: B.spec, ve: {
    outline: net("mat", TRON, 2) + net("ny", MI) + dong(1), "outline-duo": mang("mat", TRON, 2, 'opacity=".3"') + net("mat", TRON) + net("ny", MI) + dong(1),
    fill: mang("mat", TRONF, 2) + mang("ny", MIF) + dong(1), "fill-duo": mo(0.4, mang("ny", MIF, 2), dong(2)) + mang("mat", TRONF),
  } };
};
export default {
  y: "Liếc trộm: con ngươi lăn sát về bên trái, mí nhướn cao ở phía đó, rồi lăn men theo vòm sang hẳn bên phải, chỗ nhướn của mí chạy theo con ngươi, nhìn một nhịp rồi về giữa",
  ...liec(950, {
    ax: "11S -3.4, 15L -3.4, 28S 3.5, 34L 3.5, 45S -.3, 53S 0", ay: "11S -1.5, 15L -1.5, 21S -2.2, 28S -1.5, 34L -1.5, 45S .2, 53S 0",
    lx: "11S -.9, 15L -.9, 28S .7, 34L .7, 45S 0", ly: "11S -1, 15L -1, 28S .5, 34L .5, 45S 0", rx: "11S -.7, 15L -.7, 28S .9, 34L .9, 45S 0", ry: "11S .5, 15L .5, 28S -1, 34L -1, 45S 0",
  }, { tx: "11S -4, 15L -4, 28S 4.1, 34L 4.1, 45S -.3, 53S 0", ty: "11S 1, 15L 1, 21.5S -1.3, 28S 1, 34L 1, 45S -.2, 53S 0" }),
};
