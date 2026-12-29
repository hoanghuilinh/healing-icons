import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho window-* có dấu ở góc dưới phải: khung cửa sổ, hai chấm trên thanh tiêu đề nháy lần lượt như window-user.
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const NHAY = (t) => `${t}G 1, ${t + 80}O .5, ${t + 190}G 1.18, ${t + 300}G 1`;
const lo = (p, y) => den(`${p}1`, tron(p === "t" ? 4 : 3.5, y, 1)) + den(`${p}2`, tron(p === "t" ? 7 : 6.5, y, 1));
/** Hai chấm: chấm trái nháy lúc t1, chấm phải lúc t2; đi theo bộ phận "khung". */
export const chamNhay = (t1, t2) => Object.fromEntries([["c1", 4.25, 5.25, t1], ["c2", 6.75, 5.25, t2], ["t1", 4, 5, t1], ["t2", 7, 5, t2], ["d1", 3.5, 4.5, t1], ["d2", 6.5, 4.5, t2]].map(([n, x, y, t]) => [n, { o: `${x} ${y}`, up: "khung", s: NHAY(t) }]));
/** Bốn style. net: khung nét; to: khung bản Fill (không có lỗ chấm); long: lòng cửa sổ Fill Duo, đã khuyết chỗ dấu; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,12; dau(màu, style). */
export const cuaSo = ({ vien, to, long, ho }, dau) => {
  const cham = mang("c1", tron(4.25, 5.25, 0.75)) + mang("c2", tron(6.75, 5.25, 0.75)), ve = net("khung", vien) + net("khung", "M1.75 7.75H16.25") + cham;
  return {
    outline: ve + dau(2, "outline"),
    "outline-duo": mang("khung", "M1.75 4.75C1.75 3.65 2.645 2.75 3.75 2.75H14.25C15.355 2.75 16.25 3.65 16.25 4.75V7.75H1.75V4.75Z", 2, 'opacity=".3"') + ve + dau(1, "outline-duo"),
    fill: khoet(lo("t", 5), mang("khung", to)) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("khung", long, 2, 'opacity=".4"')) + khoet(lo("d", 4.5), mang("khung", "M14.2501 2H3.75012C2.23352 2 1.00012 3.2334 1.00012 4.75V7H17.0001V4.75C17.0001 3.2334 15.7667 2 14.2501 2Z"), "t") + dau(1, "fill-duo"),
  };
};
const DAU = "M16.25 13.75L13.75 16.25L11.25 13.75", CUONG = "M13.75 16.25V11.25";
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật.
const MOC = [[180, "O", -1.6, -0.9], [220, "L", -1.6, -0.9], [350, "F", 0.85, 0.85], [440, "O", 0.85, 1.7], [480, "L", 0.85, 1.7], [660, "G", -0.2, -0.2], [800, "G", 0, 0]];
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh xuống góc cửa sổ, cửa sổ lún nghiêng về phía mũi tên rồi bật lại, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(900, {
    ten: { o: "13.75 16", ty: ghi(MOC, (a) => a) }, cuong: { o: "13.75 16", ty: ghi(MOC, (a) => a), d: ghi(MOC, (a, b) => (b - a) / 5) },
    khung: { o: "1.75 15.25", ty: "360L 0, 470O .75, 495L .75, 670G -.15, 810G 0", r: "360L 0, 470O 2.6, 495L 2.6, 670G -.5, 810G 0" },
    ...chamNhay(380, 460),
  }),
  ve: cuaSo({
    vien: "M16.25 9.60925V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H8.6528",
    to: "M14.25 2H3.75C2.233 2 1 3.23 1 4.75V13.25C1 14.77 2.233 16 3.75 16H8.625C9.039 16 9.375 15.66 9.375 15.25C9.375 14.84 9.039 14.5 8.625 14.5H3.75C3.061 14.5 2.5 13.9399 2.5 13.25V8H15.5V9.59375C15.5 10.0037 15.836 10.3438 16.25 10.3438C16.664 10.3438 17 10.0037 17 9.59375V4.75C17 3.23 15.767 2 14.25 2Z",
    long: "M9.65932 15.3408C8.78232 14.4638 8.78232 13.0361 9.65932 12.1592C10.0841 11.7344 10.6495 11.5 11.2501 11.5C11.3341 11.5 11.4181 11.5049 11.5001 11.5137V11.25C11.5001 10.0098 12.5099 9 13.7501 9C14.9903 9 16.0001 10.0098 16.0001 11.25V11.5137C16.0821 11.5049 16.1661 11.5 16.2501 11.5C16.5105 11.5 16.7615 11.5518 17.0001 11.6367V7H1.00012V13.25C1.00012 14.7686 2.23132 16 3.75012 16H10.3185L9.65932 15.3408Z",
    ho: netDen("ten", DAU, 4.26) + netDen("cuong", CUONG, 4.26),
  }, (c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
