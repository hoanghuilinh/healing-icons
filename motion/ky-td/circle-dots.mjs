import { hopBi, VE } from "../ky/circle-dots.mjs";
export default {
  y: "Hộp bi lăn qua lăn lại: cả hộp lăn vọt sang trái ra khỏi chỗ rồi khựng, ba viên bi theo đà dồn vào vách trái, hộp lăn ngược một mạch sang phải thì bi chạy băng qua lòng hộp dồn vào vách phải, rồi hộp lăn về chỗ, bi giãn ra đều",
  spec: hopBi(1050, {
    nghieng: "7S 8, 8L 8, 19S -30, 24L -30, 37S 26, 42L 26, 54S -5, 63S 0",
    t: "8S .9, 10L .9, 18S -2, 21S -1.6, 24S -1.75, 26L -1.75, 41S 3.55, 44S 3.1, 53S -.5, 63S 0",
    m: "8S 1, 10L 1, 20S -2.95, 23S -2.3, 26L -2.45, 39S 2.95, 42S 2.3, 44L 2.4, 54S -.5, 63S 0",
    p: "8S 1, 10L 1, 23S -3.65, 26S -3.15, 37S 2.05, 40S 1.65, 44L 1.75, 55S -.4, 63S 0",
    root: { tx: "7S .9, 8L .9, 19S -4.1, 22S -4.4, 25L -4.4, 37S 4.1, 40S 4.4, 43L 4.4, 54S -.5, 63S 0" },
  }),
  ve: VE,
};
