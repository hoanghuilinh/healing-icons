import { spec } from "./_dung.mjs";
import { cuaHe, veCuaHe } from "./enter-door.mjs";
import { nhe } from "./download-2.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
const T = { chop: [21.6667, 5.6667], canh: [[18.3333, 2.3333], [18.3333, 9]], duoi: [15, 5.6667] }, TREN = 12.8351;
/** cua: mốc mo, rut của cánh cửa; ten: mốc mũi tên. */
export const ra = (dur, cua, ten) => spec(dur, nhe({ ...cuaHe(dur, { ...cua, tren: TREN }), ...tenKeo(dur, T, ten) }), { tron: true });
export default {
  y: "Mũi tên lùi sâu vào trong nhà lấy đà rồi xông ra, cánh cửa bị tông mở toang quanh bản lề, mũi tên vọt ra đứng ngoài, còn cánh cửa cứ vỗ vào khung thưa và nhẹ dần rồi mới chịu khép",
  spec: ra(1000, {
    mo: "265L 1, 385O .58, 425L .58, 545F 1, 625O .8, 715F 1, 780O .93, 860F 1", rut: "0L 0, 150S 1.5, 240L 1.5, 400S 0",
  }, {
    mui: "170S -3.8, 215L -3.8, 330F .6, 400O 1.15, 560L 1.15, 730G -.25, 870G 0", duoi: "170S -2.9, 225L -2.9, 350F .5, 430O 1.3, 560L 1.3, 740G -.3, 880G 0", cup: "170S 4, 215L 4, 290S 9, 400O -6, 560L -6, 720G 0",
  }),
  ve: veCuaHe(T, { tren: TREN, mieng: "M21.6667 5.6667L18.3333 2.3333V-6H46V9H18.3333Z", them: '<path data-part="chop" fill="#000" d="M13.229 2.3333L13.3237 3.1798L15.6 3.4V1H13.2Z"/>' }),
};
