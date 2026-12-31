import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { doiHinh } from "./table-cols-plus.mjs";
// Dùng chung cho họ table-* có hàng tiêu đề và cột đầu: đường kẻ ngang ("ngang") và đường kẻ dọc ("doc") trượt trong khung ("than"), ba mảng đặc co giãn theo.
const VUONG = "M17.6667 2.6667H6.3333C4.3107 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H16V13.3333H21.3333V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z";
const NEN = "M3.6667 6.3333C3.6667 4.8667 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.8667 20.3333 6.3333V13.3333H3.6667Z", VIEN = "M20.3333 9V6.3333C20.3333 4.8667 19.14 3.6667 17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.8667 3.6667 6.3333V17.6667C3.6667 19.1333 4.86 20.3333 6.3333 20.3333H9";
// Lúc động khung chia hai nét đầu phẳng (đầu phẳng nằm dưới đầu tròn của đường kẻ), dài thêm THEM, d rút về đúng chỗ hai đường kẻ.
const THEM = 2.6667, CUNG = 4.1827;
const TRAI = `M10.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.8667 3.6667 6.3333V17.6667C3.6667 19.1333 4.86 20.3333 6.3333 20.3333H${9 + THEM}`, PHAI = `M10.4 3.6667H17.6667C19.14 3.6667 20.3333 4.8667 20.3333 6.3333V${9 + THEM}`;
const phang = (part, d) => net(part, d, 1, AN).replace('stroke-linecap="round"', "");
/** ngang: mốc [lúc, đường cong, dời dọc]; doc: mốc [lúc, đường cong, dời ngang]. Hai bên phải có cùng số bộ phận; mỗi đường trong khoảng -1,5 tới 2. */
export const keChu = (dur, ngang, doc) => {
  const op = doiHinh(dur), x = ghi(doc, (v) => v), y = ghi(ngang, (v) => v), up = "than", o = "9 9";
  return {
    ngang: { o, up, ty: y }, doc: { o, up, tx: x }, giao: { o, up, tx: x, ty: y },
    yen: { o, up, op: op.nghi },
    trai: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...doc], (v) => (THEM - v) / (4.3333 + 11.3333 + 2.6667 + THEM + 2 * CUNG)) },
    phai: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...ngang], (v) => (THEM - v) / (7.2667 + 2.6667 + THEM + CUNG)) },
  };
};
// Mặt nạ: vùng dưới đường ngang (bo góc phải), vùng phải đường dọc (bo góc dưới) và hai vùng ngược lại.
const DUOI = den("ngang", "M-26.6667 8.6667H20.3333C20.8853 8.6667 21.3333 8.2187 21.3333 7.6667H53.3333V53.3333H-26.6667z"), PHAIC = den("doc", "M8.6667 -26.6667V20.3333C8.6667 20.8853 8.2187 21.3333 7.6667 21.3333V53.3333H53.3333V-26.6667z");
/** Bốn style: dau là dấu bản nét, daut là dấu bản tô, theo màu 1 hoặc 2; nen là lớp nhạt thêm ở Outline Duo. */
export const bangDau = (dau, daut = dau, nen = "") => {
  const ve = net("doc", "M9 3.6667V20.3333") + net("ngang", "M20.3333 9H3.6667") + net("yen", VIEN) + phang("trai", TRAI) + phang("phai", PHAI);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(den("ngang", "M-26.6667 9H53.3333V53.3333H-26.6667z"), mang("than", NEN, 2, 'opacity=".3"')) + nen + ve + dau(1),
    fill: khoet(den("ngang", "M4.6667 8.6667H53.3333V10.6667H4.6667z") + den("doc", "M8.6667 4.6667H10.6667V53.3333H8.6667z") + den("giao", "M9.3333 9.3333H53.3333V53.3333H9.3333z") + den("ngang", "M20.3333 8.6667C20.8853 8.6667 21.3333 8.2187 21.3333 7.6667H53.3333V53.3333H20.3333z") + den("doc", "M7.6667 21.3333C8.2187 21.3333 8.6667 20.8853 8.6667 20.3333H53.3333V53.3333H7.6667z"), mang("than", VUONG)) + daut(2),
    "fill-duo": khoet(den("ngang", "M-26.6667 8.6667H53.3333V53.3333H-26.6667z") + den("doc", "M8.6667 -26.6667H53.3333V53.3333H8.6667z"), mang("than", VUONG), "a")
      + mo(0.4, khoet(den("ngang", "M-26.6667 8.6667H53.3333V-26.6667H-26.6667z") + PHAIC, mang("than", VUONG, 2), "b"), khoet(den("doc", "M8.6667 -26.6667H-26.6667V53.3333H8.6667z") + DUOI, mang("than", VUONG, 2), "c")) + daut(1),
  };
};
const DAU = "M21 17.6667L17.6667 21L14.3333 17.6667", CUONG = "M17.6667 20.6667V14.3333";
// [lúc, đường cong, đầu tên dời, đuôi dời]: thân đổi chiều dài thật.
const MOC = [[180, "O", -2.5333, -1.0667], [220, "L", -2.5333, -1.0667], [350, "F", 1.3333, 1.3333], [440, "O", 1.3333, 2.2667], [480, "L", 1.3333, 2.2667], [660, "G", -0.2667, -0.2667], [800, "G", 0, 0]];
export default {
  y: "Mũi tên co mình nhấc lên rồi rơi mạnh vào ô bảng, hàng tiêu đề lún xuống trước, cột đầu dồn lại sau một nhịp, rồi hai đường kẻ lần lượt bật về",
  spec: spec(900, {
    ten: { o: "17.6667 21.3333", ty: ghi(MOC, (a) => a) }, cuong: { o: "17.6667 21.3333", ty: ghi(MOC, (a) => a), d: ghi(MOC, (a, b) => (b - a) / 6.3333) },
    than: { o: "4 20.6667", ty: "355L 0, 460O .8, 500L .8, 670G -.16, 800G 0", r: "355L 0, 460O 1.8, 500L 1.8, 670G -.4, 800G 0" },
    ...keChu(900, [[355, "L", 0], [465, "O", 1.7333], [500, "L", 1.7333], [670, "G", -0.3333], [800, "G", 0]], [[415, "L", 0], [525, "O", -1.7333], [560, "L", -1.7333], [720, "G", 0.3333], [840, "G", 0]]),
  }, { tron: true }),
  ve: bangDau((c) => net("ten", DAU, c) + net("cuong", CUONG, c)),
};
