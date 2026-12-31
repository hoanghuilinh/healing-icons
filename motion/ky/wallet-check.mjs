import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const tron = (x, r) => `M${x} ${14.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const SAU = "M3 6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H17C17.736 3.6667 18.3333 4.264 18.3333 5V5.6667";
/** Ví wallet-<dấu> (dấu ở góc dưới trái) ở bốn style. khung: [x đầu nét đáy, y đầu nét trái]; nen: nền nhạt Outline Duo của hình gốc;
 * mep: mép khuyết của thân ở hai bản tô, nối tiếp từ đáy "...H" lên cạnh trái "...V"; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết một chút (hoN cho nền Outline Duo khi dấu lấn vào lòng ví); khuy2: khuy bản Outline mang màu 2; dau(màu, style). */
export const vi = ({ khung: [a, b], nen, mep, ho, hoN, khuy2 }, dau) => {
  const KHUNG = `M${a} 20.3333H19.6667C20.4027 20.3333 21 19.736 21 19V10.3333C21 9.5973 20.4027 9 19.6667 9H5.6667C4.1933 9 3 7.8067 3 6.3333V${b}`;
  const nhat = mang("than", nen, 2, 'opacity=".3"');
  return {
    outline: net("sau", SAU) + net("than", KHUNG) + mang("than", tron(16.6667, 1.3333), khuy2 ? 2 : 1) + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + net("sau", SAU) + net("than", KHUNG) + mang("than", tron(16.6667, 1.3333)) + dau(1, "outline-duo"),
    fill: mang("sau", "M3 7.3333C2.448 7.3333 2 6.8853 2 6.3333C2 4.3107 3.644 2.6667 5.6667 2.6667H17C18.2867 2.6667 19.3333 3.7133 19.3333 5V5.6667C19.3333 6.2187 18.8853 6.6667 18.3333 6.6667C17.7813 6.6667 17.3333 6.2187 17.3333 5.6667V5C17.3333 4.816 17.184 4.6667 17 4.6667H5.6667C4.748 4.6667 4 5.4147 4 6.3333C4 6.8853 3.552 7.3333 3 7.3333Z") + khoet(den("than", tron(17.3333, 1.3333)) + ho, mang("than", `M5.6667 8H19.6667C20.9533 8 22 9.0467 22 10.3333V19C22 20.2867 20.9533 21.3333 19.6667 21.3333H${mep}6.3333C2 5.7813 2.448 5.3333 3 5.3333C3.552 5.3333 4 5.7813 4 6.3333C4 7.252 4.748 8 5.6667 8Z`)) + dau(2, "fill"),
    "fill-duo": khoet(ho, mo(0.4, mang("saud", "M2 6.996V6.3333C2 4.3077 3.6411 2.6667 5.6667 2.6667H17C18.2883 2.6667 19.3333 3.7117 19.3333 5V5.9965L5.0208 5.9966C4.4685 5.9966 4.0208 6.4443 4.0208 6.9966A1.0107 1.0107 0 0 1 2 6.996z", 2), mang("than", `M4.0208 6.9966C4.0208 7.5489 4.4685 7.9966 5.0208 7.9966L19.6667 8C20.9549 8 22 9.0451 22 10.3333V19C22 20.2883 20.9549 21.3333 19.6667 21.3333H${mep}6.996A1.0107 1.0107 0 0 1 4.0208 6.9966z`, 2))) + mang("than", tron(17, 1.6667)) + dau(1, "fill-duo"),
  };
};
/** Ví bị dấu đóng trúng lúc T: thân nén (đáy co lên, đầu nét trái gần như đứng yên để không chạm dấu), tấm sau bật hé `mo_` độ quanh nếp gấp trái, trễ hơn một chút, rồi khép phập xuống. Dài 390 ms. */
export const haMieng = (T, { mo_ = 9, nen = 0.93 } = {}) => {
  const r = `${T + 20}L 0, ${T + 130}O ${-mo_}, ${T + 165}G ${-mo_ + 0.4}, ${T + 285}F 0, ${T + 335}O -1.2, ${T + 390}G 0`;
  return {
    than: { o: "12 10.6667", sy: `${T}L 1, ${T + 75}O ${nen}, ${T + 110}G ${nen}, ${T + 240}G 1.015, ${T + 285}G 1, ${T + 325}O .975, ${T + 390}G 1`, sx: `${T}L 1, ${T + 75}O 1.02, ${T + 110}G 1.02, ${T + 240}G 1` },
    sau: { o: "3 6.3333", up: "than", r },
    saud: { o: "3.0107 6.996", up: "than", r },
  };
};
/** Dấu tích tròn bán kính 4 ở (4, 13.502), dùng chung cho wallet-check và wallet-2-check. */
const DIA = "M5.3333 12.6693a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M3 18.0027L4.6667 19.6693L7.6667 16.336";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
export const veTich = (c) => khoet(ranh, mang("dau", DIA, c), "t");
export const HO_TICH = den("dau", "M5.3333 10.8027a7.2 7.2 0 1 0 0 14.4a7.2 7.2 0 1 0 0-14.4");
export const MEP_TICH = "11.8584C12.3715 20.3328 12.6667 19.2025 12.6667 18.0027C12.6667 13.9591 9.3769 10.6693 5.3333 10.6693C4.1325 10.6693 3.0015 10.9652 2 11.4789V";
/** Con dấu nhấc chéo vào lòng ví, nét tích quất ra, rồi đóng xuống trúng lúc T. Dấu chạm mép trái 0: lúc động giữ lùi vào 0,12. */
export const dongDau = (T, dur) => ({
  dau: { o: "5.3333 18.0027", s: `130O .88, 150G .88, ${T - 90}O .97, ${T}F 1.02, ${T + 160}G .98, ${T + 290}G 1`, r: `130O -8, 150G -8, ${T - 90}O 9, ${T - 60}G 9, ${T}F -5, ${T + 160}G 1, ${T + 290}G 0`, tx: `2L .16, 150L .16, ${T - 90}O 1.3333, ${T - 60}G 1.3333, ${T}F .2667, ${T + 160}G .16, ${dur - 1.7}L .16, ${dur - 0.9}L 0`, ty: `130O .4667, 150G .4667, ${T - 90}O -1.3333, ${T - 60}G -1.3333, ${T}F .4, ${T + 160}G -.1333, ${T + 290}G 0` },
  tich: { o: "5.3333 18.0027", up: "dau", d: `130O .2, 150G .2, ${T - 90}O 0` },
});
const DUR = 880, T = 410;
export default {
  y: "Con dấu nhấc chéo lên, nét tích quất ra, đóng phập xuống góc ví làm thân ví nén lại, tấm sau bật hé quanh nếp gấp trái rồi khép phập",
  spec: spec(DUR, { ...dongDau(T, DUR), ...haMieng(T) }, { tron: true }),
  ve: vi({
    khung: [13.3345, 10.0021], mep: MEP_TICH, ho: HO_TICH, hoN: HO_TICH,
    nen: "M19.6667 9H5.6667c-1.4733 0-2.6667-1.1933-2.6667-2.6667v4.4901c.0432 .1151 .2256 .1597 .3401 .1271c.6341-.1809 1.3017-.2813 1.9932-.2813c4.0436 0 7.3333 3.2897 7.3333 7.3333c0 .7016-.1032 1.3784-.2892 2.0208c-.0301 .1043 .0251 .3099 .1924 .3099h7.0967c.736 0 1.3333-.5973 1.3333-1.3333v-8.6667c0-.736-.5973-1.3333-1.3333-1.3333Z",
  }, veTich),
};
