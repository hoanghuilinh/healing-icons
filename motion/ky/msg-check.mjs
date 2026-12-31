import { spec, net, mang, khoet, den } from "./_dung.mjs";
const BONG = "M12,2.3333C6.6613,2.3333,2.3333,6.6613,2.3333,12c0,1.7587,.4773,3.4027,1.2973,4.8227,.5733,1.0747-.0707,3.616-1.2973,4.844,1.6667,.0907,3.8627-.6627,4.844-1.2973,.652,.376,1.6853,.8747,3.0387,1.1307,.5773,.1093,1.1747,.1667,1.784,.1667,5.3387,0,9.6667-4.328,9.6667-9.6667S17.3387,2.3333,12,2.3333Z";
const KHOI = "M12,1.3333C6.1187,1.3333,1.3333,6.1187,1.3333,12c0,1.8613,.4947,3.7013,1.416,5.2947,.3173,.5947-.1267,2.6693-1.1227,3.6653-.2787,.2787-.368,.696-.2267,1.064,.1413,.368,.4867,.62,.88,.6413,.1053,.0053,.2133,.008,.3213,.008,1.5267,0,3.38-.5427,4.5867-1.1613,.9,.4573,1.8533,.7827,2.8413,.9707,.6453,.1227,1.3093,.184,1.9707,.184,5.8813,0,10.6667-4.7853,10.6667-10.6667S17.8813,1.3333,12,1.3333Z";
const KHOID = "M12 1.3333C6.1091 1.3333 1.3334 6.1091 1.3334 12C1.3334 13.9341 1.8566 15.7424 2.7532 17.3027C2.7906 17.3791 2.8415 17.5563 2.8424 17.8629C2.8432 18.1691 2.7936 18.5385 2.6899 18.9329C2.4777 19.7403 2.0791 20.5063 1.6259 20.96C1.3471 21.2391 1.2584 21.656 1.3995 22.0244C1.5406 22.3928 1.8851 22.6437 2.279 22.6652C3.2655 22.7188 4.3509 22.5243 5.292 22.2501C5.9829 22.0488 6.648 21.7895 7.1891 21.5127C7.8931 21.8701 8.8513 22.2596 10.03 22.4825C10.6684 22.6035 11.328 22.6667 12 22.6667C17.8909 22.6667 22.6667 17.8909 22.6667 12C22.6667 6.1091 17.8909 1.3333 12 1.3333Z";
/** Phản ứng chung của thân msg-<dấu>: bong bóng tròn bị hích từ góc dưới phải nên lăn ngược chiều kim đồng hồ quanh tâm, đuôi quất xuống, rồi lăn trả qua bên kia một lần. Khác chat-bubble (bật ngửa) và message (lắc quanh mũi đuôi). Lăn chiều này đầu nét trên lùi xa dấu; đầu nét dưới tới gần nên dấu phải nhấc lên cùng lúc. t: lúc dấu chạm (ms), kéo dài 540 ms. */
export const lanThan = (t) => ({ o: "12 12", r: `${t}G 0, ${t + 150}O -8, ${t + 200}G -8, ${t + 380}G 4, ${t + 540}G 0`, tx: `${t}G 0, ${t + 150}O -.2667, ${t + 200}G -.2667, ${t + 380}G .2, ${t + 540}G 0`, ty: `${t}G 0, ${t + 150}O -.2, ${t + 200}G -.2, ${t + 380}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), ho và hoD (lỗ quanh dấu, đi theo dấu, bản Fill và Fill Duo), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. Nền là bong bóng trọn, lỗ khoét lúc chạy nên lăn không lòi mép. giu: lỗ hẹp hơn chút, đi theo thân, để nền nhạt Outline Duo không lòi khỏi đầu nét lúc dấu thu nhỏ. */
export const bongTron = ({ khung = KHUNG, ho = HO, hoD = ho, giu = GIU, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho + giu, mang("than", BONG, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", KHOI)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", KHOID, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung và lỗ cho dấu tròn bán kính 4 ở (14, 14). */
const KHUNG = "M21.5884 10.8621C21.0255 6.0605 16.9535 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.4292 21.5404 10.6457 21.5715 10.8647 21.5951";
const HO = den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
const GIU = den("than", "M18.6667 11.4a7.2666 7.2666 0 1 0 0 14.5333a7.2666 7.2666 0 1 0 0-14.5333");
export const DIA = "M18.6667 13.3333a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M16.3333 18.6667L18 20.3333L21 17"/>`;
// Dấu chạm cả mép phải và đáy 24: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 ở cả hai chiều tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích bong bóng tròn lăn quanh tâm làm đuôi quất theo, lăn trả một lần rồi yên",
  spec: spec(900, {
    dau: { o: "18.6667 18.6667", s: "150O .86, 190G .86, 400O 1.02, 440G 1.02, 600G .96, 760G 1", r: "150O -18, 190G -18, 400O 8, 440G 8, 600G -1, 760G 0", tx: "2L -.1333, 150L -.1333, 190G -.1333, 400O -.2667, 440G -.2667, 600G -.1733, 898L -.1733, 899L 0", ty: "2L -.1333, 150O .4667, 190G .4667, 400O -1.6667, 440G -1.6667, 600G -.08, 760G -.1733, 898L -.1733, 899L 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    than: lanThan(230),
  }, { tron: true }),
  ve: bongTron({ phu: (c) => khoet(ranh, mang("dau", DIA, c), "t") }),
};
