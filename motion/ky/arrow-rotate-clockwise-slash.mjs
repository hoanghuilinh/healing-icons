import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
// Vòng chui qua dưới vạch: khe hở quanh vạch luôn nằm yên một chỗ, còn vòng quay thì chạy qua khe. Vì vậy mỗi đoạn cung tự dài ngắn đúng theo góc quay.
// u: số độ tính từ mũi tên ngược về đuôi. p: số độ vòng đã chạy tới (âm là lùi). h: 1 xuôi, -1 ngược kim đồng hồ.
const xy = (g) => [12 + 9.6667 * Math.cos((g * Math.PI) / 180), 12 + 9.6667 * Math.sin((g * Math.PI) / 180)].map((v) => +v.toFixed(3)).join(" ");
/** Cung từ u1 tới u2 của mũi tên có mũi ở góc mui. */
export const cung = (mui, h, u1, u2) => `M${xy(mui - h * u1)}A9.6667 9.6667 0 ${Math.abs(u2 - u1) > 180 ? 1 : 0} ${(u2 - u1) * h > 0 ? 0 : 1} ${xy(mui - h * u2)}`;
/** Track viết theo góc p: đổi từng giá trị bằng f, giữ mốc và đường cong. */
export const theo = (moc, f) => moc.map(([t, p]) => `${t} ${+f(p).toFixed(4)}`).join(", ");
/** Phần d của một cung dài l độ khi chỉ còn thấy v độ đầu. */
export const con = (v, l) => 1 - v / l;
export const VACH = "M21.3333 2.6667L2.6667 21.3333";
// Khe hở ở nền: dải rộng 2,25 nằm một bên vạch, dài ngắn cùng vạch.
export const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" d="M22.394 3.7273L3.7273 22.394"/>';
/** Vạch rút lên khoảng 0,4 rồi chém xuống lúc t, quá đà dọc theo chính nó một chút. */
export const chem = (t) => ({ o: "12 12", d: `160G .4, ${t - 100}L .4, ${t}F 0`, tx: `160G .5333, ${t - 100}L .5333, ${t}F -.4, ${t + 50}O -.8, ${t + 255}G 0`, ty: `160G -.5333, ${t - 100}L -.5333, ${t}F .4, ${t + 50}O .8, ${t + 255}G 0` });
export const CO = "130O .95, 375L .95, 540G 1";
// Nền thu vào trong mép cung lúc chạy, để chỗ cung chưa tới không lòi mép xám.
export const NHO = "130O .885, 375L .885, 560G 1";
const TREN = "M18.836 5.1653A9.6667 9.6667 0 0 0 5.1653 18.836", DUOI = "M15.6667 20.9467a9.6667 9.6667 0 0 0 5.3867-12.3427", DAU = "M16.2093 17.024L15.6667 20.9493L19.5933 21.4933";
const TRENT = "M5.164 19.836a1 1 0 0 1-.7067-.2933A10.6 10.6 0 0 1 1.3333 12c0-5.88 4.7853-10.6667 10.6667-10.6667 2.8493 0 5.528 1.1093 7.5427 3.124a1 1 0 1 1-1.4133 1.4133A8.6133 8.6133 0 0 0 12 3.3333 8.68 8.68 0 0 0 3.3333 12c0 2.3147.9013 4.492 2.5373 6.128a1 1 0 0 1-.7067 1.7067Z",
  DUOIT = "m19.7307 20.5027-1.1027-.152A10.6267 10.6267 0 0 0 22.6667 12c0-1.288-.2293-2.548-.6787-3.7467a.9987.9987 0 1 0-1.872.7013A8.6667 8.6667 0 0 1 20.6667 12a8.6133 8.6133 0 0 1-3.7347 7.1027l.2693-1.9413a1 1 0 0 0-.8547-1.128 1.0093 1.0093 0 0 0-1.128.8533l-.5427 3.9253a1 1 0 0 0 .8533 1.1267l3.928.5453q.0693.0093.1373.0093a1 1 0 0 0 .136-1.9907";
const MUI = 67.7, U = (a, b) => cung(MUI, 1, a, b);
const vong = (c, nghi = net("yen", TREN, c) + net("yen", DUOI, c) + net("yen", DAU, c)) => nghi + net("dau", U(0, 140), c, AN) + net("giua", U(200, 60), c, AN) + net("duoi", U(200, 335), c, AN) + canh(DAU, c);
const to = (c) => mang("yen", TRENT, c) + mang("yen", DUOIT, c);
const o = "12 12", P = [["115G", -13], ["365F", 42], ["540O", -4], ["710G", 0]], r = theo(P, (p) => p), s = CO, op = doi(715);
export default {
  y: "Mũi tên vòng lùi lấy đà, đuôi mọc ra cho vòng gần liền, vừa chạy tới thì vạch chéo chém xuống chặn ngay trước mũi, vòng khựng lại, giật ngược rồi về chỗ",
  spec: spec(820, {
    yen: { o, r, s, op: op.yen }, canh: { o, r, s, op: op.dong, d: "130O .24, 375L .24, 520O 0" }, nen: { o, s: NHO },
    dau: { o, r, s, op: op.dong, d: `0L ${con(88.3, 140).toFixed(4)}, ` + theo(P, (p) => con(88.3 + p, 140)) },
    giua: { o, r, s, op: op.dong, d: `0L ${con(87.3, 140).toFixed(4)}, ` + theo(P, (p) => con(87.3 - p, 140)) },
    // Đuôi mọc thêm khi vạch rút lên; lúc bật ngược thì rút đúng bằng góc quay nên đầu đuôi luôn nằm dưới vạch, không lòi góc nền.
    duoi: { o, r, s, op: op.dong, d: `0L ${con(92.7, 135).toFixed(4)}, ` + theo([["65G", -8], ["165O", 30], ["265L", 30], ["365F", 42], ["540O", -4], ["710G", 0]], (e) => con(92.7 + e, 135)) },
    vach: chem(365),
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE, mang("nen", DIA, 2, 'opacity=".3"')) + vong(1) + net("vach", VACH),
    fill: vong(1, to(1)) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, vong(2, to(2))) + net("vach", VACH),
  },
};
