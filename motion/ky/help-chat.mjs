import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { theo } from "./pin-pen.mjs";
import { tron } from "./connected-dots-2.mjs";
import { daiDu, netNe, yenDong } from "./chats.mjs";
const TRUOC = "M10 3C5.5817 3 2 6.5817 2 11C2 12.4596 2.3972 13.8236 3.0799 15.0013C3.53 15.9013 3.0042 17.9649 2.0002 18.9674C3.3658 19.041 5.1617 18.429 5.9765 17.9065C7.1596 18.5973 8.5313 19 10.0001 19C14.4184 19 18.0001 15.4183 18.0001 11S14.4184 3 10 3Z";
const SAU = "M17.9839 10.4929C20.2918 11.0794 21.9994 13.1714 21.9994 15.6617C21.9994 16.6322 21.7363 17.5388 21.2837 18.3233C20.9673 18.9158 21.3228 20.3177 21.9994 20.9956C21.0798 21.0453 19.8687 20.6293 19.3271 20.2799C18.968 20.4872 18.3968 20.7622 17.6503 20.9044C17.3315 20.9648 17.002 20.9968 16.6655 20.9968C14.837 20.9968 13.2238 20.0768 12.2631 18.6747";
// Bong bóng sau vẽ trọn vòng bằng hai nét cùng đi từ mũi đuôi; đầu nét luôn dừng đúng trên viền bong bóng trước như hình gốc.
const TREN = "M21.9994 20.9956C21.3228 20.3177 20.9673 18.9158 21.2837 18.3233C21.7363 17.5388 21.9994 16.6322 21.9994 15.6617C21.9994 12.7168 19.6113 10.3289 16.6665 10.3289C13.7205 10.3289 11.3327 12.7191 11.3327 15.664", DUOI = "M21.9994 20.9956C21.0798 21.0453 19.8687 20.6293 19.3271 20.2799C18.968 20.4872 18.3968 20.7622 17.6503 20.9044C17.3315 20.9648 17.002 20.9968 16.6655 20.9968C13.7195 20.9968 11.3327 18.6089 11.3327 15.664";
// Đoạn phụ không bao giờ vẽ tới, nới khung bao để Chromium không cắt mép nét.
const PHU = "L10 9L23.5 22.3", DAIP = Math.hypot(1.3327, 6.664) + Math.hypot(13.5, 13.3);
const HOI = "M7.5572 8.4125C8.0119 7.1706 9.0733 6.6666 10.1115 6.6666C11.1602 6.6666 12.375 7.4113 12.2416 8.7758C12.0561 10.6746 10.2228 10.4539 9.8147 11.9393", CHAM = tron([9.8333, 15.1667], 1.1667);
const HOIT = "M9.8151 12.9395c-.0872 0-.1757-.0111-.2643-.0359-.5325-.1459-.8464-.696-.7005-1.2285.2825-1.028 1.0131-1.5241 1.5481-1.8861.5639-.3828.7943-.5599.8489-1.1107.0248-.2559-.0364-.4544-.1915-.6251-.2123-.2351-.5833-.3867-.944-.3867-.4544 0-1.2683.1413-1.6159 1.0899-.1915.5189-.7669.7832-1.2825.5957-.5183-.1901-.7852-.7643-.5951-1.2832.5495-1.5039 1.8568-2.4024 3.4935-2.4024.9271 0 1.8333.39 2.4257 1.0423.53.5847.7787 1.3528.6992 2.164-.1472 1.5072-1.0912 2.1472-1.7161 2.5709-.4752.3223-.6628.4713-.7409.7597-.1224.444-.5248.7357-.9648.7357Z";
const KHOI = "M10 2C5.0377 2 1 6.0371 1 11c0 1.5743.4193 3.1315 1.1849 4.4485.2005.4004-.1003 2.0208-.8919 2.8112-.2787.2793-.3685.6967-.2265 1.0651.1407.3685.4857.6197.8803.6413 1.3112.0709 2.9401-.3769 4.0364-.9193 1.2473.6251 2.6251.9531 4.0169.9531 4.9623 0 9-4.0371 9-9S14.9623 2 10 2Z";
const KHOIS = "M22.1511 18.8229c.5547-.9636.8476-2.0567.8476-3.1615A6.3333 6.3333 0 1 0 13.8371 21.2955c1.2276.6133 2.6363.8509 3.9988.5912.5131-.0971 1.0104-.2579 1.4857-.4779.7175.3281 1.6927.5905 2.53.5905.0677 0 .1355-.002.2019-.0052.3932-.0215.7383-.2728.8789-.6407.1419-.3685.0533-.7852-.2252-1.0644-.4011-.4017-.6028-1.28-.556-1.4661Z";
/** Hỏi và đáp: truoc, hoi, cham là bong bóng hỏi, móc dấu hỏi và chấm; sau là bong bóng trả lời. */
export const hoiDap = (dur, { truoc, sau, hoi, cham }) => {
  const S = theo(dur, sau), T = theo(dur, truoc), op = yenDong(dur);
  // Máy chạy bỏ qua thay đổi nhỏ của d (0,4% chiều dài nét): dùng đoạn phụ ngắn và để đầu nét lùi ra ngoài .3, nằm trọn trong bề dày viền, không ló vào lòng bong bóng trước.
  const nua = (d, dau) => {
    const { kenh } = netNe(dur, { d, dau, M: S, vat: (t) => [T(t)([10, 11])], day: 6, khe: 1, v: 3 }), L0 = dodai(d) + daiDu([11.3327, 15.664]), L = dodai(d) + DAIP;
    return { ...khung(dur, sau.o, "sau", (t) => ({ d: (1 - ((1 - kenh(t) * 1.01) * L0 - 0.3 * Math.min(1, t / 60, (dur - t) / 60)) / L) / 1.01 })), op: op.dong };
  };
  return { truoc, sau, yen: { o: sau.o, up: "sau", op: op.yen }, tren: nua(TREN, [17.9839, 10.4929]), duoi: nua(DUOI, [12.2631, 18.6747]), hoi: { o: "9.8333 15.1667", up: "truoc", ...hoi }, cham: { o: "9.8333 15.1667", up: "truoc", ...cham } };
};
const veSau = (c) => net("yen", SAU, c) + net("tren", chia(TREN) + PHU, c, AN) + net("duoi", chia(DUOI) + PHU, c, AN);
const ho = (r) => den("truoc", tron([10, 11], r));
const DUR = 940;
export default {
  y: "Dấu hỏi ngả ra sau rồi nghiêng hẳn đầu sang phải thắc mắc, bong bóng hỏi nghiêng theo, bong bóng sau rướn lên khỏi vai nó gật gù trả lời, dấu hỏi bật thẳng dậy, chấm nảy một cái như vỡ lẽ, bong bóng sau ngồi xuống",
  spec: spec(DUR, hoiDap(DUR, {
    hoi: { r: "120S -7, 325O 18, 535L 18, 660S -6, 770S 2, 870S 0", ty: "545L 0, 635O -.8, 725F .15, 800S 0" },
    cham: { tx: "120S .3, 325O -.7, 535L -.7, 660S .2, 780S 0", ty: "545L 0, 640O -.65, 718F .15, 795S 0" },
    truoc: { o: "10 11", r: "120S -2.5, 335O 3.5, 535L 3.5, 675S -2.5, 800S .7, 900S 0", tx: "120S .3, 335O -.4, 545L -.4, 690S .1, 800S 0" },
    sau: { o: "19 20", tx: "150L 0, 270S -.4, 460O .15, 560L .15, 735G 0", ty: "150L 0, 270S .9, 460O -2.8, 570L -2.7, 735G .5, 850S 0", r: "150L 0, 270S -3, 455O 7, 545S -1.5, 645S 3, 760S -1, 860S 0" },
  }), { tron: true }),
  ve: {
    outline: veSau(2) + net("hoi", HOI, 2) + mang("cham", CHAM, 2) + net("truoc", TRUOC),
    "outline-duo": veSau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("hoi", HOI) + mang("cham", CHAM) + net("truoc", TRUOC),
    fill: khoet(den("hoi", HOIT) + den("cham", CHAM), mang("truoc", KHOI)) + khoet(ho(11), mang("sau", KHOIS, 2), "s"),
    "fill-duo": mang("truoc", KHOI, 2, 'opacity=".4"') + khoet(ho(9), mang("sau", KHOIS), "s") + mang("hoi", HOIT) + mang("cham", CHAM),
  },
};
