import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const TAM = "M15.75 16.25H16.183C16.971 16.25 17.45 15.381 17.028 14.715L14.095 10.084C13.702 9.464 12.798 9.464 12.405 10.084L9.472 14.715C9.05 15.381 9.529 16.25 10.317 16.25H10.75", THAN = "M13.25 12.75V14.75", CHAM = "M13.25 17.5a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const TAMT = "M17.6616 14.3121L14.7285 9.68119C14.4057 9.17189 13.853 8.86719 13.25 8.86719C12.647 8.86719 12.0942 9.17189 11.7715 9.68119L8.83841 14.3121C8.49711 14.8512 8.47611 15.5333 8.78371 16.0924C9.09131 16.6515 9.67871 16.9986 10.3169 16.9986H16.1831C16.8213 16.9986 17.4087 16.6514 17.7163 16.0924C18.0239 15.5334 18.0029 14.8512 17.6616 14.3121Z", THANT = "M13.25 11.2486V12.9986", CHAMT = "M13.25 15.9986a.75.75 0 1 0 0-1.5a.75.75 0 0 0 0 1.5Z";
const DUR = 920, T = 290;
// Tam giác đứng trên cạnh đáy nên lắc là đổi chân (CHAN là nửa bề rộng chân), cùng nhịp với box-alert và envelope-alert.
const CHAN = 3.7, NGHIENG = track("r", `130O 3, 180L 3, ${T}F 0, 330L 0, 455G -9, 480G -9, 590F 0`, DUR), LUI = track("tx", "2L -.12, 130G -.25, 290G -.12, 917L -.12, 919L 0", DUR), LUN = track("sy", `130O .92, 180L .92, ${T}F 1, 590L 1, 655O .94, 725G .95, 830G 1`, DUR);
const net3 = (c) => net("dau", TAM, c) + net("than2", THAN, c) + mang("than2", CHAM, c);
const A = {
  khung: "M16.25 7.25V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H6.4438",
  mat: "M7.57 13.512L10.504 8.88C10.731 8.522 11.033 8.239 11.365 8H1V12.25C1 13.767 2.233 15 3.75 15H7.083C7.123 14.48 7.282 13.968 7.57 13.512ZM15.996 8.88L17 10.464V7.999H15.135C15.467 8.238 15.769 8.521 15.996 8.88Z",
  matd: "M1 5.75C1 4.23079 2.23079 3 3.75 3H14.25C15.7692 3 17 4.23079 17 5.75V10.4642L15.9957 8.87857C15.3984 7.93621 14.3679 7.36719 13.25 7.36719C12.1322 7.36719 11.1017 7.93572 10.5044 8.87836L7.57121 13.5095C7.28184 13.9665 7.11631 14.4792 7.07641 15H3.75C2.23079 15 1 13.7692 1 12.25V5.75Z",
  daid: "M1 6.5H17V8H15.1782C14.6288 7.59455 13.9569 7.36719 13.25 7.36719C12.5432 7.36719 11.8713 7.59451 11.3217 8H1V6.5Z",
  ho: den("dau", TAMT, 'stroke="#000" stroke-width="2.6" stroke-linejoin="round"'),
  phu: net3, phut: (c) => khoet(netDen("than2", THANT) + den("than2", CHAMT), mang("dau", TAMT, c), "t"),
};
const VE = the(A);
// Outline Duo gốc cho nền chạm thẳng tim nét biển, không chừa khe: nền là cả thẻ, khoét theo lòng biển, nên thẻ bật lên vẫn liền với nét.
const NEN = khoet(den("dau", TAM), mang("than", "M1.75 7.25H16.25V12.25C16.25 13.355 15.355 14.25 14.25 14.25H3.75C2.645 14.25 1.75 13.355 1.75 12.25Z", 2, 'opacity=".3"'), "n");
export default {
  y: "Biển tam giác rụt thấp, dấu than rút lên rồi gõ mạnh xuống, biển lắc nhấc một chân, tấm thẻ giật bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi thẻ đập xuống nằm yên",
  spec: spec(DUR, {
    dau: khung(DUR, "13.25 17", undefined, (t) => { const r = tai(NGHIENG, t); return { r, sy: tai(LUN, t), tx: tai(LUI, t), ty: -CHAN * Math.abs(Math.sin((r * Math.PI) / 180)) }; }, [917, 919]),
    than2: { o: "13.25 17.1", up: "dau", ty: `130O -1.1, 180L -1.1, ${T}F 0`, s: `130O .84, 180L .84, ${T}F 1.07, 370L 1.07, 530G 1` },
    ...batThe(T + 45, { dai: 130, giu: 40, so: .9, sot: .1 }),
  }, HO_TRON),
  // Vạch số của Fill Duo gốc ngắn hơn ba bản kia 1 đơn vị.
  ve: { ...VE, "outline-duo": NEN + net("than", "M1.75 7.25H16.25") + net("so", "M4.25 11.25H7.25") + net("than", A.khung) + net3(1), "fill-duo": VE["fill-duo"].replace("M4.25 11.25H7.25", "M4.25 11.25H6.25") },
};
