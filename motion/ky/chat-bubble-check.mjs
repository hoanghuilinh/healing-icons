import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M1.5 4.75C1.5 3.231 2.731 2 4.25 2H13.75C15.269 2 16.5 3.231 16.5 4.75V11.25C16.5 12.769 15.269 14 13.75 14H6.26309L2.71852 16.8357C2.49339 17.0158 2.18496 17.0509 1.92511 16.926C1.66526 16.8011 1.5 16.5383 1.5 16.25V4.75Z";
/** Phản ứng chung của thân chat-bubble-<dấu>: dấu hích từ góc dưới phải, cả bong bóng bật ngửa 6 độ quanh đỉnh đuôi, quá một chút rồi yên. t: lúc dấu bắt đầu đẩy tới (ms). Bật ngửa (không chúi) vì chúi thì hai đầu nét chạm dấu. */
export const batThan = (t) => ({ o: "2.25 16.25", r: `${t}G 0, ${t + 140}O -6, ${t + 210}G -6, ${t + 350}G 1, ${t + 470}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), nen (nền Outline Duo đã khoét sẵn), ho và hoD (lỗ quanh dấu, đi theo dấu, bản Fill và Fill Duo), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. */
export const bongBong = ({ khung, nen, ho, hoD = ho, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho, mang("than", nen, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", THAN)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", THAN, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung và nền cho dấu tròn bán kính 4 ở (14, 13). */
export const TRON = {
  khung: "M15.75 7.0006V4.75C15.75 3.646 14.855 2.75 13.75 2.75H4.25C3.145 2.75 2.25 3.646 2.25 4.75V16.25L6 13.25H7.7552",
  nen: "M4.25 2.75H13.75C14.855 2.75 15.75 3.645 15.75 4.75V7.39159C15.75 7.53959 15.6857 7.76173 15.5437 7.72018C15.0538 7.57687 14.5358 7.5 14 7.5C10.9654 7.5 8.5 9.96609 8.5 13C8.5 13.0838 8.50188 13.1671 8.5056 13.25H6L2.25 16.25V4.75C2.25 3.645 3.145 2.75 4.25 2.75Z",
};
const DIA = "M14 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 13L13.5 14.25L15.75 11.75", DIAD = "M13.5 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICHD = "M11.75 12L13 13.25L15.25 10.75";
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const DAU = { s: "150O .88, 190G .88, 400O 1.08, 460G 1.08, 640G .97, 780G 1", r: "150O -18, 190G -18, 400O 8, 460G 8, 640G -1, 780G 0", tx: "150O -.1, 190G -.1, 400O -.42, 460G -.42, 640G -.1, 894L -.1, 899L 0", ty: "150O .55, 190G .55, 400O -.6, 460G -.6, 640G .12, 780G 0" };
const NETT = "150O .36, 190G .36, 420G 0";
// Dấu ở Fill Duo nằm lệch lên trái nên có tâm riêng. Mép phải dấu chạm 18: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(900, {
    dau: { o: "14 13", ...DAU }, tich: { o: "14 13", up: "dau", d: NETT },
    dauD: { o: "13.5 12", ...DAU }, tichD: { o: "13.5 12", up: "dauD", d: NETT },
    than: batThan(240),
  }, { tron: true }),
  ve: bongBong({
    ...TRON,
    ho: den("dau", "M14 7.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"), hoD: den("dauD", "M13.5 6.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
    phu: (c) => khoet(ranh("tich", TICH), mang("dau", DIA, c), "t"),
    phutD: (c) => khoet(ranh("tichD", TICHD), mang("dauD", DIAD, c), "t"),
  }),
};
