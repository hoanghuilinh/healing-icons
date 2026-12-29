import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M1 4.25C1 2.733 2.233 1.5 3.75 1.5H14.25C15.767 1.5 17 2.733 17 4.25V11.25C17 12.767 15.767 14 14.25 14H9.763L6.219 16.835C6.083 16.944 5.917 17 5.75 17C5.64 17 5.529 16.976 5.425 16.926C5.165 16.801 5 16.538 5 16.25V14H3.75C2.233 14 1 12.767 1 11.25V4.25Z";
/** Phản ứng chung của thân message-<dấu>: cả bong bóng lắc quanh mũi đuôi như con lật đật, bên trái chìm bên phải ngóc, rồi lắc trả qua bên kia một lần. Khác chat-bubble (bật ngửa rồi rơi về). t: lúc dấu chạm (ms), kéo dài 540 ms. tx giữ vai trái trong khung. */
export const lacThan = (t) => ({ o: "5.75 16.25", r: `${t}G 0, ${t + 150}O -6, ${t + 200}G -6, ${t + 380}G 3, ${t + 540}G 0`, tx: `${t}G 0, ${t + 150}O .36, ${t + 200}G .36, ${t + 380}G -.15, ${t + 540}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), nen (nền Outline Duo đã khoét sẵn), ho và hoD (lỗ quanh dấu ở bản tô, đi theo dấu), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. */
export const bongBong = ({ khung, nen, ho, hoD = ho, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho, mang("than", nen, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", THAN)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", THAN, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung, nền và lỗ cho dấu tròn bán kính 4 ở (14, 13). */
export const TRON = {
  khung: "M16.25 7.16901V4.25C16.25 3.146 15.355 2.25 14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L7.9329 14.5033",
  nen: "M14.25 2.25H3.75C2.645 2.25 1.75 3.146 1.75 4.25V11.25C1.75 12.354 2.645 13.25 3.75 13.25H5.75V16.25L8.66162 14.327C8.55604 13.9019 8.5 13.4574 8.5 13C8.5 9.96243 10.9624 7.5 14 7.5C14.0512 7.5 14.1022 7.5007 14.153 7.50209C14.7962 7.51965 15.4118 7.64764 15.9816 7.86777C16.1285 7.92454 16.25 7.75421 16.25 7.59669V4.25C16.25 3.146 15.355 2.25 14.25 2.25Z",
  ho: den("dau", "M14 7.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11"),
};
const DIA = "M14 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 13L13.5 14.25L15.75 11.75";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Mép phải dấu chạm 18: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, chạm bong bóng làm nó lắc quanh mũi đuôi như con lật đật rồi đứng yên",
  spec: spec(900, {
    dau: { o: "14 13", s: "150O .88, 190G .88, 400O 1.04, 460G 1.04, 640G .97, 780G 1", r: "150O -18, 190G -18, 400O 8, 460G 8, 640G -1, 780G 0", tx: "150O -.1, 190G -.1, 400O -.27, 460G -.27, 640G -.1, 894L -.1, 899L 0", ty: "150O .5, 190G .5, 400O -.75, 460G -.75, 640G .12, 780G 0" },
    tich: { o: "14 13", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    than: lacThan(240),
  }, { tron: true }),
  ve: bongBong({ ...TRON, phu: (c) => khoet(ranh, mang("dau", DIA, c), "t") }),
};
