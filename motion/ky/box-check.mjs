import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const NT = "M3 6.284L4.449 3.362C4.787 2.681 5.481 2.25 6.241 2.25H9", NP = "M15 6.285L13.551 3.362C13.213 2.681 12.519 2.25 11.759 2.25H9";
const NTT = "M8.25 1.5H6.241C5.189 1.5 4.245 2.086 3.777 3.029L3.429 3.732C3.847 3.594 4.286 3.501 4.75 3.501H8.25V1.5Z", NPT = "M14.223 3.028C13.755 2.086 12.811 1.5 11.759 1.5H9.75V3.5H13.25C13.714 3.5 14.153 3.593 14.572 3.731L14.223 3.028Z";
const NTD = "M9 4.5H4.75C3.71997 4.5 2.82259 5.06594 2.35144 5.9037L3.77709 3.0288C4.24151 2.09309 5.19561 1.5 6.241 1.5H9Z", NPD = "M9 4.5H13.25C14.2771 4.5 15.1723 5.06272 15.6445 5.89654L14.2228 3.02856C13.7584 2.09285 12.8044 1.5 11.759 1.5H9Z";
/** Hộp nhìn thẳng và dấu ở bốn style (họ box-*). "than" là mặt trước, "nt" và "np" là hai cánh nắp trái, phải (bản lề ở hai góc dưới của nắp, khép lại thì gặp nhau ở x = 9), "bang" là băng dính (ở Fill là khe khoét), "giua" là miếng lót chỗ hai cánh gặp nhau ở Fill Duo, chỉ có lúc nắp khép.
 * khung: nét mặt trước (hở chỗ dấu); nen: nền Outline Duo đã khuyết sẵn; to: mặt trước Fill, KHÔNG có khe băng dính; toD: mặt trước Fill Duo; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,2; dau(màu, style). */
export const hopThang = ({ khung, nen, to, toD, ho }, dau) => ({
  outline: net("bang", "M9 8.25V2.25", 2) + net("nt", NT) + net("np", NP) + net("than", khung) + dau(2, "outline"),
  "outline-duo": mang("than", nen, 2, 'opacity=".3"') + net("bang", "M9 8.25V2.25") + net("nt", NT) + net("np", NP) + net("than", khung) + dau(1, "outline-duo"),
  fill: mang("nt", NTT, 2) + mang("np", NPT, 2) + khoet(netDen("bang", "M9 7.75V1.75") + ho, mang("than", to), "h") + dau(2, "fill"),
  "fill-duo": khoet(ho, mang("than", toD, 2, 'opacity=".4"'), "h") + mang("nt", NTD) + mang("np", NPD) + mang("giua", "M8 1.75H10V4.25H8Z") + net("bang", "M9 7.25V3.5") + dau(1, "fill-duo"),
});
/** Hộp bị dấu hích lúc T: mặt trước lún xuống và xô sang trái `xo`, hơi ép ra làm hai cánh nắp bật hé lên `mo` độ quanh hai góc, băng dính tuột khỏi chỗ hai cánh gặp nhau; nắp sập lại lúc T + 330 thì hộp lún khẽ, băng dính vỗ xuống trễ. */
export const batNap = (T, { lun = .965, xo = -.8, mo = 14 } = {}) => {
  const m = T + 50, a = m + 110, g = a + 50, d = g + 120, canh = (o, r) => ({ o, up: "than", r: `${m}L 0, ${a}O ${r}, ${g}G ${r}, ${d}F 0` });
  return {
    than: { o: "9 16", sy: `${T}L 1, ${T + 115}G ${lun}, ${T + 150}G ${lun}, ${d - 10}G 1, ${d + 60}O .965, ${d + 170}G 1`, tx: `${T}L 0, ${T + 115}G ${xo}, ${T + 150}G ${xo}, ${d + 30}G .1, ${d + 150}G 0` },
    nt: canh("3 6.284", -mo), np: canh("15 6.284", mo),
    bang: { o: "9 5", up: "than", d: `${m - 10}L 0, ${a - 25}O .32, ${g}L .32, ${d - 5}F 0`, ty: `${d}L 0, ${d + 65}O .75, ${d + 145}G -.12, ${d + 200}G 0` },
    giua: { o: "9 3", up: "than", ty: `${T}L .001, ${d}L .001`, op: `0L 1, ${m}L 1, ${m + 1}L 0, ${d - 1}L 0, ${d}L 1` },
  };
};
/** Mặt trước khuyết cho dấu tròn bán kính 4 ở (14, 14): dùng cho check, clock (và heart, lock nếu trùng). */
export const TRON = {
  khung: "M15.25 7.876V7.25C15.25 6.146 14.355 5.25 13.25 5.25H4.75C3.645 5.25 2.75 6.146 2.75 7.25V13.25C2.75 14.354 3.645 15.25 4.75 15.25H7.876",
  nen: "M4.75 5.25H13.25C14.3546 5.25 15.25 6.14543 15.25 7.25C15.25 7.45517 15.4087 8.67075 15.0692 8.60385C14.7233 8.53572 14.3658 8.5 14 8.5C10.9624 8.5 8.5 10.9624 8.5 14C8.5 14.3706 8.53666 14.7326 8.60654 15.0827C8.65901 15.3455 5.16745 15.25 4.75 15.25C3.64543 15.25 2.75 14.3546 2.75 13.25V7.25C2.75 6.14543 3.64543 5.25 4.75 5.25Z",
  to: "M8.878 15.999C8.636 15.379 8.503 14.705 8.503 14C8.503 10.966 10.968 8.5 14.003 8.5C14.707 8.5 15.381 8.633 16 8.875V7.749C16 6.232 14.767 4.999 13.25 4.999H4.75C3.233 4.999 2 6.232 2 7.749V13.249C2 14.766 3.233 15.999 4.75 15.999H8.878Z",
  toD: "M4.75 4.5C3.23069 4.5 2 5.73128 2 7.25V13.25C2 14.7687 3.23069 16 4.75 16H8.87589C8.63324 15.3799 8.5 14.7053 8.5 14C8.5 10.9661 10.9654 8.5 14 8.5C14.7054 8.5 15.38 8.63323 16 8.87586V7.25C16 5.73128 14.7693 4.5 13.25 4.5H4.75Z",
  ho: den("dau", "M14 8.7a5.3 5.3 0 1 0 0 10.6a5.3 5.3 0 1 0 0-10.6"),
};
export const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8";

const TICH = "M12.25 14L13.5 15.25L15.75 12.75";
// Dấu chạm mép 18 cả phải lẫn dưới: quá đà bằng xoay và nhấc, không phình to, như box-2-check. Giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích thùng lún xuống làm hai cánh nắp bật hé, nắp sập lại và băng dính vỗ xuống trễ",
  spec: spec(900, {
    dau: { o: "14 14", s: "150O .84, 190G .84, 400O .945, 460G .945, 640G .98, 780G 1", r: "150O -20, 190G -20, 400O 10, 460G 10, 640G -1, 780G 0", tx: "2L -.12, 898.6L -.12, 899.3L 0", ty: "2L -.12, 150O .45, 190G .45, 400O -.42, 460G -.42, 640G -.12, 898.6L -.12, 899.3L 0" },
    tich: { o: "14 14", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...batNap(240),
  }, { tron: true }),
  ve: hopThang(TRON, (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t")),
};
