import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M1.3333 5.6667C1.3333 3.644 2.9773 2 5 2H19C21.0227 2 22.6667 3.644 22.6667 5.6667V15C22.6667 17.0227 21.0227 18.6667 19 18.6667H13.0173L8.292 22.4467C8.1107 22.592 7.8893 22.6667 7.6667 22.6667C7.52 22.6667 7.372 22.6347 7.2333 22.568C6.8867 22.4013 6.6667 22.0507 6.6667 21.6667V18.6667H5C2.9773 18.6667 1.3333 17.0227 1.3333 15V5.6667Z";
/** Phản ứng chung của thân message-<dấu>: cả bong bóng lắc quanh mũi đuôi như con lật đật, bên trái chìm bên phải ngóc, rồi lắc trả qua bên kia một lần. Khác chat-bubble (bật ngửa rồi rơi về). t: lúc dấu chạm (ms), kéo dài 540 ms. tx giữ vai trái trong khung. */
export const lacThan = (t) => ({ o: "7.6667 21.6667", r: `${t}G 0, ${t + 150}O -6, ${t + 200}G -6, ${t + 380}G 3, ${t + 540}G 0`, tx: `${t}G 0, ${t + 150}O .48, ${t + 200}G .48, ${t + 380}G -.2, ${t + 540}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), nen (nền Outline Duo đã khoét sẵn), ho và hoD (lỗ quanh dấu ở bản tô, đi theo dấu), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. */
export const bongBong = ({ khung, nen, ho, hoD = ho, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho, mang("than", nen, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", THAN)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", THAN, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung, nền và lỗ cho dấu tròn bán kính 4 ở (14, 13). */
export const TRON = {
  khung: "M21.6667 9.5587V5.6667C21.6667 4.1947 20.4733 3 19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L10.5772 19.3377",
  nen: "M19 3H5C3.5267 3 2.3333 4.1947 2.3333 5.6667V15C2.3333 16.472 3.5267 17.6667 5 17.6667H7.6667V21.6667L11.5488 19.1027C11.4081 18.5359 11.3333 17.9432 11.3333 17.3333C11.3333 13.2832 14.6165 10 18.6667 10C18.7349 10 18.8029 10.0009 18.8707 10.0028C19.7283 10.0262 20.5491 10.1969 21.3088 10.4904C21.5047 10.5661 21.6667 10.3389 21.6667 10.1289V5.6667C21.6667 4.1947 20.4733 3 19 3Z",
  ho: den("dau", "M18.6667 10a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
};
const DIA = "M18.6667 12a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 17.3333L18 19L21 15.6667";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
// Mép phải dấu chạm 24: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, chạm bong bóng làm nó lắc quanh mũi đuôi như con lật đật rồi đứng yên",
  spec: spec(900, {
    dau: { o: "18.6667 17.3333", s: "150O .88, 190G .88, 400O 1.04, 460G 1.04, 640G .97, 780G 1", r: "150O -18, 190G -18, 400O 8, 460G 8, 640G -1, 780G 0", tx: "150O -.1333, 190G -.1333, 400O -.36, 460G -.36, 640G -.1333, 894L -.1333, 899L 0", ty: "150O .6667, 190G .6667, 400O -1, 460G -1, 640G .16, 780G 0" },
    tich: { o: "18.6667 17.3333", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    than: lacThan(240),
  }, { tron: true }),
  ve: bongBong({ ...TRON, phu: (c) => khoet(ranh, mang("dau", DIA, c), "t") }),
};
