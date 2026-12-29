import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
import { KHE, NHO, VACH, chem, con, cung, theo } from "./arrow-rotate-clockwise-slash.mjs";
const S = 155.8, o = "9 9";
/** Hai mũi tên đuổi nhau bị vạch chém chặn. h: chiều quay. Mỗi mũi tên { mui: góc của mũi, truoc, sau: khe của vạch cách mũi mấy độ, dau: đầu tên, nghi: các nét lúc nghỉ, to: hình tô lúc nghỉ }.
 * a: mũi tên bên đầu vạch luôn còn (trên phải), khựng trước. b: mũi tên bên đầu vạch vừa chém xuống (dưới trái), khựng sau. */
export const haiMui = (h, a, b, y) => {
  // Góc đã chạy tới của từng mũi tên, âm là lùi.
  // Hai mũi tên chạy đều nhau tới lúc a khựng, b chạy thêm 45 ms nữa, rồi cùng bật ngược: mũi tên này không chạm đuôi mũi tên kia.
  const A = 38, Pa = [["115G", -12], ["340F", A], ["385L", A - 1], ["555O", -4], ["690G", 0]], Pb = [["115G", -12], ["340F", 36], ["385L", 41], ["555O", -4], ["735G", 0]];
  const op = doi(742), L = (v) => con(v, S), co = "130O .95, 400L .95, 580G 1", canhd = "130O .24, 420L .24, 600G 0";
  const bo = (k, P, x) => {
    const r = theo(P, (p) => h * p), c = { o, r, s: co }, dong = { ...c, op: op.dong };
    return { ["yen" + k]: { ...c, op: op.yen }, ["canh" + k]: { ...dong, d: canhd }, ["dau" + k]: { ...dong, d: x.dau }, ["duoi" + k]: { ...dong, ...x.duoi } };
  };
  const m = (k, q, c, to) => (to ? q.to.map((d) => mang("yen" + k, d, c)).join("") : [...q.nghi, q.dau].map((d) => net("yen" + k, d, c)).join("")) + net("dau" + k, cung(q.mui, h, 0, S), c, AN) + net("duoi" + k, cung(q.mui, h, S, 0), c, AN) + canh(q.dau, c).replaceAll('"canh"', `"canh${k}"`);
  const vong = (c, to) => m("a", a, c, to) + m("b", b, c, to);
  const bat = (t0, v0, f, P) => `${t0}L ${v0.toFixed(4)}, ` + theo(P, f);
  return {
    y,
    spec: spec(860, {
      // b chui qua dưới đầu vạch trên phải: khe đứng yên một chỗ, nét chạy qua khe.
      ...bo("b", Pb, { dau: bat(0, L(b.truoc), (p) => L(b.truoc + p), Pb), duoi: { d: bat(0, L(S - b.sau), (p) => L(S - b.sau - p), Pb) } }),
      // a nằm trên đầu vạch dưới trái: vạch rút lên thì nét nối liền, vạch chém xuống thì đứt lại.
      ...bo("a", Pa, {
        dau: `0L ${L(a.truoc).toFixed(4)}, 60G ${L(a.truoc - 7).toFixed(4)}, 150O 0, 240L 0, ` + theo(Pa.slice(1), (p) => L(a.truoc + p)),
        duoi: { d: `0L ${L(S - a.sau).toFixed(4)}, 240L ${L(S - a.sau).toFixed(4)}, 241L ${L(S - a.sau - A).toFixed(4)}, ` + theo(Pa.slice(1), (p) => L(S - a.sau - p)) },
      }),
      nen: { o, s: NHO }, vach: chem(350),
    }, { tron: true }),
    ve: {
      outline: vong(1) + net("vach", VACH, 2),
      "outline-duo": khoet(KHE, mang("nen", DIA, 2, 'opacity=".3"')) + vong(1) + net("vach", VACH),
      fill: vong(1, 1) + net("vach", VACH, 2),
      "fill-duo": mo(0.4, vong(2, 1)) + net("vach", VACH),
    },
  };
};
export default haiMui(1,
  { mui: 247.1, truoc: 112.1, sau: 136.5, dau: "M5.843 5.232L6.25 2.288L3.305 1.88", nghi: ["M6.453 15.79a7.2 7.2 0 0 0 2.344.457", "M6.183 2.318a7.252 7.252 0 0 0-2.31 11.809"],
    to: ["M8.798 16.997h-.021a8 8 0 0 1-2.588-.505.75.75 0 0 1 .528-1.405c.67.253 1.377.39 2.1.41a.75.75 0 0 1-.02 1.5", "m6.353 1.545-2.945-.408a.75.75 0 1 0-.206 1.485l.834.116A7.98 7.98 0 0 0 1 9c0 2.137.832 4.146 2.343 5.657a.75.75 0 0 0 1.06 0 .75.75 0 0 0 0-1.06A6.46 6.46 0 0 1 2.5 9a6.48 6.48 0 0 1 2.801-5.327L5.1 5.129a.75.75 0 0 0 1.486.205l.407-2.943a.75.75 0 0 0-.64-.846"] },
  { mui: 67.4, truoc: 88, sau: 112.4, dau: "M12.157 12.768L11.75 15.712L14.695 16.12", nghi: ["M14.127 3.874a7.23 7.23 0 0 0-4.923-2.121", "M11.788 15.694a7.25 7.25 0 0 0 4.002-9.242"],
    to: ["M14.127 4.624a.75.75 0 0 1-.53-.22 6.47 6.47 0 0 0-4.414-1.902.75.75 0 1 1 .042-1.499c2.05.057 3.98.888 5.432 2.34a.75.75 0 0 1-.53 1.28", "m14.798 15.377-.831-.115A7.97 7.97 0 0 0 17 9a8 8 0 0 0-.508-2.811.75.75 0 0 0-1.405.527c.274.729.413 1.497.413 2.284a6.47 6.47 0 0 1-2.801 5.327l.2-1.456a.75.75 0 0 0-1.485-.206l-.407 2.944a.75.75 0 0 0 .64.845l2.945.409q.053.007.104.007a.75.75 0 0 0 .102-1.493"] },
  "Hai mũi tên lùi lấy đà rồi cùng chạy xuôi kim đồng hồ, vạch chéo chém xuống giữa hai mũi tên, mũi trên khựng trước, mũi dưới khựng sau, cả hai giật ngược rồi về chỗ");
