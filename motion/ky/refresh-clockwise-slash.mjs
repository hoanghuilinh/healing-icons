import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { DIA, canh, doi } from "./arrow-rotate-anticlockwise-check.mjs";
import { KHE, NHO, VACH, chem, con, cung, theo } from "./arrow-rotate-clockwise-slash.mjs";
const S = 155.8, o = "12 12";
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
  { mui: 247.1, truoc: 112.1, sau: 136.5, dau: "M7.7907 6.976L8.3333 3.0507L4.4067 2.5067", nghi: ["M8.604 21.0533a9.6 9.6 0 0 0 3.1253.6093", "M8.244 3.0907a9.6693 9.6693 0 0 0-3.08 15.7453"],
    to: ["M11.7307 22.6627h-.028a10.6667 10.6667 0 0 1-3.4507-.6733 1 1 0 0 1 .704-1.8733c.8933.3373 1.836.52 2.8.5467a1 1 0 0 1-.0267 2", "m8.4707 2.06-3.9267-.544a1 1 0 1 0-.2747 1.98l1.112.1547A10.64 10.64 0 0 0 1.3333 12c0 2.8493 1.1093 5.528 3.124 7.5427a1 1 0 0 0 1.4133 0 1 1 0 0 0 0-1.4133A8.6133 8.6133 0 0 1 3.3333 12a8.64 8.64 0 0 1 3.7347-7.1027L6.8 6.8387a1 1 0 0 0 1.9813.2733l.5427-3.924a1 1 0 0 0-.8533-1.128"] },
  { mui: 67.4, truoc: 88, sau: 112.4, dau: "M16.2093 17.024L15.6667 20.9493L19.5933 21.4933", nghi: ["M18.836 5.1653a9.64 9.64 0 0 0-6.564-2.828", "M15.7173 20.9253a9.6667 9.6667 0 0 0 5.336-12.3227"],
    to: ["M18.836 6.1653a1 1 0 0 1-.7067-.2933 8.6267 8.6267 0 0 0-5.8853-2.536 1 1 0 1 1 .056-1.9987c2.7333.076 5.3067 1.184 7.2427 3.12a1 1 0 0 1-.7067 1.7067", "m19.7307 20.5027-1.108-.1533A10.6267 10.6267 0 0 0 22.6667 12a10.6667 10.6667 0 0 0-.6773-3.748 1 1 0 0 0-1.8733.7027c.3653.972.5507 1.996.5507 3.0453a8.6267 8.6267 0 0 1-3.7347 7.1027l.2667-1.9413a1 1 0 0 0-1.98-.2747l-.5427 3.9253a1 1 0 0 0 .8533 1.1267l3.9267.5453q.0707.0093.1387.0093a1 1 0 0 0 .136-1.9907"] },
  "Hai mũi tên lùi lấy đà rồi cùng chạy xuôi kim đồng hồ, vạch chéo chém xuống giữa hai mũi tên, mũi trên khựng trước, mũi dưới khựng sau, cả hai giật ngược rồi về chỗ");
