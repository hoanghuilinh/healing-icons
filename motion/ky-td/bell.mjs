import { spec } from "./_td.mjs";
import goc from "../ky/bell.mjs";
export default {
  y: "Chuông văng hẳn sang hai bên quanh điểm treo, quả lắc đi trễ và văng xa hơn, tắt dần",
  spec: spec(1200, {
    body: { o: "12 1.3333", r: "160G -10, 370G 24.5, 590G -20, 800G 11, 990G -4, 1170G 0" },
    clapper: { o: "12 1.3333", r: "185G -8, 420G 32, 640G -25, 850G 14, 1040G -5, 1200G 0" },
  }),
  ve: goc.ve,
};
