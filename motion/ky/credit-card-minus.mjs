import { spec, net } from "./_dung.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M16.25 14.25H11.25";
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra hai phía, hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi thẻ đập xuống nằm yên",
  spec: spec(840, {
    tru: { o: "13.75 14.25", d: "160O .52, 200G .52, 390O 0", tx: "160O -1.3, 200G -1.3, 390O .2, 450G .2, 620G 0", sx: "200G 1, 390O 1.12, 450G 1.12, 620G .98, 740G 1", ty: "160O .45, 200G .45, 390O -.4, 450G -.4, 620G .08, 740G 0" },
    ...batThe(250),
  }, HO_TRON),
  ve: the({
    khung: "M16.25 11.25V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H8.25",
    nen: "M3.75 14.25H9C9 13.007 10.0074 12 11.25 12H16.25V7.25H1.75V12.25C1.75 13.355 2.6454 14.25 3.75 14.25Z",
    mat: "M9 14.25C9 13.009 10.009 12 11.25 12H16.25C16.514 12 16.764 12.054 17 12.138V8H1V12.25C1 13.767 2.233 15 3.75 15H9.138C9.054 14.764 9 14.514 9 14.25Z",
    matd: "M1 5.75C1 4.23079 2.23079 3 3.75 3H14.25C15.7692 3 17 4.23079 17 5.75V12.128C16.7654 12.0451 16.513 12 16.25 12H11.25C10.0074 12 9 13.0074 9 14.25C9 14.513 9.04512 14.7654 9.12803 15H3.75C2.23079 15 1 13.7692 1 12.25V5.75Z",
    ho: `<path data-part="tru" fill="none" stroke="#000" stroke-width="4.4" stroke-linecap="round" d="${TRU}"/>`,
    phu: (c) => net("tru", TRU, c),
  }),
};
