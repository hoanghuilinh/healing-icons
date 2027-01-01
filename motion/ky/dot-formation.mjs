import { spec, net, mang, mo, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { tron } from "./connected-dots-2.mjs";
const RAD = Math.PI / 180, quanh = (g, r) => [12 + r * Math.sin(g * RAD), 12 - r * Math.cos(g * RAD)], tron3 = (t, a, b) => a + (b - a) * t;
// Sáu chỗ đứng [góc, bán kính]: ở nét là lục giác đều; ở Fill hai chấm trên dưới xa tâm hơn bốn chấm bên.
const GOC = 59.0362, BEN = 7.7746, NET = [0, 60, 120, 180, 240, 300].map((g) => [g, 7.6667]), DAC = [[0, 8], [GOC, BEN], [180 - GOC, BEN], [180, 8], [180 + GOC, BEN], [360 - GOC, BEN]];
const cho = (S, n) => { const v = Math.floor(n / 6), [g, r] = S[n - 6 * v]; return [g + 360 * v, r]; };
/** Đội hình sáu chấm quanh chấm giữa. buoc: góc đi, 60 là một chỗ; no: bán kính nở (dương) hay siết (âm), hoặc [ba chấm chẵn, ba chấm lẻ]; giua: kênh của chấm giữa. */
export const diBuoc = (dur, { buoc, no, giua }) => {
  const op = yenDong(dur), B = track("r", buoc, dur), N = [].concat(no).map((m) => track("tx", m, dur));
  const doi = (S, ten) => Object.fromEntries(S.map(([g0, r0], i) => {
    const [x, y] = quanh(g0, r0);
    return [`${ten}${i}`, { ...khung(dur, `${x.toFixed(4)} ${y.toFixed(4)}`, undefined, (t) => {
      const q = i + tai(B, t) / 60, n = Math.floor(q), [ga, ra] = cho(S, n), [gb, rb] = cho(S, n + 1), p = quanh(tron3(q - n, ga, gb), tron3(q - n, ra, rb) + tai(N[i % N.length], t));
      return { tx: p[0] - x, ty: p[1] - y };
    }), op: op.dong }];
  }));
  return { ...doi(NET, "c"), ...doi(DAC, "k"), yen: { o: "12 12", op: op.yen }, giua: { o: "12 12", ...giua } };
};
/** Vòng chấm: bản nghỉ "yen" và bản động; f(bộ phận, đường vẽ, thuộc tính thêm). */
const vanh = (ten, S, r, f) => S.map((s, i) => { const d = tron(quanh(...s).map((v) => +v.toFixed(4)), r); return f("yen", d, "") + f(`${ten}${i}`, d, AN); }).join("");
const DUR = 900;
export default {
  y: "Chấm giữa nhún hô nhịp một, sáu chấm siết hàng bước phắt một nấc rồi giậm đứng, chấm giữa hô nhịp hai, cả hàng bước nấc nữa, lố nhẹ một chút rồi khít vào đội hình",
  spec: spec(DUR, diBuoc(DUR, {
    buoc: "110S -9, 130L -9, 320S 61, 385L 60, 590S 124, 740G 119, 860G 120",
    no: "110S .25, 225S -.85, 320S .2, 385L .2, 490S -.85, 590S .25, 740G -.1, 860G 0",
    giua: { s: "70S .84, 130O 1.18, 225S .9, 330S .84, 390O 1.18, 490S .9, 620G 1.06, 780G 1" },
  }), { tron: true }),
  ve: {
    outline: net("giua", tron([12, 12], 2), 2) + vanh("c", NET, 2, (n, d, a) => net(n, d, 1, a)),
    "outline-duo": net("giua", tron([12, 12], 2)) + mo(0.3, vanh("c", NET, 2, (n, d, a) => mang(n, d, 2, a))) + vanh("c", NET, 2, (n, d, a) => net(n, d, 1, a)),
    fill: mang("giua", tron([12, 12], 2.6667), 2) + vanh("k", DAC, 2.6667, (n, d, a) => mang(n, d, 1, a)),
    "fill-duo": mang("giua", tron([12, 12], 2.6667)) + mo(0.4, vanh("k", DAC, 2.6667, (n, d, a) => mang(n, d, 2, a))),
  },
};
