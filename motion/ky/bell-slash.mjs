import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRAI = "M17.8356 6.2016C16.874 3.9285 14.6231 2.3333 12 2.3333C8.5027 2.3333 5.6667 5.1693 5.6667 8.6667V14.3333C5.6667 15.8067 4.4733 17 3 17H7", PHAI = "M12.6563 17H21C19.5267 17 18.3333 15.8067 18.3333 14.3333V11.3229", LAC = "M14 20.5124C13.6007 21.2024 12.8545 21.6667 12 21.6667C11.1455 21.6667 10.3993 21.2024 10 20.5124", VACH = "M21.3333 2.6667L2.6667 21.3333";
// Hai đoạn vỏ chuông bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, vạch chém qua thì đứt ra như cũ.
const NOI1 = "M17.8356 6.2016A6.3333 6.3333 0 0 1 18.3333 8.6667V11.3229", NOI2 = "M7 17H12.6563";
const VO = "M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z";
const VOT = "M21 16c-.9187 0-1.6667-.748-1.6667-1.6667V8.6667C19.3333 4.6227 16.044 1.3333 12 1.3333a7.3413 7.3413 0 0 0-7.3333 7.3333v5.6667c0 .9187-.748 1.6667-1.6667 1.6667a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2", LACT = "M10.4013 20a.6667.6667 0 0 0-.652.804C9.98 21.9 10.9067 22.6667 12.0013 22.6667s2.0213-.7667 2.252-1.8627a.6667.6667 0 0 0-.652-.804z";
// Khe hở 1,5 dưới vạch dài ra và rút lại cùng vạch, nên vỏ chuông bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" d="M22.394 3.7273L3.7273 22.394"/>';
// Hai góc nhỏ hình gốc vạt đi ở nền outline-duo.
const VAT = den("vat", "M10.6667 16L11.9053 16.3372L12.0791 17.0519V17.6H10.1333zM17.6048 10.6378L18.3333 11.024H19.0667V8.8z");
const noi = (c = 1) => net("noi1", NOI1, c, AN) + net("noi2", NOI2, c, AN);
export default {
  y: "Vạch rút về góc cho chuông liền lại và kịp đu một nhịp, rồi chém phập xuống xẻ đôi vỏ, chuông khựng lại, quả lắc đung đưa thêm chút rồi im",
  spec: spec(920, {
    vach: { o: "12 12", d: "20L 0, 190G .94, 400L .94, 530F 0", tx: "190G 0, 300O .4667, 400G .4667, 530F -.2667, 585O -.8, 740G 0", ty: "190G 0, 300O -.4667, 400G -.4667, 530F .2667, 585O .8, 740G 0" },
    vo: { o: "12 2.1333", r: "60L 0, 210O -5, 400G 7.5, 510S 4, 580O -1, 720G 0", tx: "490L 0, 585O -.8, 740G 0", ty: "490L 0, 585O .8, 740G 0" },
    noi1: { o: "12 2.1333", up: "vo", d: "0L 1, 153L 1, 189L 0, 432L 0, 459L 1", op: "0L 0, 152L 0, 153L 1, 459L 1, 460L 0" },
    noi2: { o: "12 2.1333", up: "vo", d: "0L 1, 92L 1, 140L 0, 492L 0, 514L 1", op: "0L 0, 91L 0, 92L 1, 514L 1, 515L 0" },
    vat: { o: "12 2.1333", up: "vo", op: "0L 1, 60L 1, 150L 0, 512L 0, 532L 1" },
    lac: { o: "12 2.1333", r: "80L 0, 230O -3, 440G 13, 540S 6, 660G -6, 780S 2, 890S 0", tx: "490L 0, 585O -.4, 740G 0", ty: "490L 0, 585O .6667, 740G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vo", TRAI) + net("vo", PHAI) + noi() + net("lac", LAC, 2) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE + VAT, mang("vo", VO, 2, 'opacity=".3"')) + net("vo", TRAI) + net("vo", PHAI) + noi() + net("lac", LAC) + net("vach", VACH),
    fill: khoet(KHE, mang("vo", VOT)) + mang("lac", LACT, 2) + net("vach", VACH, 2),
    "fill-duo": khoet(KHE, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + net("vach", VACH),
  },
};
