import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { theoRang, VIEN8, KHOI8 } from "./gear-arrow-right.mjs";
// khoa: lỗ khoá, rang: bánh tám răng. Cùng quay quanh tâm bánh nên lúc dính nhau là một khối.
const dia = (r) => `M${12 - r} 11.3333a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const LO = "M14.6667 11.3333c0-1.472-1.1933-2.6667-2.6667-2.6667s-2.6667 1.1947-2.6667 2.6667c0 1.1187.6907 2.0733 1.6667 2.4693v1.864c0 .552.448 1 1 1s1-.448 1-1v-1.864c.976-.396 1.6667-1.3507 1.6667-2.4693Z";
export const VE = {
  outline: net("rang", VIEN8) + net("khoa", dia(1.6667), 2).replace('fill="none" ', "").replace('style="', 'style="fill:var(--hi-c2,currentColor);') + net("khoa", "M12 13.4587V15.6667", 2),
  "outline-duo": khoet(den("khoa", dia(2)), mang("rang", VIEN8, 2, 'opacity=".3"')) + net("rang", VIEN8) + net("khoa", dia(2.3333)) + net("khoa", "M12 13.6667V15.6667"),
  fill: khoet(den("khoa", LO), mang("rang", KHOI8)), "fill-duo": mang("rang", KHOI8, 2, 'opacity=".4"') + mang("khoa", LO),
};
/** khoa: góc lỗ khoá (độ); rang: góc bánh tính theo số răng; than: kênh của cả vật. Mốc đếm bằng khung 60 Hz. */
export const numKet = (dur, { khoa, rang, than }) => spec(dur, { root: { o: "12 12", ...Object.fromEntries(Object.entries(than).map(([k, v]) => [k, k60(v)])) }, khoa: { o: "12 12", r: k60(khoa) }, rang: { o: "12 12", deu: 45, r: theoRang(8, k60(rang), dur) } }, { tron: true });
export default {
  y: "Núm két: lỗ khoá vặn một cái bánh chỉ nhúc nhích rồi dội lại, vặn mạnh hơn bánh vẫn kẹt, cú thứ ba cả bánh chịu quay phập hai răng, rồi lỗ khoá trả về đứng",
  spec: numKet(950, { khoa: "5S -14, 11S 36, 15S 12, 21S 52, 25S 26, 37S 97, 41S 90, 42L 90, 51S -4, 56S 0", rang: "8L 0, 11S .14, 15S 0, 18L 0, 21S .26, 25S .02, 27L .02, 38S 2.14, 42S 1.94, 47S 2", than: { tx: "8L 0, 11S .6, 14S -.3, 18L -.3, 21S .9, 25S -.2, 33S 0" } }),
  ve: VE,
};
