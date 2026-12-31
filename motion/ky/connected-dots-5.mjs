import { spec, net, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { tron } from "./connected-dots-2.mjs";
// Ba chấm ngoài: trên, phải, trái; mỗi chấm chỉ đi dọc theo hướng từ tâm ra.
const G = [12, 13.3333], NGOAI = [[12, 5.6667], [18.6395, 17.1667], [5.3605, 17.1667]], HUONG = [[0, -1], [0.866, 0.5], [-0.866, 0.5]];
/** Ba chấm lần lượt chồm vào hích viên bi giữa bắn ra khe đối diện. T: ba lúc hích (trên, phải, trái); noi: ba chấm lùi ra lấy đà; hich: chồm vào tâm bao xa; xa: bi bắn ra bao xa; di, ve: bi đi ra và về trong mấy ms; lay: đường cong lúc lùi ra. */
export const chuyenBi = (dur, { T, noi, hich, xa, di, ve, lui: [l0, l1], qua = 0.3, lay = "O" }) => {
  const S = T.map((t, k) => track("tx", `${t}L 0, ${t + di}O ${-xa}, ${t + di + ve}S ${k === 2 ? 0.6 : 0}, ${t + di + ve + 130}G 0`, dur));
  return {
    bi: khung(dur, G.join(" "), undefined, (t) => ({ tx: S.reduce((a, q, k) => a + tai(q, t) * HUONG[k][0], 0), ty: S.reduce((a, q, k) => a + tai(q, t) * HUONG[k][1], 0) }), T),
    ...Object.fromEntries(HUONG.map(([u, v], k) => { const c = T[k], q = track("tx", `${l0}L 0, ${l1}${lay} ${noi}, ${Math.max(l1 + 1, c - 95)}L ${noi}, ${c}F ${-hich[k]}, ${c + 25}L ${-hich[k]}, ${c + 175}G ${qua}, ${c + 270}G 0`, dur); return [`n${k}`, khung(dur, NGOAI[k].join(" "), undefined, (t) => ({ tx: tai(q, t) * u, ty: tai(q, t) * v }), [c])]; })),
  };
};
const DUR = 880, ba = (f) => NGOAI.map((c, k) => f(`n${k}`, c)).join("");
export default {
  y: "Ba chấm ngoài lùi ra rồi lần lượt chồm vào hích, chấm giữa như viên bi bắn vọt qua khe đối diện, bật về lại bị chấm kế hích sang khe khác, đủ ba cú thì nằm yên ở giữa",
  spec: spec(DUR, chuyenBi(DUR, {
    T: [178, 333, 488], noi: 1.5, hich: [1.55, 1.6, 1.2], xa: 7, di: 90, ve: 76, lui: [5, 95],
  }), { tron: true }),
  ve: {
    outline: ba((n, c) => net(n, tron(c, 2.6667))) + mang("bi", tron(G, 2), 2),
    "outline-duo": ba((n, c) => mang(n, tron(c, 2.6667), 2, 'opacity=".3"') + net(n, tron(c, 2.6667))) + mang("bi", tron(G, 2)),
    fill: ba((n, c) => mang(n, tron(c, 3.6667))) + mang("bi", tron(G, 2), 2),
    "fill-duo": ba((n, c) => mang(n, tron(c, 3.6667), 2, 'opacity=".4"')) + mang("bi", tron(G, 2)),
  },
};
