import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { doiHinh } from "./table-cols-plus.mjs";
// Dùng chung cho họ table-* có hàng tiêu đề và cột đầu: đường kẻ ngang ("ngang") và đường kẻ dọc ("doc") trượt trong khung ("than"), ba mảng đặc co giãn theo.
const VUONG = "M13.25 2H4.75C3.233 2 2 3.233 2 4.75V13.25C2 14.767 3.233 16 4.75 16H12V10H16V4.75C16 3.233 14.767 2 13.25 2Z";
const NEN = "M2.75 4.75C2.75 3.65 3.645 2.75 4.75 2.75H13.25C14.355 2.75 15.25 3.65 15.25 4.75V10H2.75Z", VIEN = "M15.25 6.75V4.75C15.25 3.65 14.355 2.75 13.25 2.75H4.75C3.645 2.75 2.75 3.65 2.75 4.75V13.25C2.75 14.35 3.645 15.25 4.75 15.25H6.75";
// Lúc động khung chia hai nét đầu phẳng (đầu phẳng nằm dưới đầu tròn của đường kẻ), dài thêm THEM, d rút về đúng chỗ hai đường kẻ.
const THEM = 2, CUNG = 3.137;
const TRAI = `M8 2.75H4.75C3.645 2.75 2.75 3.65 2.75 4.75V13.25C2.75 14.35 3.645 15.25 4.75 15.25H${6.75 + THEM}`, PHAI = `M7.8 2.75H13.25C14.355 2.75 15.25 3.65 15.25 4.75V${6.75 + THEM}`;
const phang = (part, d) => net(part, d, 1, AN).replace('stroke-linecap="round"', "");
/** ngang: mốc [lúc, đường cong, dời dọc]; doc: mốc [lúc, đường cong, dời ngang]. Hai bên phải có cùng số bộ phận; mỗi đường trong khoảng -1,5 tới 2. */
export const keChu = (dur, ngang, doc) => {
  const op = doiHinh(dur), x = ghi(doc, (v) => v), y = ghi(ngang, (v) => v), up = "than", o = "6.75 6.75";
  return {
    ngang: { o, up, ty: y }, doc: { o, up, tx: x }, giao: { o, up, tx: x, ty: y },
    yen: { o, up, op: op.nghi },
    trai: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...doc], (v) => (THEM - v) / (3.25 + 8.5 + 2 + THEM + 2 * CUNG)) },
    phai: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...ngang], (v) => (THEM - v) / (5.45 + 2 + THEM + CUNG)) },
  };
};
// Mặt nạ: vùng dưới đường ngang (bo góc phải), vùng phải đường dọc (bo góc dưới) và hai vùng ngược lại.
const DUOI = den("ngang", "M-20 6.5H15.25C15.664 6.5 16 6.164 16 5.75H40V40H-20z"), PHAIC = den("doc", "M6.5 -20V15.25C6.5 15.664 6.164 16 5.75 16V40H40V-20z");
/** Bốn style: dau là dấu bản nét, daut là dấu bản tô, theo màu 1 hoặc 2; nen là lớp nhạt thêm ở Outline Duo. */
export const bangDau = (dau, daut = dau, nen = "") => {
  const ve = net("doc", "M6.75 2.75V15.25") + net("ngang", "M15.25 6.75H2.75") + net("yen", VIEN) + phang("trai", TRAI) + phang("phai", PHAI);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(den("ngang", "M-20 6.75H40V40H-20z"), mang("than", NEN, 2, 'opacity=".3"')) + nen + ve + dau(1),
    fill: khoet(den("ngang", "M3.5 6.5H40V8H3.5z") + den("doc", "M6.5 3.5H8V40H6.5z") + den("giao", "M7 7H40V40H7z") + den("ngang", "M15.25 6.5C15.664 6.5 16 6.164 16 5.75H40V40H15.25z") + den("doc", "M5.75 16C6.164 16 6.5 15.664 6.5 15.25H40V40H5.75z"), mang("than", VUONG)) + daut(2),
    "fill-duo": khoet(den("ngang", "M-20 6.5H40V40H-20z") + den("doc", "M6.5 -20H40V40H6.5z"), mang("than", VUONG), "a")
      + mo(0.4, khoet(den("ngang", "M-20 6.5H40V-20H-20z") + PHAIC, mang("than", VUONG, 2), "b"), khoet(den("doc", "M6.5 -20H-20V40H6.5z") + DUOI, mang("than", VUONG, 2), "c")) + daut(1),
  };
};
const DAU = "M15.75 13.25L13.25 15.75L10.75 13.25", CUONG = "M13.25 15.5V10.75";
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật.
const MOC = [[180, "O", -1.9, -0.8], [220, "L", -1.9, -0.8], [350, "F", 1, 1], [440, "O", 1, 1.7], [480, "L", 1, 1.7], [660, "G", -0.2, -0.2], [800, "G", 0, 0]];
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh vào ô bảng, hàng tiêu đề lún xuống trước, cột đầu dồn lại sau một nhịp, rồi hai đường kẻ lần lượt bật về",
  spec: spec(900, {
    ten: { o: "13.25 16", ty: ghi(MOC, (a) => a) }, cuong: { o: "13.25 16", ty: ghi(MOC, (a) => a), d: ghi(MOC, (a, b) => (b - a) / 4.75) },
    than: { o: "3 15.5", ty: "355L 0, 460O .6, 500L .6, 670G -.12, 800G 0", r: "355L 0, 460O 1.8, 500L 1.8, 670G -.4, 800G 0" },
    ...keChu(900, [[355, "L", 0], [465, "O", 1.3], [500, "L", 1.3], [670, "G", -0.25], [800, "G", 0]], [[415, "L", 0], [525, "O", -1.3], [560, "L", -1.3], [720, "G", 0.25], [840, "G", 0]]),
  }, { tron: true }),
  ve: bangDau((c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
