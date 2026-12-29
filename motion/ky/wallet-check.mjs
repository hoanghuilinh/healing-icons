import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const tron = (x, r) => `M${x} ${11 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const SAU = "M2.25 4.75C2.25 3.645 3.145 2.75 4.25 2.75H12.75C13.302 2.75 13.75 3.198 13.75 3.75V4.25";
/** Ví wallet-<dấu> (dấu ở góc dưới trái) ở bốn style. khung: [x đầu nét đáy, y đầu nét trái]; nen: nền nhạt Outline Duo của hình gốc;
 * mep: mép khuyết của thân ở hai bản tô, nối tiếp từ đáy "...H" lên cạnh trái "...V"; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết một chút (hoN cho nền Outline Duo khi dấu lấn vào lòng ví); khuy2: khuy bản Outline mang màu 2; dau(màu, style). */
export const vi = ({ khung: [a, b], nen, mep, ho, hoN, khuy2 }, dau) => {
  const KHUNG = `M${a} 15.25H14.75C15.302 15.25 15.75 14.802 15.75 14.25V7.75C15.75 7.198 15.302 6.75 14.75 6.75H4.25C3.145 6.75 2.25 5.855 2.25 4.75V${b}`;
  const nhat = mang("than", nen, 2, 'opacity=".3"');
  return {
    outline: net("sau", SAU) + net("than", KHUNG) + mang("than", tron(12.5, 1), khuy2 ? 2 : 1) + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + net("sau", SAU) + net("than", KHUNG) + mang("than", tron(12.5, 1)) + dau(1, "outline-duo"),
    fill: mang("sau", "M2.25 5.5C1.836 5.5 1.5 5.164 1.5 4.75C1.5 3.233 2.733 2 4.25 2H12.75C13.715 2 14.5 2.785 14.5 3.75V4.25C14.5 4.664 14.164 5 13.75 5C13.336 5 13 4.664 13 4.25V3.75C13 3.612 12.888 3.5 12.75 3.5H4.25C3.561 3.5 3 4.061 3 4.75C3 5.164 2.664 5.5 2.25 5.5Z") + khoet(den("than", tron(13, 1)) + ho, mang("than", `M4.25 6H14.75C15.715 6 16.5 6.785 16.5 7.75V14.25C16.5 15.215 15.715 16 14.75 16H${mep}4.75C1.5 4.336 1.836 4 2.25 4C2.664 4 3 4.336 3 4.75C3 5.439 3.561 6 4.25 6Z`)) + dau(2, "fill"),
    "fill-duo": khoet(ho, mo(0.4, mang("saud", "M1.5 5.247V4.75C1.5 3.23079 2.73079 2 4.25 2H12.75C13.7162 2 14.5 2.78379 14.5 3.75V4.4974L3.76562 4.49747C3.35141 4.49747 3.01562 4.83325 3.01562 5.24747A.758 .758 0 0 1 1.5 5.247z", 2), mang("than", `M3.01562 5.24747C3.01563 5.66168 3.35141 5.99747 3.76562 5.99747L14.75 6C15.7162 6 16.5 6.78379 16.5 7.75V14.25C16.5 15.2162 15.7162 16 14.75 16H${mep}5.247A.758 .758 0 0 1 3.01562 5.24747z`, 2))) + mang("than", tron(12.75, 1.25)) + dau(1, "fill-duo"),
  };
};
/** Ví bị dấu đóng trúng lúc T: thân nén (đáy co lên, đầu nét trái gần như đứng yên để không chạm dấu), tấm sau bật hé `mo_` độ quanh nếp gấp trái, trễ hơn một chút, rồi khép phập xuống. Dài 390 ms. */
export const haMieng = (T, { mo_ = 9, nen = 0.93 } = {}) => {
  const r = `${T + 20}L 0, ${T + 130}O ${-mo_}, ${T + 165}G ${-mo_ + 0.4}, ${T + 285}F 0, ${T + 335}O -1.2, ${T + 390}G 0`;
  return {
    than: { o: "9 8", sy: `${T}L 1, ${T + 75}O ${nen}, ${T + 110}G ${nen}, ${T + 240}G 1.015, ${T + 285}G 1, ${T + 325}O .975, ${T + 390}G 1`, sx: `${T}L 1, ${T + 75}O 1.02, ${T + 110}G 1.02, ${T + 240}G 1` },
    sau: { o: "2.25 4.75", up: "than", r },
    saud: { o: "2.258 5.247", up: "than", r },
  };
};
/** Dấu tích tròn bán kính 4 ở (4, 13.502), dùng chung cho wallet-check và wallet-2-check. */
const DIA = "M4 9.502a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M2.25 13.502L3.5 14.752L5.75 12.252";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
export const veTich = (c) => khoet(ranh, mang("dau", DIA, c), "t");
export const HO_TICH = den("dau", "M4 8.102a5.4 5.4 0 1 0 0 10.8a5.4 5.4 0 1 0 0-10.8");
export const MEP_TICH = "8.8938C9.2786 15.2496 9.5 14.4019 9.5 13.502C9.5 10.4693 7.0327 8.002 4 8.002C3.0994 8.002 2.2511 8.2239 1.5 8.6092V";
/** Con dấu nhấc chéo vào lòng ví, nét tích quất ra, rồi đóng xuống trúng lúc T. Dấu chạm mép trái 0: lúc động giữ lùi vào 0,12. */
export const dongDau = (T, dur) => ({
  dau: { o: "4 13.502", s: `130O .88, 150G .88, ${T - 90}O .98, ${T}F 1.02, ${T + 160}G .98, ${T + 290}G 1`, r: `130O -8, 150G -8, ${T - 90}O 9, ${T - 60}G 9, ${T}F -5, ${T + 160}G 1, ${T + 290}G 0`, tx: `2L .12, 150L .12, ${T - 90}O 1.1, ${T - 60}G 1.1, ${T}F .2, ${T + 160}G .12, ${dur - 1.7}L .12, ${dur - 0.9}L 0`, ty: `130O .35, 150G .35, ${T - 90}O -1, ${T - 60}G -1, ${T}F .3, ${T + 160}G -.1, ${T + 290}G 0` },
  tich: { o: "4 13.502", up: "dau", d: `130O .2, 150G .2, ${T - 90}O 0` },
});
const DUR = 880, T = 410;
export default {
  y: "Con dấu nhấc chéo lên, nét tích quất ra, đóng phập xuống góc ví làm thân ví nén lại, tấm sau bật hé quanh nếp gấp trái rồi khép phập",
  spec: spec(DUR, { ...dongDau(T, DUR), ...haMieng(T) }, { tron: true }),
  ve: vi({
    khung: [10.0009, 7.5016], mep: MEP_TICH, ho: HO_TICH, hoN: HO_TICH,
    nen: "M14.75 6.75H4.25c-1.105 0-2-.895-2-2v3.3676c.0324 .0863 .1692 .1198 .2551 .0953c.4756-.1357 .9763-.211 1.4949-.211c3.0327 0 5.5 2.4673 5.5 5.5c0 .5262-.0774 1.0338-.2169 1.5156c-.0226 .0782 .0188 .2324 .1443 .2324h5.3225c.552 0 1-.448 1-1v-6.5c0-.552-.448-1-1-1Z",
  }, veTich),
};
