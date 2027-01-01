import { spec } from "./_td.mjs";
import goc, { TRUOC, SAU } from "../ky/double-chevron-left.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 1000;
export default {
  y: "Hai toa tàu: toa sau lùi hẳn ra xa rồi lao vào húc toa trước và đứng sững, cánh xô tới theo đà, toa trước văng một mạch ra ngoài khung, móc căng giật toa sau vọt theo làm nó chúi nhọn lại, rồi cả đoàn lăn về",
  spec: spec(DUR, {
    ...nhipGoc("t", TRUOC, { tien: "370L 0, 525O 7.6, 650L 7.5, 860S -.6, 980G 0", m: "370L 0, 415O -13, 560S 10, 690S 0, 860S 4, 980G 0" }, DUR),
    ...nhipGoc("s", SAU, { tien: "215S -5, 240L -5, 373F 2.95, 490L 2.7, 605S 7.4, 655L 7.4, 880S -.6, 990G 0", m: "215S 8, 375F -9, 460O 8, 540S -14, 665S 7, 880S -3, 990G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
