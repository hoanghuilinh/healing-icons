import goc, { bam } from "../ky/caret-all-directions.mjs";
export default {
  y: "Phím điều hướng được bấm một vòng: bốn tam giác bung ra rồi lần lượt lún sâu vào tâm, tâm bị dồn bẹp chạy vòng theo, phím nào nhả ra thì văng hẳn ra ngoài rồi mới về chỗ",
  spec: bam(1000, (c) => `120S -1.8, ${130 + c}L -1.8, ${255 + c}S 2.2, ${270 + c}L 2.2, ${405 + c}O -3.9, ${425 + c}L -3.9, ${590 + c}G 0`, 125, "0L 1, 120S .9, 230S 1, 680L 1, 800S 1.1, 960G 1"),
  ve: goc.ve,
};
