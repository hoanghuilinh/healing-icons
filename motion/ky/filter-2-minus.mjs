import { spec } from "./_dung.mjs";
import { khungKhop, nghi, vePheu, dauTru, doc } from "./filter-minus.mjs";
const GOC = {
  vien: "M10.5 16.25H7.5V9L3.106 5.3C2.88 5.11 2.75 4.83 2.75 4.535V2.75H15.25V4.535C15.25 4.83 15.12 5.11 14.894 5.3L10.5 9V10.3457",
  nen: "M15.25 4.53516C15.25 4.8301 15.1195 5.10984 14.8936 5.2998L10.5 9V11.0859C9.62657 11.3951 9 12.2707 9 13.25C9 14.2292 9.62673 15.2035 10.5 15.5128V16.25H7.5V9L3.10645 5.2998C2.88049 5.10984 2.75005 4.8301 2.75 4.53516V2.75H15.25V4.53516Z",
  khoi: "M9 13.275C9 12.12 9.878 11.177 11 11.051V9.568L15.377 5.873C15.773 5.54 16 5.052 16 4.534V2.749C16 2.335 15.664 1.999 15.25 1.999H2.75C2.336 1.999 2 2.335 2 2.749V4.534C2 5.052 2.227 5.539 2.622 5.872L7 9.567V16.249C7 16.663 7.336 16.999 7.75 16.999H10.25C10.664 16.999 11 16.663 11 16.249V15.5C9.878 15.374 9 14.43 9 13.275Z",
  khoiD: "M2.75 1.99999L15.25 1.99899C15.664 1.99899 16 2.33499 16 2.74899V4.53399C16 5.05199 15.773 5.53999 15.377 5.87299L11 9.56799V11.0137C9.87501 11.1381 9 12.0919 9 13.25C9 14.4081 9.87501 15.3619 11 15.4863V16.25C11 16.664 10.664 17 10.25 17H7.75C7.336 17 7 16.664 7 16.25V9.56799L2.622 5.87299C2.227 5.53999 2 5.05299 2 4.53499V2.74999C2 2.33599 2.336 1.99999 2.75 1.99999Z",
};
// Vành đứng A-V, vai cong V-W, thành dốc W-B, vòi B-C; bên phải là ảnh gương, trừ thành vòi phải đứt chỗ dấu (S).
const hinh = (b, c, to) => {
  const T = { A: [2.75, 2.75], V: [2.75, 4.535], W: [3.106, 5.3], B: b, C: c }, e = to ? 0.45 : 0, k = { ...T, ...Object.fromEntries(Object.entries(T).map(([n, [x, y]]) => [n + "p", [18 - x, y]])), S: [18 - b[0], 10.3457], G: [9, 2.75] };
  return {
    khop: k, canh: [["Ap", "A"], ["A", "V"], ["Ap", "Vp"], ["W", "B"], ["Wp", "Bp"], ["B", "C"], ["C", "Cp"], ["Bp", to ? "Cp" : "S"]],
    cung: [["V", "M2.75 4.535C2.75 4.83 2.88 5.11 3.106 5.3", ["W", "B"]], ["Vp", "M15.25 4.535C15.25 4.83 15.12 5.11 14.894 5.3", ["Wp", "Bp"]]],
    // Hai nửa miệng gắn vào thành của mình và điểm giữa vành (G), chồng nhau ở giữa; miếng vòi thò lên trong lòng miệng. Bản tô: mép lấn e ra dưới nét để không hở sọc.
    ruot: [[["A", "G", "B"], `M${2.75 - e} ${2.75 - e}H11V${b[1]}H${b[0] - e}L${3.106 - e} ${5.3 + e / 4}L${2.75 - e} 4.535Z`], [["Ap", "G", "Bp"], `M${15.25 + e} ${2.75 - e}H7V${b[1]}H${18 - b[0] + e}L${14.894 + e} ${5.3 + e / 4}L${15.25 + e} 4.535Z`], [["B", "C", "Cp"], `M${b[0] - e} ${b[1] - 1.6}H${18 - b[0] + e}V${c[1] + e}H${c[0] - e}Z`]],
  };
};
/** Phễu filter-2-*: mieng nở vành ra mỗi bên (âm là chụm), ha hạ vành, vai hạ cổ phễu, co đẩy cổ và voi đẩy đáy vòi sang trái, bung nở cổ và đáy vòi ra mỗi bên. dau: { ve(màu), ho }. */
export const pheu2 = (dur, { mieng = "0L 0", ha = "0L 0", vai = "0L 0", co = "0L 0", voi = "0L 0" }, dau) => {
  const [M, H, U, B, V] = [mieng, ha, vai, co, voi].map((s) => doc(s, dur));
  const dat = (n, [x, y], t) => {
    const d = n.endsWith("p") ? 1 : -1, k = n[0];
    if ("AVW".includes(k)) return [x + d * M(t) - B(t) * 0.35, y + H(t)];
    if (k === "G") return [x - B(t) * 0.35, y + H(t)];
    if (k === "C") return [x - V(t), y];
    return [x - B(t), y + U(t)];
  };
  const n = khungKhop(dur, "n", hinh([7.5, 9], [7.5, 16.25], false), dat), f = khungKhop(dur, "f", hinh([7.75, 9.216], [7.75, 16.25], true), dat);
  return { bp: { nghi: nghi(dur), ...n.bp, ...f.bp }, ve: vePheu(GOC, n, f, dau.hoLuon ?? dau.ho, dau.ve) };
};

const DUR = 860;
const tru = dauTru(DUR, 13.25, [[0, "L", 11.25, 16.25], [170, "O", 13.35, 14.65], [215, "L", 13.35, 14.65], [335, "F", 10.7, 16.9], [430, "O", 9.8, 17.05], [470, "L", 9.8, 17.05], [630, "G", 11.5, 16.1], [765, "G", 11.25, 16.25]]);
const than = pheu2(DUR, {
  voi: "325L 0, 440O .85, 475L .85, 640G -.12, 790G 0", co: "335L 0, 455O .5, 480L .5, 645G -.08, 790G 0",
  mieng: "350L 0, 480O -1.35, 505L -1.35, 660G .2, 800G 0", ha: "350L 0, 480O -.35, 505L -.35, 660G .1, 800G 0", vai: "350L 0, 480O .3, 505L .3, 660G 0",
}, tru);
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài phóng vào chỗ hở của vòi phễu, vòi bị đẩy lùi, miệng phễu chụm hẹp lại rồi nới về cỡ cũ",
  spec: spec(DUR, { ...than.bp, ...tru.bp }, { tron: true }),
  ve: than.ve,
};
