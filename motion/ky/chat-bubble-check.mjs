import { spec, net, mang, khoet, den } from "./_dung.mjs";
const THAN = "M2 6.3333C2 4.308 3.6413 2.6667 5.6667 2.6667H18.3333C20.3587 2.6667 22 4.308 22 6.3333V15C22 17.0253 20.3587 18.6667 18.3333 18.6667H8.3508L3.6247 22.4476C3.3245 22.6877 2.9133 22.7345 2.5668 22.568C2.2203 22.4015 2 22.0511 2 21.6667V6.3333Z";
/** Phản ứng chung của thân chat-bubble-<dấu>: dấu hích từ góc dưới phải, cả bong bóng bật ngửa 6 độ quanh đỉnh đuôi, quá một chút rồi yên. t: lúc dấu bắt đầu đẩy tới (ms). Bật ngửa (không chúi) vì chúi thì hai đầu nét chạm dấu. */
export const batThan = (t) => ({ o: "3 21.6667", r: `${t}G 0, ${t + 140}O -6, ${t + 210}G -6, ${t + 350}G 1, ${t + 470}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), nen (nền Outline Duo đã khoét sẵn), ho và hoD (lỗ quanh dấu, đi theo dấu, bản Fill và Fill Duo), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. */
export const bongBong = ({ khung, nen, ho, hoD = ho, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho, mang("than", nen, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", THAN)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", THAN, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung và nền cho dấu tròn bán kính 4 ở (14, 13). */
export const TRON = {
  khung: "M21 9.3341V6.3333C21 4.8613 19.8067 3.6667 18.3333 3.6667H5.6667C4.1933 3.6667 3 4.8613 3 6.3333V21.6667L8 17.6667H10.3403",
  nen: "M5.6667 3.6667H18.3333C19.8067 3.6667 21 4.86 21 6.3333V9.8555C21 10.0528 20.9143 10.349 20.7249 10.2936C20.0717 10.1025 19.3811 10 18.6667 10C14.6205 10 11.3333 13.2881 11.3333 17.3333C11.3333 17.4451 11.3358 17.5561 11.3408 17.6667H8L3 21.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667Z",
};
const DIA = "M18.6667 12a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 17.3333L18 19L21 15.6667", DIAD = "M18 10.6667a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICHD = "M15.6667 16L17.3333 17.6667L20.3333 14.3333";
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const DAU = { s: "150O .88, 190G .88, 400O 1.08, 460G 1.08, 640G .97, 780G 1", r: "150O -18, 190G -18, 400O 8, 460G 8, 640G -1, 780G 0", tx: "150O -.1333, 190G -.1333, 400O -.56, 460G -.56, 640G -.1333, 894L -.1333, 899L 0", ty: "150O .7333, 190G .7333, 400O -.8, 460G -.8, 640G .16, 780G 0" };
const NETT = "150O .2, 190G .2, 400G 0";
// Dấu ở Fill Duo nằm lệch lên trái nên có tâm riêng. Mép phải dấu chạm 24: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích bong bóng bật ngửa quanh đỉnh đuôi rồi rơi về",
  spec: spec(900, {
    dau: { o: "18.6667 17.3333", ...DAU }, tich: { o: "18.6667 17.3333", up: "dau", d: NETT },
    dauD: { o: "18 16", ...DAU }, tichD: { o: "18 16", up: "dauD", d: NETT },
    than: batThan(240),
  }, { tron: true }),
  ve: bongBong({
    ...TRON,
    ho: den("dau", "M18.6667 10a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"), hoD: den("dauD", "M18 8.6667a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667"),
    phu: (c) => khoet(ranh("tich", TICH), mang("dau", DIA, c), "t"),
    phutD: (c) => khoet(ranh("tichD", TICHD), mang("dauD", DIAD, c), "t"),
  }),
};
