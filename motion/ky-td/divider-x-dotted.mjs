import { ongHat, don, veOng } from "../ky/divider-x-dotted.mjs";
const TREN = don(-1.9, 2.95), DUOI = don(11, 2.95);
export default {
  y: "Xóc ống hạt hai chiều: ống giật vọt lên hất năm hạt dồn đống lên miệng, rồi dằn mạnh xuống, cả đống hạt tuột hết chiều dài ống dồn xuống đáy, ống nhấc về thì hạt giãn đều trở lại",
  spec: ongHat(1000, "7S 1.5, 8L 1.5, 14O -4, 20L -4, 27F 3.1, 35L 3.1, 46S -.5, 55S 0", (i) => {
    const k = (4 - i) * 0.5;
    return `7S ${0.5 + 0.1 * i}, 8L ${0.5 + 0.1 * i}, ${15 + i * 0.5}O ${TREN(i)}, ${21 + k}L ${TREN(i)}, ${30 + k * 1.4}F ${DUOI(i)}, 36L ${DUOI(i)}, ${47 + k * 0.5}S ${-0.3 - 0.1 * (4 - i)}, 57S 0`;
  }),
  ve: veOng,
};
