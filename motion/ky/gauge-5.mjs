import { spec, net, mang, mo } from "./_dung.mjs";
import { tatDan } from "./gauge-2.mjs";
const CUNG = "M5 3C13.836 3 21 10.164 21 19", TREN = "M5 3V6", DUOI = "M21 19H18", VACH = "M16.3119 7.688 13.8225 10.1773", KIM = "M6.276 17.724 11 13";
const TRUC = "M5.3333 20.3333C6.2533 20.3333 7 19.5867 7 18.6667 7 17.7467 6.2533 17 5.3333 17 4.4133 17 3.6667 17.7467 3.6667 18.6667 3.6667 19.5867 4.4133 20.3333 5.3333 20.3333Z";
const vanh = (c) => net("cung", CUNG, c) + net("tren", TREN, c) + net("duoi", DUOI, c) + net("vach", VACH, c), kim = (c) => mang("cung", TRUC, c) + net("cung", TRUC, c) + net("kim", KIM, c);
const CUNGT = "M17.0407 7.0131C17.0317 7.0033 17.0289 6.9907 17.0195 6.9812 17.0101 6.9717 16.9973 6.9692 16.9877 6.96 13.9116 3.8972 9.6735 2 5 2 4.4479 2 4 2.4479 4 3C4 3.5521 4.4479 4 5 4L6 4.0332C9.3843 4.2572 12.4584 5.6168 14.8635 7.7229L16.2776 9.1369C18.3839 11.5416 19.7435 14.6157 19.9675 17.9999L20 19C20 19.5521 20.4479 19.9999 21 19.9999C21.5521 19.9999 22 19.552 22 18.9999 22 14.3267 20.1032 10.0892 17.0407 7.0131Z";
/** cung: vành, trục, nền; tren, duoi: hai đầu cung; vach: viên đá; kim: cần bắn. Mọi phần đi theo cung. */
export const veBan = { outline: vanh(1) + kim(2), "outline-duo": mang("cung", "M5 19V3C13.836 3 21 10.164 21 19H5Z", 2, 'opacity=".3"') + vanh(1) + kim(1), fill: mang("cung", CUNGT) + net("tren", TREN) + net("duoi", DUOI) + net("vach", VACH) + kim(2), "fill-duo": mo(0.4, vanh(2)) + kim(1) };
export const mayBan = (dur, { cung, kim, vach, rung, r: goc = 1 }) => spec(dur, {
  cung, kim: { o: "5.3333 18.6667", up: "cung", r: kim }, vach: { o: "15.0672 8.9327", up: "cung", ...vach },
  tren: { o: "5 3", up: "cung", r: tatDan(rung, 20 * goc, 50, 5, 0.7) }, duoi: { o: "21 19", up: "cung", r: tatDan(rung, -20 * goc, 50, 5, 0.7) },
});
export default {
  y: "Máy bắn đá: kim bị kéo hai nấc xuống nằm gần ngang, gồng một nhịp rồi quất ngược lên, qua giữa thì vạch bị bắn thọc ra ngoài vành, kim dội lại ở đầu trên, hai đầu cung rung bần bật, vạch bị kéo tụt về",
  spec: mayBan(950, {
    cung: { o: "5 21", r: "133.333S 1, 266.667S 2, 350L 2, 400O -4, 516.667S 1.5, 650S 0" },
    kim: "83.333S 17, 133.333L 17, 216.667O 37, 266.667L 38, 383.333S -41, 483.333O -22, 583.333S -34, 783.333G 5, 900S 0",
    vach: { tx: "341.667L 0, 433.333O 2.5, 533.333L 2.6, 700F -.7, 816.667S 0", ty: "341.667L 0, 433.333O -2.5, 533.333L -2.6, 700F .7, 816.667S 0" },
    rung: 383.333,
  }),
  ve: veBan,
};
