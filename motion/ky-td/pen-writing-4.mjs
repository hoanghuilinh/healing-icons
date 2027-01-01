import { spec } from "./_td.mjs";
import goc, { chayDuong } from "../ky/pen-writing-4.mjs";
const DUR = 1080;
export default {
  y: "Nét cũ cuộn lại, bút phóng vồng qua đầu đường xuống vạch xuất phát rồi lái một mạch qua hai khúc cua, thân bút ngả rạp vào từng cua, tới đầu trên thì theo đà vọt lên không rồi đáp về chỗ",
  spec: spec(DUR, chayDuong(DUR, {
    chay: [215, 630], cuon: [15, 245],
    x: "70S -.9, 215G 8, 629L 8, 630L -3.886, 735O -1.2, 870S 0", y: "70S .5, 130O -1, 215F 8, 629L 8, 630L 0, 735O -4.6, 860F .5, 960O 0", r: "70S 9, 215G -56, 295S -92, 440S -50, 540S -8, 630S -6, 735O 16, 860S -3, 980G 0",
  }), { tron: true }),
  ve: goc.ve,
};
