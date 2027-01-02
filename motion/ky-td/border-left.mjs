import { mangLoa } from "../ky/border-left.mjs";
export default {
  y: "Màng loa: vạch bên trái là màng loa kẹp hai đầu, hóp sâu lại rồi phập thật mạnh phồng cong hẳn sang phải, tiếng đập lan qua từng cột chấm, cột nào tới lượt thì uốn thành vòng cung rồi văng ra khỏi khung như sóng âm, rồi cả loạt bị hút về và màng rung thêm một nhịp",
  ...mangLoa(960, "125S -1.7, 150L -1.7, 282S 5, 322L 5, 510S -1.5, 670S .7, 820S 0", (c) => { const t = (c - 1) * 8, a = [0, 6.5, 6.25, 6, 5.75][c]; return `${189 + t}L 0, ${287 + t}S ${a}, ${345 + t}L ${a}, ${575 + t}G -1.3, ${715 + t * 0.7}S .4, ${850 + t * 0.5}S 0`; }, 1.35),
};
