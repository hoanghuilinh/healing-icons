import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { VACH, chemXich, an, chia } from "./link-2-slash.mjs";
import { khung, tai } from "./file.mjs";
// Một mắt xích dựng đứng: vạch chém đôi thì hai nửa bung trượt ngang ra hai phía như vòng thép đang căng bị đứt. Hai nửa đối xứng qua tâm 9 9.
const DUR = 860, V = chemXich(DUR, 0.815, 250, 370);
const TREN = "M16.9911 7.0103C16.8245 4.3995 14.6543 2.3333 12.0013 2.3333C9.2398 2.3333 7.0013 4.5719 7.0013 7.3333V9.6667", TREN2 = "V16.6667";
const DUOI = "M7.0116 16.9897C7.1781 19.6007 9.3484 21.6667 12.0013 21.6667C14.7628 21.6667 17.0013 19.4281 17.0013 16.6667V14.3333", DUOI2 = "V7.0103";
// Nền là hai nửa giáp nhau ngay dưới vạch, gối lên nhau một chút để lúc liền không hở sọc.
const NENT = "M12 2.3333C9.24 2.3333 7.0013 4.5719 7.0013 7.3333L7.0113 18.4L17 8.4113V7.3333C16.8245 4.3995 14.6543 2.3333 12 2.3333Z", NEND = "M7.0116 16.9897C7.1782 19.6007 9.3485 21.6667 12.0014 21.6667C14.7628 21.6667 17.0013 19.4281 17.0013 16.6667V5.6L7.0116 15.5887Z";
const C = V.xuong(9) + 6, vong = (c) => net("yent", TREN, c) + net("nett", chia(TREN + TREN2), c, AN) + net("yend", DUOI, c) + net("netd", chia(DUOI + DUOI2), c, AN);
// Lúc lấy đà hai nửa còn là một mắt xích nên cùng nghiêng quanh tâm; đứt rồi mỗi nửa mới trượt đi một phía.
const nua = (k, tre) => { const t = C + tre, x = (v) => (k * v).toFixed(3), giu = (a, b, c, d) => `${t}L ${a}, ${t + 130}O ${b}, ${t + 155}L ${b}, ${665 + tre}G ${c}, ${795 + tre}G ${d}`; return {
  o: "12 12", r: `40G 0, 190G -5, ${giu(-5, 5, -1.5, 0)}`, tx: giu(0, x(4.2667), x(-0.3333), 0), ty: giu(0, x(1), 0, 0) }; };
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
    vatt: vat("t", "17.2667 8.4", t, 0), vatd: vat("d", "6.7333 15.6", d, 12),
    nett: { ...V.noi(t.o, "t", an(TREN, TREN2), 5.6), d: chan(5.6, an(TREN, TREN2), 0) }, netd: { ...V.noi(d.o, "d", an(DUOI, DUOI2), 12.9), d: chan(12.9, an(DUOI, DUOI2), 2, 75) },
  }, { tron: true }),
  ve: {
    outline: vong(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(den("vatt", "M17.2667 8.4L-5.4 31.0667H40V8.4z"), mang("t", NENT, 2)), khoet(den("vatd", "M6.7333 15.6L29.4 -7.0667H-16V15.6z"), mang("d", NEND, 2), "d")) + vong(1) + net("vach", VACH),
    fill: vong(1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, vong(2)) + net("vach", VACH),
  },
};
