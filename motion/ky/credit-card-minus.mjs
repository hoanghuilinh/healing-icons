import { spec, net } from "./_dung.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
// Dấu trừ là một nét liền: d rút một đầu, tx dời đúng nửa phần đã rút nên luôn co và dài ra quanh tâm, độ dày và đầu tròn không đổi.
const TRU = "M21.6667 19H15";
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài bật ra hai phía, hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ, rồi thẻ đập xuống nằm yên",
  spec: spec(840, {
    tru: { o: "18.3333 19", d: "160O .52, 200G .52, 390O 0", tx: "160O -1.7333, 200G -1.7333, 390O .2667, 450G .2667, 620G 0", sx: "200G 1, 390O 1.12, 450G 1.12, 620G .98, 740G 1", ty: "160O .6, 200G .6, 390O -.5333, 450G -.5333, 620G .1067, 740G 0" },
    ...batThe(250),
  }, HO_TRON),
  ve: the({
    khung: "M21.6667 15V7.6667C21.6667 6.1947 20.4733 5 19 5H5C3.5267 5 2.3333 6.1947 2.3333 7.6667V16.3333C2.3333 17.8053 3.5267 19 5 19H11",
    nen: "M5 19H12C12 17.3427 13.3432 16 15 16H21.6667V9.6667H2.3333V16.3333C2.3333 17.8067 3.5272 19 5 19Z",
    mat: "M12 19C12 17.3453 13.3453 16 15 16H21.6667C22.0187 16 22.352 16.072 22.6667 16.184V10.6667H1.3333V16.3333C1.3333 18.356 2.9773 20 5 20H12.184C12.072 19.6853 12 19.352 12 19Z",
    matd: "M1.3333 7.6667C1.3333 5.6411 2.9744 4 5 4H19C21.0256 4 22.6667 5.6411 22.6667 7.6667V16.1707C22.3539 16.0601 22.0173 16 21.6667 16H15C13.3432 16 12 17.3432 12 19C12 19.3507 12.0602 19.6872 12.1707 20H5C2.9744 20 1.3333 18.3589 1.3333 16.3333V7.6667Z",
    ho: `<path data-part="tru" fill="none" stroke="#000" stroke-width="5.8667" stroke-linecap="round" d="${TRU}"/>`,
    phu: (c) => net("tru", TRU, c),
  }),
};
