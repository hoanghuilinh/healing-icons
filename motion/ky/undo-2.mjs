import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { nghiMang, quayVot } from "./subscription.mjs";
import { noiDay } from "./u-turn-to-left.mjs";
// Cuộn băng: cả vòng quay bằng transform, riêng nét đổi dáng thành đường xoắn ốc. Đầu có mũi luôn nằm trên vòng ngoài nên mũi chỉ quay theo vòng.
const RAD = Math.PI / 180, MUI = 225, DAI = 288.33;
/** xoan: đuôi băng cuốn vào trong bao nhiêu (đơn vị), âm là bung ra ngoài; dai: vòng dài thêm bao nhiêu độ; bop: cả vòng thu bán kính bao nhiêu để quay không ra khỏi khung, âm là nới to. */
const bang = ([xoan, dai, bop]) => {
  if (!xoan && !dai && !bop) return "M3.9997 16.1265c1.4961 2.8947 4.5171 4.8735 8.0003 4.8735 4.9707 0 9-4.0295 9-9s-4.0293-9-9-9c-2.4853 0-4.7353 1.0073-6.364 2.636";
  const T = DAI + dai, n = Math.round(T / 80), C = (x) => { const w = Math.max(0, x / T), r = 9 - bop - xoan * w ** 2.4, g = (MUI + x) * RAD; return [12 + r * Math.cos(g), 12 + r * Math.sin(g)]; };
  return noiDay(C, Array.from({ length: n + 1 }, (_, i) => (i * T) / n));
};
const MANG = "m12 22c-3.7565 0-7.1628-2.0749-8.8887-5.4147-.2532-.4903-.0612-1.0937.4297-1.3476.4889-.252 1.0931-.0612 1.3476.4297 1.3808 2.6725 4.1055 4.3327 7.1113 4.3327 4.4115 0 8-3.5885 8-8s-3.5885-8-8-8c-2.1367 0-4.1459.832-5.6569 2.3431-.3907.3907-1.0235.3907-1.414 0s-.3907-1.0235 0-1.414c1.8887-1.8887 4.3997-2.9291 7.0709-2.9291 5.5143 0 10 4.4857 10 10s-4.4857 10-10 10Z";
const MUIF = "M9.192 6.7767 4.5768 2.526c-.276-.2532-.6699-.332-1.0189-.2044-.3509.1276-.6016.4395-.6504.8099l-.664 5.0612c-.0411.3119.0671.6251.2923.8451.1881.1843.4395.2852.6992.2852.0501 0 .1009-.0039.1517-.0117l5.2793-.8105c.3803-.058.6927-.3288.8047-.6967s.0039-.7669-.2787-1.0273Z";
/** r: mốc quay (âm là ngược kim đồng hồ); xoan, dai, bop: như trên; lac: đầu mũi gật (độ). */
export const cuonBang = (dur, { r, xoan, dai, bop, lac }, nac = [0.5, 8, 0.25]) => {
  const f = [xoan, dai, bop].map((m) => doc("tx", m, dur)), F = dangNe(dur, "n", giuNac(dur, (t) => f.map((g) => g(t)), nac), nac.map(() => 0.001), { up: "vong", tranh: [r] });
  // Đĩa nền là con của vòng: đuôi cuốn vào thì đĩa nhỏ lại và dời theo lòng xoắn, không lòi ra chỗ vòng hở.
  const nen = khung(dur, "12 12", "vong", (t) => { const x = Math.max(0, f[0](t)); return { tx: 0.4 * x, ty: -0.26 * x, s: (9 - f[2](t) - 0.42 * x) / 9 }; });
  const so = (a, k) => bop.replace(/([LSOGF]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(a + k * v).toFixed(4)}`);
  const day = (c) => lopDang(F, bang, "net", c), ten = net("mui", "M8.5147 7.5121L3.2352 8.3229L3.8988 3.2615Z").replace('fill="none"', 'fill="currentColor"');
  return {
    spec: spec(dur, { vong: { o: "12 12", r }, ...nhe({ nen }), mui: { o: "5.64 5.64", up: "vong", tx: so(0, Math.SQRT1_2), ty: so(0, Math.SQRT1_2), r: lac }, ...F.bp }, { tron: true }),
    ve: { outline: day(2) + ten, "outline-duo": mang("nen", "m12 21c4.9705 0 9-4.0295 9-9s-4.0295-9-9-9-9 4.0295-9 9 4.0295 9 9 9Z", 2, 'opacity=".3"') + day(1) + ten, fill: nghiMang(day(2), "n0", MANG).replace("fill:currentColor", "fill:var(--hi-c2,currentColor)") + mang("mui", MUIF), "fill-duo": mo(0.4, nghiMang(day(2), "n0", MANG).replace("fill:currentColor", "fill:var(--hi-c2,currentColor)")) + mang("mui", MUIF) },
  };
};
export default {
  y: "Tua ngược cuộn băng: đầu băng bị kéo tới trước một khúc cho vòng nới ra, rồi băng bị hút quay vù ngược trọn một vòng, đuôi cuốn xoắn vào trong ruột, khựng lại đúng chỗ rồi đuôi bung trở ra thành vòng",
  ...cuonBang(960, {
    r: `145S 26, 170L 26, ${quayVot(170, 26, 620, -366, 0.18, 0.34)}, 760S -358, 880S -360`, bop: "145S 1.1, 670L 1.1, 830S 0", xoan: "190L 0, 390S 5, 560L 5, 760S -.5, 870S 0", dai: "145S -18, 190L -18, 390S 32, 560L 32, 760S -6, 870S 0", lac: "180L 0, 330S 8, 520L 8, 640O -8, 800S 0",
  }),
};
