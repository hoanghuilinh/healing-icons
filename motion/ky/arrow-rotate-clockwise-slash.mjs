import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
// Vòng chui qua dưới vạch: khe hở quanh vạch luôn nằm yên một chỗ, còn vòng quay thì chạy qua khe. Vì vậy mỗi đoạn cung tự dài ngắn đúng theo góc quay.
// u: số độ tính từ mũi tên ngược về đuôi. p: số độ vòng đã chạy tới (âm là lùi). h: 1 xuôi, -1 ngược kim đồng hồ.
const xy = (g) => [9 + 7.25 * Math.cos((g * Math.PI) / 180), 9 + 7.25 * Math.sin((g * Math.PI) / 180)].map((v) => +v.toFixed(3)).join(" ");
/** Cung từ u1 tới u2 của mũi tên có mũi ở góc mui. */
export const cung = (mui, h, u1, u2) => `M${xy(mui - h * u1)}A7.25 7.25 0 ${Math.abs(u2 - u1) > 180 ? 1 : 0} ${(u2 - u1) * h > 0 ? 0 : 1} ${xy(mui - h * u2)}`;
/** Track viết theo góc p: đổi từng giá trị bằng f, giữ mốc và đường cong. */
export const theo = (moc, f) => moc.map(([t, p]) => `${t} ${+f(p).toFixed(4)}`).join(", ");
/** Phần d của một cung dài l độ khi chỉ còn thấy v độ đầu. */
export const con = (v, l) => 1 - v / l;
export const VACH = "M16 2L2 16";
// Khe hở ở nền: dải rộng 2,25 nằm một bên vạch, dài ngắn cùng vạch.
export const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" stroke-linecap="round" d="M16.7955 2.7955L2.7955 16.7955"/>';
/** Vạch rút lên khoảng 0,4 rồi chém xuống lúc t, quá đà dọc theo chính nó một chút. */
export const chem = (t) => ({ o: "9 9", d: `160G .4, ${t - 100}L .4, ${t}F 0`, tx: `160G .4, ${t - 100}L .4, ${t}F -.3, ${t + 50}O -.6, ${t + 255}G 0`, ty: `160G -.4, ${t - 100}L -.4, ${t}F .3, ${t + 50}O .6, ${t + 255}G 0` });
export const CO = "130O .95, 375L .95, 540G 1";
// Nền thu vào trong mép cung lúc chạy, để chỗ cung chưa tới không lòi mép xám.
export const NHO = "130O .885, 375L .885, 560G 1";
const TREN = "M14.127 3.874A7.25 7.25 0 0 0 3.874 14.127", DUOI = "M11.75 15.71a7.25 7.25 0 0 0 4.04-9.257", DAU = "M12.157 12.768L11.75 15.712L14.695 16.12";
const TRENT = "M3.873 14.877a.75.75 0 0 1-.53-.22A7.95 7.95 0 0 1 1 9c0-4.41 3.589-8 8-8 2.137 0 4.146.832 5.657 2.343a.75.75 0 1 1-1.06 1.06A6.46 6.46 0 0 0 9 2.5 6.51 6.51 0 0 0 2.5 9c0 1.736.676 3.369 1.903 4.596a.75.75 0 0 1-.53 1.28Z",
  DUOIT = "m14.798 15.377-.827-.114A7.97 7.97 0 0 0 17 9c0-.966-.172-1.911-.509-2.81a.749.749 0 1 0-1.404.526A6.5 6.5 0 0 1 15.5 9a6.46 6.46 0 0 1-2.801 5.327l.202-1.456a.75.75 0 0 0-.641-.846.757.757 0 0 0-.846.64l-.407 2.944a.75.75 0 0 0 .64.845l2.946.409q.052.007.103.007a.75.75 0 0 0 .102-1.493";
const MUI = 67.7, U = (a, b) => cung(MUI, 1, a, b);
const vong = (c, nghi = net("yen", TREN, c) + net("yen", DUOI, c) + net("yen", DAU, c)) => nghi + net("dau", U(0, 140), c, AN) + net("giua", U(200, 60), c, AN) + net("duoi", U(200, 335), c, AN) + canh(DAU, c);
const to = (c) => mang("yen", TRENT, c) + mang("yen", DUOIT, c);
const o = "9 9", P = [["115G", -13], ["365F", 42], ["540O", -4], ["710G", 0]], r = theo(P, (p) => p), s = CO, op = doi(715);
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
