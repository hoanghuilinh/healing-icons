import { mangLoa } from "../ky/border-left.mjs";
export default {
  y: "Màng loa: vạch bên trái là màng loa kẹp hai đầu, hóp sâu lại rồi phập thật mạnh phồng cong hẳn sang phải, tiếng đập lan qua từng cột chấm, cột nào tới lượt thì uốn thành vòng cung rồi văng ra khỏi khung như sóng âm, rồi cả loạt bị hút về và màng rung thêm một nhịp",
  ...mangLoa(960, "125S -2, 150L -2, 282S 6.2, 322L 6.2, 510S -1.8, 670S .7, 820S 0", (c) => { const t = (c - 1) * 13, a = [0, 7.1, 6.7, 6.2, 5.7][c]; return `${189 + t}L 0, ${287 + t}S ${a}, ${345 + t}L ${a}, ${575 + t}G -1.3, ${715 + t * 0.7}S .4, ${850 + t * 0.5}S 0`; }, 1.35),
};
