import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRAI = "M13.3767 4.6512C12.6555 2.9464 10.9673 1.75 9 1.75C6.377 1.75 4.25 3.877 4.25 6.5V10.75C4.25 11.855 3.355 12.75 2.25 12.75H5.25", PHAI = "M9.49219 12.75H15.75C14.645 12.75 13.75 11.855 13.75 10.75V8.4922", LAC = "M10.5 15.3843C10.2005 15.9018 9.6409 16.25 9 16.25C8.3591 16.25 7.7995 15.9018 7.5 15.3843", VACH = "M16 2L2 16";
// Hai đoạn vỏ chuông bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, vạch chém qua thì đứt ra như cũ.
const NOI1 = "M13.3767 4.6512A4.75 4.75 0 0 1 13.75 6.5V8.4922", NOI2 = "M5.25 12.75H9.49219";
const VO = "M15.75 12.75a2 2 0 0 1-2-2V6.5a4.75 4.75 0 0 0-9.5 0v4.25a2 2 0 0 1-2 2z";
const VOT = "M15.75 12c-.689 0-1.25-.561-1.25-1.25V6.5C14.5 3.467 12.033 1 9 1a5.506 5.506 0 0 0-5.5 5.5v4.25c0 .689-.561 1.25-1.25 1.25a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5", LACT = "M7.801 15a.5.5 0 0 0-.489.603C7.485 16.425 8.18 17 9.001 17s1.516-.575 1.689-1.397a.5.5 0 0 0-.489-.603z";
// Khe hở 1,5 dưới vạch dài ra và rút lại cùng vạch, nên vỏ chuông bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" d="M16.7955 2.7955L2.7955 16.7955"/>';
// Hai góc nhỏ hình gốc vạt đi ở nền outline-duo.
const VAT = den("vat", "M8 12L8.929 12.2529L9.0593 12.7889V13.2H7.6zM13.2036 7.97832L13.75 8.268H14.3V6.6z");
const noi = (c = 1) => net("noi1", NOI1, c, AN) + net("noi2", NOI2, c, AN);
export default {
  y: "Vạch rút về góc cho chuông liền lại và kịp đu một nhịp, rồi chém phập xuống xẻ đôi vỏ, chuông khựng lại, quả lắc đung đưa thêm chút rồi im",
  spec: spec(920, {
    vach: { o: "9 9", d: "20L 0, 190G .94, 400L .94, 530F 0", tx: "190G 0, 300O .35, 400G .35, 530F -.2, 585O -.6, 740G 0", ty: "190G 0, 300O -.35, 400G -.35, 530F .2, 585O .6, 740G 0" },
    vo: { o: "9 1.6", r: "60L 0, 210O -5, 400G 7.5, 510S 4, 580O -1, 720G 0", tx: "490L 0, 585O -.6, 740G 0", ty: "490L 0, 585O .6, 740G 0" },
    noi1: { o: "9 1.6", up: "vo", d: "0L 1, 130L 1, 180L 0, 470L 0, 500L 1", op: "0L 0, 129L 0, 130L 1, 500L 1, 501L 0" },
    noi2: { o: "9 1.6", up: "vo", d: "0L 1, 60L 1, 120L 0, 495L 0, 525L 1", op: "0L 0, 59L 0, 60L 1, 525L 1, 526L 0" },
    vat: { o: "9 1.6", up: "vo", op: "0L 1, 60L 1, 150L 0, 490L 0, 520L 1" },
    lac: { o: "9 1.6", r: "80L 0, 230O -3, 440G 13, 540S 6, 660G -6, 780S 2, 890S 0", tx: "490L 0, 585O -.3, 740G 0", ty: "490L 0, 585O .5, 740G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vo", TRAI) + net("vo", PHAI) + noi() + net("lac", LAC, 2) + net("vach", VACH, 2),
    "outline-duo": khoet(KHE + VAT, mang("vo", VO, 2, 'opacity=".3"')) + net("vo", TRAI) + net("vo", PHAI) + noi() + net("lac", LAC) + net("vach", VACH),
    fill: khoet(KHE, mang("vo", VOT)) + mang("lac", LACT, 2) + net("vach", VACH, 2),
    "fill-duo": khoet(KHE, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + net("vach", VACH),
  },
};
