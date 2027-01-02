import { spec } from "./_td.mjs";
import goc from "../ky/triangle-warning.mjs";
// Treo ở đỉnh biển. Gió thổi một phía nên biển bị giữ chếch sang phải và phập phồng, khác chuông đu đều hai bên.
export default {
  y: "Biển treo trên đinh bị gió giật: nhích sang trái, rồi bị thổi tốc văng hẳn sang phải, phập phồng trong gió, dấu than lắc trễ theo sau, gió tắt thì biển rơi về, đu quá một nhịp rồi treo yên",
  spec: spec(1120, {
    bien: { o: "12 2.6", r: "180S 6, 400S -20, 490S -15, 580S -19, 790S 9, 960S -3, 1090S 0" },
    gach: { o: "12 6", up: "bien", r: "180S -2, 300S 8, 450S -9, 540S 3, 640S -3, 750S -9, 880S 7, 1000S -2, 1110S 0" },
    cham: { o: "12 6", up: "bien", r: "180S -2, 300S 8, 450S -9, 540S 3, 640S -3, 750S -9, 880S 7, 1000S -2, 1110S 0" },
  }),
  ve: goc.ve,
};
