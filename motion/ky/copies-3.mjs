import { spec, net, mang } from "./_dung.mjs";
import { to, chong } from "./clone.mjs";
// Hai chữ L ở Outline, Outline Duo, Fill là nét hở, không chạm tờ trước, nên giữ nguyên nét gốc. Chỉ Fill Duo mới là ba tấm đủ khoét nhau.
const W = 11.3333, T = to("truoc", 2.3333, 2.3333, W), G = to("gan", 6.3333, 6.3333, W), X = to("xa", 10.3333, 10.3333, W);
const GAN = "M17.6667 8.6667V15a2.6667 2.6667 0 0 1-2.6667 2.6667H8.6667", XA = "M21.6667 12.6667V19a2.6667 2.6667 0 0 1-2.6667 2.6667H12.6667";
const L = (c) => net("xa", XA, c) + net("gan", GAN, c);
const cheo = (o, t, k = {}) => ({ o, tx: t, ty: t, ...k });
export default {
  y: "Tiếng vang: tờ đặc lùi rồi dập chéo một cú, chữ L gần bị dồn bật theo, chữ L xa nẩy sau cùng, chạm góc thì tiếng dội ngược lại từng lớp hất tờ đặc lùi về, rồi lặng dần",
  spec: spec(900, {
    truoc: cheo("8 8", "130S -1, 270S 2.5, 400L 2.5, 540S -1, 710G .2, 840G 0"),
    gan: cheo("12 12", "170L 0, 300S 1.85, 375L 1.85, 525S -1.2, 670G .35, 800G 0"),
    xa: cheo("16 16", "195L 0, 325S 1, 350L 1, 510S -1.1, 630G .5, 760G 0"),
  }, { tron: true }),
  ve: {
    outline: L(2) + T.net(1),
    "outline-duo": T.to(0, 2).replace("/>", ' opacity=".3"/>') + L(1) + T.net(1),
    fill: L(2) + T.to(1, 1),
    "fill-duo": chong([T, G, X], { mau: [1, 0.4, 0.2] })["fill-duo"],
  },
};
