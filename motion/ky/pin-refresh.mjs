import { spec, net } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
import { chia } from "./link-2-slash.mjs";
import { veGhim } from "./pin-clock.mjs";
import { TRAI, netPhai, rutPhai } from "./pin-pen.mjs";
export { rutPhai };
/** Chân ghim vẽ rời từ vai trái (3 10.3333) tới mũi, để đầu nét rút lên khi dấu quét qua. Bộ phận chan; moc như rutPhai, dài khoảng 14.3. */
export const netChan = (d) => net("chan", chia("M3 10.3333" + d));
export const rutChan = (moc, dai = 14.3) => ({ chan: { ...rutPhai(moc, dai).phai } });
/** Ghim đảo quanh mũi nhọn như con quay sắp đổ: ngả sang phải trước (lúc mũi tên còn ở phía xa), rướn lên rồi ngả sang trái đúng lúc mũi tên quét qua cạnh ghim.
 * A, B: lúc bắt đầu và lúc đi hết vòng; phai, trai: ngả bao nhiêu độ; ruon: rướn cao thêm mấy phần; vong: lỗ tròn văng quanh bao xa, đi trễ hơn thân; tat: quãng lắc nốt một cái nhỏ. */
export const daoGhim = (dur, { A, B, trai, phai, ruon, vong, tat = 170 }) => {
  const goc = (t) => { const u = Math.min(1, Math.max(0, (t - A) / (B - A))); return 2 * Math.PI * (0.5 * u + 0.5 * u * u * (3 - 2 * u)); };
  const du = (t) => (t > B && t < B + tat ? Math.sin((Math.PI * (t - B)) / tat) ** 2 : 0);
  return {
    than: khung(dur, "11 22.6667", undefined, (t) => { const g = goc(t), s = Math.sin(g); return { r: (s > 0 ? phai : trai) * s + trai * 0.24 * du(t), sy: 1 + (ruon * (1 - Math.cos(g))) / 2 }; }),
    vong: khung(dur, "11 10.3333", "than", (t) => { const g = goc(t - 45), s = Math.sin(g); return { tx: -vong * (s > 0 ? s : s * 0.15) - vong * 0.3 * du(t - 30), ty: -vong * 0.45 * (1 - Math.cos(g)) }; }),
  };
};
const DUR = 900, T = 545, Y = { outline: 18.6667, "outline-duo": 18.6667, fill: 19.3333, "fill-duo": 18 }, TEN = { outline: "lai", "outline-duo": "lai", fill: "laiT", "fill-duo": "laiD" };
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn cây ghim đảo một vòng quanh mũi nhọn như con quay sắp đổ, mũi tên khớp lại thì ghim đứng thẳng",
  spec: spec(DUR, {
    ...daoGhim(DUR, { A: 150, B: 690, trai: 4.8, phai: 7.5, ruon: 0.03, vong: 0.9 }),
    ...rutPhai([[2, "L", 0], [80, "O", 1], [150, "G", 1.2], [600, "L", 1.2], [740, "G", 0]], 12.57), ...rutChan([[2, "L", 0], [80, "O", 0.4], [400, "L", 0.4], [600, "G", 0]]),
    lai: quayLai(DUR, 18, Y.outline, T), laiT: quayLai(DUR, 18, Y.fill, T), laiD: quayLai(DUR, 18, Y["fill-duo"], T),
  }, { tron: true }),
  ve: veGhim({
    vien: Array(2).fill("M11 2.3333" + TRAI),
    khuyet: hoLai(18, 18.6667, "than"), ho: hoLai(18, 18.6667, "lai", 0.12), hoT: hoLai(18, Y.fill, "laiT"), hoD: hoLai(18, Y["fill-duo"], "laiD"),
  }, (c, s) => (s === "outline" ? netPhai("M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333C19 10.5885 18.9752 10.8372 18.9547 11.0872") + netChan("C3 16.2771 8.7735 20.9063 10.9341 21.6409")
    : s === "outline-duo" ? netPhai("M11 2.3333C15.4183 2.3333 19.3537 6.0271 18.9683 11.0578") + netChan("C3 16.3333 8.8889 21 11 21.6667") : "") + veLai(18, Y[s], c).replaceAll('"lai"', `"${TEN[s]}"`)),
};
