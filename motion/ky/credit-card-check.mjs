import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { batThe, the, HO_TRON } from "./credit-card-heart.mjs";
const DIA = "M14 9.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 13.5L13.5 14.75L15.75 12.25";
// Dấu chạm mép phải 18: quá đà bằng xoay và nhấc, không phình to, như box-check. Giữ lùi 0,12 tới sát lúc hết.
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật lên vẽ vụt nét tích ra, hích tấm thẻ bật chéo quanh góc dưới trái, vạch số trượt trễ theo quán tính, rồi thẻ đập xuống nằm yên",
  spec: spec(900, {
    dau: { o: "14 13.5", s: "150O .84, 190G .84, 400O 1, 460G 1, 640G .97, 780G 1", r: "150O -20, 190G -20, 400O 10, 460G 10, 640G -1, 780G 0", tx: "2L -.12, 190L -.12, 400O -.14, 460G -.14, 640G -.12, 898L -.12, 899L 0", ty: "150O .55, 190G .55, 400O -.7, 460G -.7, 640G .1, 780G 0" },
    tich: { o: "14 13.5", up: "dau", d: "150O .2, 190G .2, 400G 0" },
    ...batThe(240, { dai: 160, so: .7, sot: .3 }),
  }, HO_TRON),
  ve: the({
    khung: "M16.25 7.25V5.75C16.25 4.646 15.355 3.75 14.25 3.75H3.75C2.645 3.75 1.75 4.646 1.75 5.75V12.25C1.75 13.354 2.645 14.25 3.75 14.25H7.75",
    nen: "M14 8V7.25H1.75V12.25C1.75 13.355 2.645 14.25 3.75 14.25H8.49409C8.46029 14.0042 8.46271 13.7551 8.46271 13.5003C8.46271 10.4676 10.9677 8 14 8Z",
    mat: "M14 8H1V12.25C1 13.768 2.23054 15 3.75 15H8.70761C8.57238 14.523 8.5 14.0199 8.5 13.5C8.5 10.4661 10.9654 8 14 8Z",
    matd: "M1 5.75C1 4.23079 2.23079 3 3.75 3H14.25C15.7692 3 17 4.23079 17 5.75V8.89123C16.1369 8.32773 15.1063 8 14 8C10.9654 8 8.5 10.4661 8.5 13.5C8.5 14.0199 8.57238 14.523 8.70761 15H3.75C2.23079 15 1 13.7692 1 12.25V5.75Z",
    ho: den("dau", "M14 8.2a5.3 5.3 0 1 0 0 10.6a5.3 5.3 0 1 0 0-10.6"),
    phu: (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t"),
  }),
};
