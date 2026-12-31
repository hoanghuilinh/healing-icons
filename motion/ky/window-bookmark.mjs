import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { chamNhay } from "./window-download.mjs";
import { dai } from "./file-bookmark.mjs";
// Thanh tiêu đề kéo giãn xuống như hộp rèm bị giật dây: mép trên và hai cạnh đứng yên, vạch ngang "ke" tụt xuống, "ke2" là phần thanh hiện thêm (chỉ hiện lúc động, có lưỡi thụt vào gối lên phần trên cho khỏi hở sọc).
// Cả dải treo ở bộ phận "treo" nên vung xiên được quanh đầu dải; thanh giãn dưới 2,75 thì ở Fill Duo kẹt lại một mẩu mờ mỏng giữa thanh và dải; đáy cửa sổ "day" rụt lại nhường chỗ cho đuôi vung sang trái.
export const D = dai(18.6667, 14.3333);
const tron = (x, y) => `M${x} ${y - 1.3333}a1.3333 1.3333 0 1 0 0 2.6667a1.3333 1.3333 0 1 0 0-2.6667`, lo = (p, x, y) => den(`${p}1`, tron(x, y)) + den(`${p}2`, tron(x + 4, y));
/** Hai chấm trên thanh tiêu đề của bản nét; ở Outline hình gốc tô chúng màu 2 (khác window-download). */
export const haiCham = (c) => [[5.6667, "c1"], [9, "c2"]].map(([x, n]) => mang(n, `M${x} 6a1 1 0 1 0 0 2a1 1 0 1 0 0-2`, c)).join("");
/** ke: mốc vạch ngang tụt xuống; day: mốc đáy cửa sổ rụt lại (số âm); khung, vung (xiên của dải): track; moc, tx: như dai().bp. */
export const keoRem = (dur, { ke, day, khung, vung, moc, tx, t1, t2 }) => {
  const nua = ke.replace(/ (-?[\d.]+)(?=\s*(,|$))/g, (_, v) => ` ${+(v * 0.5).toFixed(4)}`), op = `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0`;
  return {
    khung, ke: { o: "12 10", up: "khung", ty: ke }, ke2: { o: "12 10", up: "khung", ty: ke, op }, day: { o: "10 20", up: "khung", tx: day },
    ...Object.fromEntries(Object.entries(chamNhay(t1, t2)).map(([n, p]) => [n, { ...p, ty: nua }])),
    treo: { o: "18.6667 14.3333", ...vung }, ...Object.fromEntries(Object.entries(D.bp(dur, moc, tx)).map(([n, p]) => [n, { ...p, up: "treo" }])),
  };
};
const VIEN = "M21.6667 10.3333V6.3333C21.6667 4.8613 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8613 2.3333 6.3333V17.6667C2.3333 19.1387 3.5267 20.3333 5 20.3333H9";
const vien = (c) => net("khung", VIEN) + net("day", "M9 20.3333H11.6667") + net("ke2", "M21.6667 7V10.3333", 1, AN) + net("ke", "M2.3333 10.3333H21.6667") + haiCham(c);
const DUR = 820, T = 315;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên sát thanh tiêu đề rồi buông rơi bung dài ra, sức nặng giật thanh tiêu đề giãn dài xuống như hộp rèm bị kéo dây, đuôi chữ V tung sang trái rồi quất về, thanh tiêu đề bật lên lại, hai chấm nháy lần lượt",
  spec: spec(DUR, keoRem(DUR, {
    ke: `${T}L 0, ${T + 100}O 2.75, ${T + 135}L 2.75, ${T + 270}G 0`, khung: { o: "12 12", ty: `180S -.9, ${T}L -.9, ${T + 100}O -.5, ${T + 135}L -.5, ${T + 270}G -.7, ${T + 385}G 0` },
    day: "240L 0, 360O -1.5, 470L -1.5, 640G 0", vung: { k: `180S 6, 205L 6, ${T}F 1, ${T + 125}O -14, ${T + 265}G 6, ${T + 385}G 0` },
    // Đáy dải chạm 24: lúc động giữ lùi vào 0,16.
    moc: [[2, "L", 0, -0.16], [180, "S", -1.7, -4.3], [205, "G", -1.7, -4.3], [T, "F", -0.9, -0.16], [T + 100, "O", 1.15, -0.16], [T + 135, "L", 1.15, -0.16], [T + 270, "G", -0.6, -1.2], [T + 385, "G", 0, -0.16], [DUR - 1.4, "L", 0, -0.16], [DUR - 0.7, "L", 0, 0]], tx: "0L 0", t1: T + 20, t2: T + 120,
  }), { tron: true }),
  ve: {
    outline: vien(2) + D.ve(2, "outline"),
    "outline-duo": mo(0.3, mang("khung", "M2.3333 6.3333C2.3333 4.8605 3.5272 3.6667 5 3.6667H19C20.4728 3.6667 21.6667 4.8605 21.6667 6.3333V10.3333H2.3333V6.3333Z", 2), mang("ke2", "M4 5V6.8H2.3333V10.3333H21.6667V6.8H20V5Z", 2, AN)) + vien(1) + D.ve(1, "outline-duo"),
    fill: khoet(lo("t", 5.3333, 6.6667), mang("khung", "M19 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V17.6667C1.3333 19.6917 2.9749 21.3333 5 21.3333H9a1 1 0 0 0 0-2H5C4.0795 19.3333 3.3333 18.5872 3.3333 17.6667V10.6667H21.6667C22.219 10.6667 22.6667 10.2189 22.6667 9.6667V6.3333C22.6667 4.3083 21.0251 2.6667 19 2.6667Z") + mang("ke2", "M1.3333 6.8H4V4.5H20V6.8H22.6667V9.6667C22.6667 10.2189 22.219 10.6667 21.6667 10.6667H1.3333Z", 1, AN)) + mang("day", "M9 19.3333H11.6745a1 1 0 0 1 0 2H9a1 1 0 0 1 0-2Z") + D.ve(2, "fill"),
    "fill-duo": khoet(D.ho, mang("khung", "M12.6668 15.6667C12.6668 13.2773 14.6108 11.3333 17.0001 11.3333H20.3335C21.1939 11.3333 21.9919 11.5924 22.6668 12.0267V9.3333H1.3335V17.6667C1.3335 19.6915 2.9751 21.3333 5.0002 21.3333H12.6668V15.6667Z", 2, 'opacity=".4"')) + khoet(lo("d", 4.6667, 6), mang("khung", "M19.0001 2.6667H5.0002C2.978 2.6667 1.3335 4.3112 1.3335 6.3333V9.3333H22.6668V6.3333C22.6668 4.3112 21.0223 2.6667 19.0001 2.6667Z") + mang("ke2", "M1.3335 5.7H22.6668V9.3333H1.3335Z", 1, AN), "t") + D.ve(1, "fill-duo"),
  },
};
