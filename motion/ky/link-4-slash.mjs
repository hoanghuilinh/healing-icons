import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { VACH, chemXich, an, chia } from "./link-2-slash.mjs";
import { khung, tai } from "./file.mjs";
// Một mắt xích dựng đứng: vạch chém đôi thì hai nửa bung trượt ngang ra hai phía như vòng thép đang căng bị đứt. Hai nửa đối xứng qua tâm 9 9.
const DUR = 860, V = chemXich(DUR, 0.815, 250, 370);
const TREN = "M12.7433 5.2577C12.6184 3.2996 10.9907 1.75 9.00098 1.75C6.92988 1.75 5.25098 3.4289 5.25098 5.5V7.25", TREN2 = "V12.5";
const DUOI = "M5.25867 12.7423C5.38357 14.7005 7.01128 16.25 9.00098 16.25C11.0721 16.25 12.751 14.5711 12.751 12.5V10.75", DUOI2 = "V5.2577";
// Nền là hai nửa giáp nhau ngay dưới vạch, gối lên nhau một chút để lúc liền không hở sọc.
const NENT = "M9 1.75C6.93 1.75 5.251 3.4289 5.251 5.5L5.2585 13.8L12.75 6.3085V5.5C12.6184 3.2996 10.9907 1.75 9 1.75Z", NEND = "M5.25873 12.7423C5.38363 14.7005 7.01134 16.25 9.00104 16.25C11.0721 16.25 12.751 14.5711 12.751 12.5V4.2L5.2587 11.6915Z";
const C = V.xuong(9) + 6, vong = (c) => net("yent", TREN, c) + net("nett", chia(TREN + TREN2), c, AN) + net("yend", DUOI, c) + net("netd", chia(DUOI + DUOI2), c, AN);
// Lúc lấy đà hai nửa còn là một mắt xích nên cùng nghiêng quanh tâm; đứt rồi mỗi nửa mới trượt đi một phía.
const nua = (k, tre) => { const t = C + tre, x = (v) => (k * v).toFixed(3), giu = (a, b, c, d) => `${t}L ${a}, ${t + 130}O ${b}, ${t + 155}L ${b}, ${665 + tre}G ${c}, ${795 + tre}G ${d}`; return {
  o: "9 9", r: `40G 0, 190G -5, ${giu(-5, 5, -1.5, 0)}`, tx: giu(0, x(3.2), x(-0.25), 0), ty: giu(0, x(0.75), 0, 0) }; };
const t = nua(-1, 0), d = nua(1, 12);
// Mép nền luôn song song với vạch khi nửa vòng còn gần vạch; đã rời hẳn mới khép lại ngang hai đầu nét, và mở ra song song trước khi về.
const vat = (up, o, p, tre) => {
  const R = track("r", p.r, DUR), W = track("d", `${C + tre + 20}L 0, ${C + tre + 88}G 1, ${514 - tre}L 1, ${570 - tre / 2}S 0`, DUR);
  return khung(DUR, o, up, (t) => { const r = tai(R, t), w = tai(W, t); return { r: (t > 500 ? -r : -Math.max(0, r)) * (1 - w) + 34 * w }; });
};
// Hai chân mọc ra cho vòng khép kín; vạch đã chém xong mới thu lại, cùng nhịp với mép nền nên góc nền không lòi khỏi đầu nét.
const chan = (x, a, tre, moc = 85) => `0L ${a}, ${V.len(x)}L ${a}, ${V.len(x) + moc}O 0, ${C + tre + 16}L 0, ${C + tre + 90}G ${a}`;
export default {
  y: "Vạch rút về góc cho mắt xích khép kín và siết lại, rồi chém đôi, hai nửa bung trượt ra hai bên như vòng thép căng bị đứt, rồi co về đứng yên",
  spec: spec(DUR, {
    vach: V.vach, t, d, yent: { ...t, op: V.op.yen }, yend: { ...d, op: V.op.yen },
    vatt: vat("t", "12.95 6.3", t, 0), vatd: vat("d", "5.05 11.7", d, 12),
    nett: { ...V.noi(t.o, "t", an(TREN, TREN2), 5.6), d: chan(5.6, an(TREN, TREN2), 0) }, netd: { ...V.noi(d.o, "d", an(DUOI, DUOI2), 12.9), d: chan(12.9, an(DUOI, DUOI2), 2, 75) },
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(den("vatt", "M12.95 6.3L-4.05 23.3H30V6.3z"), mang("t", NENT, 2)), khoet(den("vatd", "M5.05 11.7L22.05 -5.3H-12V11.7z"), mang("d", NEND, 2), "d")) + vong(1) + net("vach", VACH),
    fill: vong(1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, vong(2)) + net("vach", VACH),
  },
};
