import { am } from "../ky/sliders-2.mjs";
import { THANG } from "../ky/sliders-2-vertical.mjs";
const DAT = "7L 0, 13S 1, 18L 1, 24S 0, 32L 0, 37S 1, 42L 1, 50S 0";
// Cabin rơi một mạch, tới đáy thì lôi tuột cả trục xuống; đối trọng giật nóc, lôi trục giữa vọt lên.
const CABIN = (m) => ({ di: "5S -1.8, 7L -1.8, 18F 5.6, 33L 5.6, 46S -.9, 56S 0", doc: "7L 1, 16F 1.12, 20O .84, 25S 1, 33L 1, 40S 1.08, 48S 1", ngang: "7L 1, 14F .88, 20O 1.1, 25S 1, 33L 1, 38S .9, 48S 1", ray: { ty: "17.5L 0, 23O 4.6, 26L 4.6, 31S 3.2, 33L 3.2, 44S -1, 54S 0", tx: m } });
export default {
  y: "Cáp lôi tuột cả trục: hai cabin rơi một mạch xuống đáy, đà rơi kéo luôn hai trục bên tuột khỏi khung, núm giữa bị cáp giật vọt lên húc nóc nhấc cả trục giữa trồi lên khỏi khung, treo lủng lẳng nẩy một nhịp, rồi đổi chiều sập về",
  spec: THANG.chay(950, {
    t: CABIN(am(DAT)), p: CABIN(DAT),
    g: { di: "7L 0, 9L 0, 20F -10, 35L -10, 47S .7, 56S 0", doc: "9L 1, 18F 1.12, 22O .84, 27S 1, 35L 1, 41S 1.08, 49S 1", ngang: "9L 1, 15F .88, 22O 1.1, 27S 1, 35L 1, 39S .9, 49S 1", ray: { ty: "19.5L 0, 25O -4.6, 28L -4.6, 32S -3.4, 35L -3.4, 45S .9, 55S 0" } },
  }),
  ve: THANG.ve,
};
