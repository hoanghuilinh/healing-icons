import { oMem, BA } from "../ky/square-dots.mjs";
const ngang = (d) => `6S ${-0.45 * d}, 8L ${-0.45 * d}, 14S ${2.8 * d}, 29L ${2.8 * d}, 32S ${1.6 * d}, 38S ${-0.6 * d}, 45S ${0.2 * d}, 53S 0`, doc = "8L 0, 13S 2.9, 15L 2.9, 23S .2, 28S .5, 30L .5, 35S 1.6, 42S -.5, 51S 0";
const R = oMem(1050, BA, {
  m: { ty: "6S -.5, 8L -.5, 13S -1.1, 15L -1.1, 24S -9.4, 27S -8.9, 29S -9.4, 30L -9.4, 38S 1.8, 46S -.5, 54S 0", sx: "8L 1, 13S 1.1, 23S 1.25, 30L 1.25, 34S .9, 38F 1.3, 46S .95, 54S 1", sy: "8L 1, 13S 1.1, 20S 1.2, 24S 1.1, 30L 1.1, 34S 1.15, 38F .8, 46S 1.06, 54S 1" },
  t: { tx: ngang(1), ty: doc }, p: { tx: ngang(-1), ty: doc },
}, {
  vach: { tren: "15L 0, 24S 5.8, 27S 5.3, 29S 5.8, 30L 5.8, 40S -.8, 46S .4, 51S 0", phai: "33L 0, 37S 1.3, 45S -.2, 52S 0", trai: "33L 0, 37S 1.3, 45S -.2, 52S 0" },
  root: { r: "24L 0, 27S -4, 31S 4, 38S 0, 42S -5, 48S 4, 54S -1.5, 60S 0" },
}, 0.55, 0.2);
export default {
  y: "Công kênh: hai đứa ngồi bên chui xuống dưới đứa giữa rồi xốc nó đứng lên vai, đầu nó đội phồng cái nóc vọt ra khỏi khung, chao qua chao lại, rồi ngã lộn xuống làm hai đứa kia văng dạt vào hai vách, cả cái ô cười lắc",
  spec: R.spec, ve: R.ve,
};
