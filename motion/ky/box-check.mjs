import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const NT = "M4 8.3787L5.932 4.4827C6.3827 3.5747 7.308 3 8.3213 3H12", NP = "M20 8.38L18.068 4.4827C17.6173 3.5747 16.692 3 15.6787 3H12";
const NTT = "M11 2H8.3213C6.9187 2 5.66 2.7813 5.036 4.0387L4.572 4.976C5.1293 4.792 5.7147 4.668 6.3333 4.668H11V2Z", NPT = "M18.964 4.0373C18.34 2.7813 17.0813 2 15.6787 2H13V4.6667H17.6667C18.2853 4.6667 18.8707 4.7907 19.4293 4.9747L18.964 4.0373Z";
const NTD = "M12 6H6.3333C4.96 6 3.7635 6.7546 3.1353 7.8716L5.0361 4.0384C5.6553 2.7908 6.9275 2 8.3213 2H12Z", NPD = "M12 6H17.6667C19.0361 6 20.2297 6.7503 20.8593 7.8621L18.9637 4.0381C18.3445 2.7905 17.0725 2 15.6787 2H12Z";
/** Hộp nhìn thẳng và dấu ở bốn style (họ box-*). "than" là mặt trước, "nt" và "np" là hai cánh nắp trái, phải (bản lề ở hai góc dưới của nắp, khép lại thì gặp nhau ở x = 9), "bang" là băng dính (ở Fill là khe khoét), "giua" là miếng lót chỗ hai cánh gặp nhau ở Fill Duo, chỉ có lúc nắp khép.
 * khung: nét mặt trước (hở chỗ dấu); nen: nền Outline Duo đã khuyết sẵn; to: mặt trước Fill, KHÔNG có khe băng dính; toD: mặt trước Fill Duo; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,2; dau(màu, style). */
export const hopThang = ({ khung, nen, to, toD, ho }, dau) => ({
  outline: net("bang", "M12 11V3", 2) + net("nt", NT) + net("np", NP) + net("than", khung) + dau(2, "outline"),
  "outline-duo": mang("than", nen, 2, 'opacity=".3"') + net("bang", "M12 11V3") + net("nt", NT) + net("np", NP) + net("than", khung) + dau(1, "outline-duo"),
  fill: mang("nt", NTT, 2) + mang("np", NPT, 2) + khoet(netDen("bang", "M12 10.3333V2.3333") + ho, mang("than", to), "h") + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("than", toD, 2, 'opacity=".4"'), "h") + mang("nt", NTD) + mang("np", NPD) + mang("giua", "M10.6667 2.3333H13.3333V5.6667H10.6667Z") + net("bang", "M12 9.6667V4.6667") + dau(1, "fill-duo"),
});
/** Hộp bị dấu hích lúc T: mặt trước lún xuống và xô sang trái `xo`, hơi ép ra làm hai cánh nắp bật hé lên `mo` độ quanh hai góc, băng dính tuột khỏi chỗ hai cánh gặp nhau; nắp sập lại lúc T + 330 thì hộp lún khẽ, băng dính vỗ xuống trễ. */
export const batNap = (T, { lun = .965, xo = -1.0667, mo = 14 } = {}) => {
  const m = T + 50, a = m + 110, g = a + 50, d = g + 120, canh = (o, r) => ({ o, up: "than", r: `${m}L 0, ${a}O ${r}, ${g}G ${r}, ${d}F 0` });
  return {
    than: { o: "12 21.3333", sy: `${T}L 1, ${T + 115}G ${lun}, ${T + 150}G ${lun}, ${d - 10}G 1, ${d + 60}O .965, ${d + 170}G 1`, tx: `${T}L 0, ${T + 115}G ${xo}, ${T + 150}G ${xo}, ${d + 30}G .1333, ${d + 150}G 0` },
    nt: canh("4 8.3787", -mo), np: canh("20 8.3787", mo),
    bang: { o: "12 6.6667", up: "than", d: `${m - 10}L 0, ${a - 25}O .32, ${g}L .32, ${d - 5}F 0`, ty: `${d}L 0, ${d + 65}O 1, ${d + 145}G -.16, ${d + 200}G 0` },
    giua: { o: "12 4", up: "than", ty: `${T}L .0013, ${d}L .0013`, op: `0L 1, ${m}L 1, ${m + 1}L 0, ${d - 1}L 0, ${d}L 1` },
  };
};
/** Mặt trước khuyết cho dấu tròn bán kính 4 ở (14, 14): dùng cho check, clock (và heart, lock nếu trùng). */
export const TRON = {
  khung: "M20.3333 10.5013V9.6667C20.3333 8.1947 19.14 7 17.6667 7H6.3333C4.86 7 3.6667 8.1947 3.6667 9.6667V17.6667C3.6667 19.1387 4.86 20.3333 6.3333 20.3333H10.5013",
  nen: "M6.3333 7H17.6667C19.1395 7 20.3333 8.1939 20.3333 9.6667C20.3333 9.9402 20.5449 11.561 20.0923 11.4718C19.6311 11.381 19.1544 11.3333 18.6667 11.3333C14.6165 11.3333 11.3333 14.6165 11.3333 18.6667C11.3333 19.1608 11.3822 19.6435 11.4754 20.1103C11.5453 20.4607 6.8899 20.3333 6.3333 20.3333C4.8606 20.3333 3.6667 19.1395 3.6667 17.6667V9.6667C3.6667 8.1939 4.8606 7 6.3333 7Z",
  to: "M11.8373 21.332C11.5147 20.5053 11.3373 19.6067 11.3373 18.6667C11.3373 14.6213 14.624 11.3333 18.6707 11.3333C19.6093 11.3333 20.508 11.5107 21.3333 11.8333V10.332C21.3333 8.3093 19.6893 6.6653 17.6667 6.6653H6.3333C4.3107 6.6653 2.6667 8.3093 2.6667 10.332V17.6653C2.6667 19.688 4.3107 21.332 6.3333 21.332H11.8373Z",
  toD: "M6.3333 6C4.3076 6 2.6667 7.6417 2.6667 9.6667V17.6667C2.6667 19.6916 4.3076 21.3333 6.3333 21.3333H11.8345C11.511 20.5065 11.3333 19.6071 11.3333 18.6667C11.3333 14.6215 14.6205 11.3333 18.6667 11.3333C19.6072 11.3333 20.5067 11.511 21.3333 11.8345V9.6667C21.3333 7.6417 19.6924 6 17.6667 6H6.3333Z",
  ho: den("dau", "M18.6667 11.6a7.0666 7.0666 0 1 0 0 14.1333a7.0666 7.0666 0 1 0 0-14.1333"),
};
export const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667";

const TICH = "M16.3333 18.6667L18 20.3333L21 17";
// Dấu chạm mép 24 cả phải lẫn dưới: quá đà bằng xoay và nhấc, không phình to, như box-2-check. Giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích thùng lún xuống làm hai cánh nắp bật hé, nắp sập lại và băng dính vỗ xuống trễ",
  spec: spec(900, {
    dau: { o: "18.6667 18.6667", s: "150O .84, 190G .84, 400O .945, 460G .945, 640G .98, 780G 1", r: "150O -20, 190G -20, 400O 10, 460G 10, 640G -1, 780G 0", tx: "2L -.16, 898.6L -.16, 899.3L 0", ty: "2L -.16, 150O .6, 190G .6, 400O -.4, 460G -.4, 640G -.16, 898.6L -.16, 899.3L 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...batNap(240),
  }, { tron: true }),
  ve: hopThang(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t")),
};
