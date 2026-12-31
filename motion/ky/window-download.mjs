import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho window-* có dấu ở góc dưới phải: khung cửa sổ, hai chấm trên thanh tiêu đề nháy lần lượt như window-user.
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const NHAY = (t) => `${t}G 1, ${t + 80}O .5, ${t + 190}G 1.18, ${t + 300}G 1`;
const lo = (p, y) => den(`${p}1`, tron(p === "t" ? 5.3333 : 4.6667, y, 1.3333)) + den(`${p}2`, tron(p === "t" ? 9.3333 : 8.6667, y, 1.3333));
/** Hai chấm: chấm trái nháy lúc t1, chấm phải lúc t2; đi theo bộ phận "khung". */
export const chamNhay = (t1, t2) => Object.fromEntries([["c1", 5.6667, 7, t1], ["c2", 9, 7, t2], ["t1", 5.3333, 6.6667, t1], ["t2", 9.3333, 6.6667, t2], ["d1", 4.6667, 6, t1], ["d2", 8.6667, 6, t2]].map(([n, x, y, t]) => [n, { o: `${x} ${y}`, up: "khung", s: NHAY(t) }]));
/** Bốn style. net: khung nét; to: khung bản Fill (không có lỗ chấm); long: lòng cửa sổ Fill Duo, đã khuyết chỗ dấu; ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,12; dau(màu, style). */
export const cuaSo = ({ vien, to, long, ho }, dau) => {
  const cham = mang("c1", tron(5.6667, 7, 1)) + mang("c2", tron(9, 7, 1)), ve = net("khung", vien) + net("khung", "M2.3333 10.3333H21.6667") + cham;
  return {
    outline: ve + dau(2, "outline"),
    "outline-duo": mang("khung", "M2.3333 6.3333C2.3333 4.8667 3.5267 3.6667 5 3.6667H19C20.4733 3.6667 21.6667 4.8667 21.6667 6.3333V10.3333H2.3333V6.3333Z", 2, 'opacity=".3"') + ve + dau(1, "outline-duo"),
    fill: khoet(lo("t", 6.6667), mang("khung", to)) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("khung", long, 2, 'opacity=".4"')) + khoet(lo("d", 6), mang("khung", "M19.0001 2.6667H5.0002C2.978 2.6667 1.3335 4.3112 1.3335 6.3333V9.3333H22.6668V6.3333C22.6668 4.3112 21.0223 2.6667 19.0001 2.6667Z"), "t") + dau(1, "fill-duo"),
  };
};
const DAU = "M21.6667 18.3333L18.3333 21.6667L15 18.3333", CUONG = "M18.3333 21.6667V15";
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật.
const MOC = [[180, "O", -2.1333, -1.2], [220, "L", -2.1333, -1.2], [350, "F", 1.1333, 1.1333], [440, "O", 1.1333, 2.2667], [480, "L", 1.1333, 2.2667], [660, "G", -0.2667, -0.2667], [800, "G", 0, 0]];
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh xuống góc cửa sổ, cửa sổ lún nghiêng về phía mũi tên rồi bật lại, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(900, {
    ten: { o: "18.3333 21.3333", ty: ghi(MOC, (a) => a) }, cuong: { o: "18.3333 21.3333", ty: ghi(MOC, (a) => a), d: ghi(MOC, (a, b) => (b - a) / 6.6667) },
    khung: { o: "2.3333 20.3333", ty: "360L 0, 470O 1, 495L 1, 670G -.2, 810G 0", r: "360L 0, 470O 2.6, 495L 2.6, 670G -.5, 810G 0" },
    ...chamNhay(380, 460),
  }),
  ve: cuaSo({
    vien: "M21.6667 12.8123V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H11.5371",
    to: "M19 2.6667H5C2.9773 2.6667 1.3333 4.3067 1.3333 6.3333V17.6667C1.3333 19.6933 2.9773 21.3333 5 21.3333H11.5C12.052 21.3333 12.5 20.88 12.5 20.3333C12.5 19.7867 12.052 19.3333 11.5 19.3333H5C4.0813 19.3333 3.3333 18.5865 3.3333 17.6667V10.6667H20.6667V12.7917C20.6667 13.3383 21.1147 13.7917 21.6667 13.7917C22.2187 13.7917 22.6667 13.3383 22.6667 12.7917V6.3333C22.6667 4.3067 21.0227 2.6667 19 2.6667Z",
    long: "M12.8791 20.4544C11.7098 19.2851 11.7098 17.3815 12.8791 16.2123C13.4455 15.6459 14.1993 15.3333 15.0001 15.3333C15.1121 15.3333 15.2241 15.3399 15.3335 15.3516V15C15.3335 13.3464 16.6799 12 18.3335 12C19.9871 12 21.3335 13.3464 21.3335 15V15.3516C21.4428 15.3399 21.5548 15.3333 21.6668 15.3333C22.014 15.3333 22.3487 15.4024 22.6668 15.5156V9.3333H1.3335V17.6667C1.3335 19.6915 2.9751 21.3333 5.0002 21.3333H13.758L12.8791 20.4544Z",
    ho: netDen("ten", DAU, 5.68) + netDen("cuong", CUONG, 5.68),
  }, (c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
