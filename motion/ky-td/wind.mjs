import { spec } from "./_td.mjs";
import goc from "../ky/wind.mjs";
const DUR = 1020, HIEN = `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0`;
// d dương: đầu cuộn duỗi ra; d âm: đuôi trái chạy theo. Nền tròn thu vào chỗ nét vừa cong (45 độ sau đầu cung), phần cung còn lại luôn che nó nên không lòi ra khi cuộn duỗi.
const lan = (t, v, xa, duoi, theo, tam) => {
  const tx = `${140 + t}S -1.5, ${375 + t}S ${xa}, ${490 + v}S ${xa + 0.4}, ${760 + v}S -.35, ${880 + v}S 0`;
  return [{ o: "3.6667 12", op: HIEN, tx, d: `${140 + t}S ${duoi}, ${215 + t}S ${duoi}, ${390 + t}S 0, ${490 + v}S -${theo}, ${730 + v}S 0` }, { o: tam, tx, s: `${35 + 0.25 * t}S .96, ${140 + t}S .2, ${215 + t}S .2, ${390 + t}S 1` }];
};
const [[a, ta], [b, tb], [c, tc]] = [lan(50, 60, 7.2, 0.39, 0.22, "16.219 6.886"), lan(0, 100, 5.6, 0.33, 0.22, "19.553 12.781"), lan(100, 20, 5.0, 0.47, 0.12, "11.219 17.114")];
export default {
  y: "Ba làn gió lùi lại, đầu cuộn duỗi gần thẳng ra, rồi đua nhau phóng vụt sang phải, làn giữa chạy trước và ra xa nhất ngoài mép khung, tới nơi mới cuộn tròn đầu lại, đuôi chạy theo, rồi cả ba trôi về",
  spec: spec(DUR, { yen: { o: "12 12", op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` }, a, b, c, ta, tb, tc }, { tron: true }),
  ve: goc.ve,
};
