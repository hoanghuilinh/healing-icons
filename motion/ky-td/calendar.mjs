import { spec } from "./_td.mjs";
import goc from "../ky/calendar.mjs";
export default {
  y: "Khoen trái bật tuột lên, tờ lịch sụp hẳn xuống treo lệch trên khoen phải, đu một nhịp rồi vung lên, khoen trái cắm phập lại và tờ lịch ngay ngắn như cũ",
  spec: spec(1060, {
    v1: { o: "7.6667 4.3333", ty: "90S .5, 215O -3.5, 600L -3.5, 700F .15, 790G 0" },
    khung: { o: "16.3333 4.3333", r: "90S 1.2, 150L 1.2, 385S -20, 540S -12, 690S 2.2, 810S -1, 930S 0" },
  }),
  ve: goc.ve,
};
