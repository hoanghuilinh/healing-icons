import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// ---- Dùng chung cho photo-minus, photo-plus: ảnh khổ ngang, cách dựng như veTranh của image-minus nhưng khung rộng hơn, thấp hơn nên không dùng lại được hình ----
const KHUNG = "M5 4.3333H19a2.6667 2.6667 0 0 1 2.6667 2.6667V17a2.6667 2.6667 0 0 1-2.6667 2.6667H5a2.6667 2.6667 0 0 1-2.6667-2.6667V7a2.6667 2.6667 0 0 1 2.6667-2.6667z", TROI = "M5 3.3333H19a3.6667 3.6667 0 0 1 3.6667 3.6667V17a3.6667 3.6667 0 0 1-3.6667 3.6667H5a3.6667 3.6667 0 0 1-3.6667-3.6667V7a3.6667 3.6667 0 0 1 3.6667-3.6667z";
// Sườn núi vẽ dài thêm theo đúng độ dốc rồi cắt theo khung, nên núi lên xuống mà chân núi luôn liền khung.
const SUON = "M-1.3333 26.3333L13.1147 11.8853C14.156 10.844 15.844 10.844 16.8853 11.8853L26.6667 21.6667", NUI = SUON + "V29.3333H-1.3333z", NUIF = "M-1.3333 24.92L12.408 11.1786C13.8373 9.7493 16.1627 9.7493 17.592 11.1786L26.6667 20.2533V29.3333H-1.3333z";
const TRON = "M7.6667 11.3333a1.6667 1.6667 0 1 0 0-3.3333 1.6667 1.6667 0 0 0 0 3.3333";
const trong = (k) => den("khung", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${k}`, 'fill-rule="evenodd"');
const matTroi = (nui, khe) => khoet(den("nui", nui, `stroke="#000" stroke-width="${khe}"`), mang("troi", TRON), "t");
// Viền chạy từ góc trên trái ngược kim đồng hồ tới đầu phải; đoạn cạnh trên là một nét thẳng riêng (vien) để đầu trên lùi được mà nét không bị hụt.
const TREN = 11.7236, GOC = 7, khungNet = (phai) => net("khung", `M7.8 4.3333H5C3.5267 4.3333 2.3333 5.5267 2.3333 7V17C2.3333 18.4733 3.5267 19.6667 5 19.6667H19C20.4733 19.6667 21.6667 18.4733 21.6667 17V${phai}`) + net("vien", `M${TREN} 4.3333H${GOC}`);
/** Đầu trên của viền lùi sang trái: [lúc, đường cong, bao nhiêu đơn vị]. */
export const lui = (moc) => ({ vien: { o: "12 12", up: "khung", d: moc.map(([t, e, x]) => `${t}${e} ${(-x / (TREN - GOC)).toFixed(5)}`).join(", ") } });
/** Bốn style. phai: đầu dưới của viền bên phải; ho: khoảng hở ở Fill Duo; dau(màu). Bộ phận: khung, vien, nui, troi. */
export const vePhoto = (phai, ho, dau) => ({
  outline: khoet(trong(KHUNG), net("nui", SUON)) + matTroi(NUI, 4.9333) + khungNet(phai) + dau(2),
  "outline-duo": khoet(trong(KHUNG), mang("nui", NUI, 2, 'opacity=".3"') + net("nui", SUON)) + matTroi(NUI, 4.9333) + khungNet(phai) + dau(1),
  fill: khoet(trong(KHUNG), mang("nui", NUIF)) + matTroi(NUIF, 2.9333) + khungNet(phai) + dau(2),
  "fill-duo": khoet(ho, mang("khung", TROI, 2, 'opacity=".4"'), "h") + khoet(trong(TROI), mang("nui", NUIF)) + matTroi(NUIF, 2.9333) + dau(1),
});

// Lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu thì dài bấy nhiêu, nên độ dày và đầu tròn không đổi.
const DAI = 16, YEN = "M22.3333 5H15.6667", DONG = `M22.3333 5H${22.3333 - DAI}`;
/** Dấu trừ theo mốc [lúc, đường cong, đầu trái, đầu phải]. */
export const tru = (moc, dur) => { const theo = (f) => moc.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", "); return {
  tru: { o: "19 5", tx: theo((a, b) => b - 22.3333), d: theo((a, b) => 1 - (b - a) / DAI), op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` },
  yen: { o: "19 5", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` },
}; };
const HO = netDen("yen", YEN, 6) + netDen("tru", DONG, 6, AN) + den("khung", "M21.2 1.3333V7.6H24V1.3333z");
export default {
  y: "Dấu trừ co ngắn rồi kéo dài bật ra, đẩy lùi mép ảnh làm tấm ảnh ngả ra sau, núi hụp xuống, mặt trời tụt theo trễ hơn, rồi tất cả trồi về chỗ",
  spec: spec(880, {
    ...tru([[0, "L", 15.6667, 22.3333], [160, "O", 17.8, 20.6], [200, "G", 17.8, 20.6], [350, "F", 12.8, 22.8], [440, "O", 11.6, 22.8667], [480, "G", 11.6, 22.8667], [650, "G", 16.0667, 22.2], [780, "G", 15.6667, 22.3333]], 880),
    khung: { o: "3.3333 20.6667", r: "300L 0, 450O -4, 485L -4, 660G .8, 800G 0", tx: "300L 0, 450O .4, 485L .4, 660G 0", ty: "300L 0, 450O .8, 485L .8, 660G 0" },
    ...lui([[300, "L", 0], [350, "L", 0.9333], [440, "O", 2.9333], [480, "L", 2.9333], [640, "G", 0]]),
    nui: { o: "12 20", up: "khung", ty: "310L 0, 480S 2.6667, 510L 2.6667, 690G -.4667, 820G 0" },
    troi: { o: "7.6667 9.6667", up: "khung", ty: "340L 0, 520S 2.4, 545L 2.4, 720G -.4667, 840G 0" },
  }, { tron: true }),
  ve: vePhoto(9, HO, (c) => net("yen", YEN, c) + net("tru", DONG, c, AN)),
};
