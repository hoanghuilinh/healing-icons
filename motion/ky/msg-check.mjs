import { spec, net, mang, khoet, den } from "./_dung.mjs";
const BONG = "M9,1.75C4.996,1.75,1.75,4.996,1.75,9c0,1.319,.358,2.552,.973,3.617,.43,.806-.053,2.712-.973,3.633,1.25,.068,2.897-.497,3.633-.973,.489,.282,1.264,.656,2.279,.848,.433,.082,.881,.125,1.338,.125,4.004,0,7.25-3.246,7.25-7.25S13.004,1.75,9,1.75Z";
const KHOI = "M9,1C4.589,1,1,4.589,1,9c0,1.396,.371,2.776,1.062,3.971,.238,.446-.095,2.002-.842,2.749-.209,.209-.276,.522-.17,.798,.106,.276,.365,.465,.66,.481,.079,.004,.16,.006,.241,.006,1.145,0,2.535-.407,3.44-.871,.675,.343,1.39,.587,2.131,.728,.484,.092,.982,.138,1.478,.138,4.411,0,8-3.589,8-8S13.411,1,9,1Z";
const KHOID = "M9.00002 1C4.58181 1 1.00002 4.58179 1.00002 9C1.00002 10.4506 1.39246 11.8068 2.06488 12.977C2.09295 13.0343 2.13116 13.1672 2.13177 13.3972C2.13238 13.6268 2.09518 13.9039 2.01741 14.1997C1.85824 14.8052 1.55932 15.3797 1.2194 15.72C1.01031 15.9293 0.943812 16.242 1.04964 16.5183C1.15547 16.7946 1.41385 16.9828 1.70928 16.9989C2.44913 17.0391 3.26319 16.8932 3.96902 16.6876C4.4872 16.5366 4.98601 16.3421 5.39182 16.1345C5.91986 16.4026 6.63844 16.6947 7.52247 16.8619C8.00127 16.9526 8.49599 17 9.00002 17C13.4182 17 17 13.4182 17 9C17 4.58179 13.4182 1 9.00002 1Z";
/** Phản ứng chung của thân msg-<dấu>: bong bóng tròn bị hích từ góc dưới phải nên lăn ngược chiều kim đồng hồ quanh tâm, đuôi quất xuống, rồi lăn trả qua bên kia một lần. Khác chat-bubble (bật ngửa) và message (lắc quanh mũi đuôi). Lăn chiều này đầu nét trên lùi xa dấu; đầu nét dưới tới gần nên dấu phải nhấc lên cùng lúc. t: lúc dấu chạm (ms), kéo dài 540 ms. */
export const lanThan = (t) => ({ o: "9 9", r: `${t}G 0, ${t + 150}O -8, ${t + 200}G -8, ${t + 380}G 4, ${t + 540}G 0`, tx: `${t}G 0, ${t + 150}O -.2, ${t + 200}G -.2, ${t + 380}G .15, ${t + 540}G 0`, ty: `${t}G 0, ${t + 150}O -.15, ${t + 200}G -.15, ${t + 380}G 0` });
/** Bốn style dùng chung: khung (nét, hở chỗ dấu), ho và hoD (lỗ quanh dấu, đi theo dấu, bản Fill và Fill Duo), phu(c), phut(c), phutD(c) là dấu bản nét, Fill, Fill Duo. Nền là bong bóng trọn, lỗ khoét lúc chạy nên lăn không lòi mép. giu: lỗ hẹp hơn chút, đi theo thân, để nền nhạt Outline Duo không lòi khỏi đầu nét lúc dấu thu nhỏ. */
export const bongTron = ({ khung = KHUNG, ho = HO, hoD = ho, giu = GIU, phu, phut = phu, phutD = phut }) => ({
  outline: net("than", khung) + phu(2),
  "outline-duo": khoet(ho + giu, mang("than", BONG, 2, 'opacity=".3"')) + net("than", khung) + phu(1),
  fill: khoet(ho, mang("than", KHOI)) + phut(2),
  "fill-duo": khoet(hoD, mang("than", KHOID, 2, 'opacity=".4"')) + phutD(1),
});
/** Khung và lỗ cho dấu tròn bán kính 4 ở (14, 14). */
const KHUNG = "M16.1913 8.14661C15.7691 4.54541 12.7151 1.75 9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.75 10.319 2.10801 11.552 2.72301 12.617C3.15301 13.423 2.67 15.329 1.75 16.25C3 16.318 4.647 15.753 5.383 15.277C5.872 15.559 6.647 15.933 7.662 16.125C7.8219 16.1553 7.9843 16.1786 8.1485 16.1963";
const HO = den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
const GIU = den("than", "M14 8.55a5.45 5.45 0 1 0 0 10.9a5.45 5.45 0 1 0 0-10.9");
export const DIA = "M14 10a4 4 0 1 0 0 8a4 4 0 1 0 0-8";
const ranh = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M12.25 14L13.5 15.25L15.75 12.75"/>`;
// Dấu chạm cả mép phải và đáy 18: Chromium vẽ hình đang chạy nhoè thêm 0,1 nên giữ lùi vào 0,1 ở cả hai chiều tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích bong bóng tròn lăn quanh tâm làm đuôi quất theo, lăn trả một lần rồi yên",
  spec: spec(900, {
    dau: { o: "14 14", s: "150O .86, 190G .86, 400O 1.02, 440G 1.02, 600G .96, 760G 1", r: "150O -18, 190G -18, 400O 8, 440G 8, 600G -1, 760G 0", tx: "2L -.1, 150L -.1, 190G -.1, 400O -.2, 440G -.2, 600G -.13, 898L -.13, 899L 0", ty: "2L -.1, 150O .35, 190G .35, 400O -1.25, 440G -1.25, 600G -.06, 760G -.13, 898L -.13, 899L 0" },
    tich: { o: "14 14", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    than: lanThan(230),
  }, { tron: true }),
  ve: bongTron({ phu: (c) => khoet(ranh, mang("dau", DIA, c), "t") }),
};
