import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
const dia = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const T = [7, 9.3333], U = [17, 14.6667];
// Thanh là mảng kèm điểm phụ diện tích 0 để khung bao rộng hơn, thanh nghiêng không răng cưa.
const thanh = (x) => `M${x - 1} 2.3333a1 1 0 0 1 2 0V21.6667a1 1 0 0 1-2 0ZM${x - 5} 0h0ZM${x + 5} 24h0Z`;
// Thanh vẽ liền, núm khoét chỗ mình đứng (mép khoét nằm giữa nét vòng của núm), nên khe quanh núm luôn đi theo núm.
const ray = (n, lan, [x, y], c) => khoet(den(n, dia(x, y, 3)), mang(lan, thanh(x), c), n);
/** Hai làn đứng: a, b là kênh của thanh trái, thanh phải (gốc ở chân); t, u: núm trái, núm phải trượt dọc trên thanh của mình (dương là xuống). Mốc đếm bằng khung 60 Hz. */
export const haiLan = (dur, { a, b, t, u }) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, k60(m)]));
  return spec(dur, { la: { o: "7 21.6667", ...k(a) }, lb: { o: "17 21.6667", ...k(b) }, t: { o: "7 9.3333", up: "la", ty: k60(t) }, u: { o: "17 14.6667", up: "lb", ty: k60(u) } });
};
export const veHaiLan = {
  outline: ray("t", "la", T, 1) + ray("u", "lb", U, 2) + net("t", dia(...T, 3)) + net("u", dia(...U, 3), 2),
  "outline-duo": mang("t", dia(...T, 3), 2, 'opacity=".3"') + mang("u", dia(...U, 3), 2, 'opacity=".3"') + ray("t", "la", T, 1) + ray("u", "lb", U, 1) + net("t", dia(...T, 3)) + net("u", dia(...U, 3)),
  fill: ray("t", "la", T, 2) + net("t", dia(...T, 3), 2) + mang("lb", thanh(17)) + mang("u", dia(...U, 4)),
  "fill-duo": mo(0.4, mang("la", thanh(7), 2), mang("lb", thanh(17), 2)) + mang("t", dia(...T, 4)) + mang("u", dia(...U, 4)),
};
export default {
  y: "Hai người kéo cưa: chân ghì một chỗ, bên trái ngả người ra sau kéo núm của mình tụt xuống làm núm bên phải bị lôi lên, rồi bên phải ngả ra kéo trả, ba nhịp ngắn dần thì cả hai đứng thẳng",
  spec: haiLan(950, {
    a: { r: "6S 3, 17S -10, 29S 8, 39S -4, 51S 0" }, b: { r: "8S 3, 19S -8, 29S 10, 41S -4, 51S 0" },
    t: "6S -1.5, 17S 6.9, 19L 6.9, 31S -1.4, 40S 3, 52S 0", u: "7S 1.4, 19S -6.9, 29S 1.6, 31L 1.6, 42S -3, 52S 0",
  }),
  ve: veHaiLan,
};
