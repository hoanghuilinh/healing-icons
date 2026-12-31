import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ tabs-*: cửa sổ ("than") có thẻ trước liền thân, hai thẻ sau ("ta" giữa, "tb" phải) là tấm cứng trượt lên xuống sau thân.
const DAY = "M9 3.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V8.3333", VACH = "M15 3.6667V8.3333", TA = "M9 14.6667V3.6667H15V14.6667", TB = "M15 14.6667V3.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V14.6667";
const NEN = "M5.6667 3.6667H9V8.3333H21V17.6667a2.6667 2.6667 0 0 1-2.6667 2.6667H5.6667a2.6667 2.6667 0 0 1-2.6667-2.6667V6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667Z";
const KHOI = "M21 7.3333H10V3.6667a1 1 0 0 0-1-1H5.6667A3.6667 3.6667 0 0 0 2 6.3333V17.6667A3.6667 3.6667 0 0 0 5.6667 21.3333H18.3333a3.6667 3.6667 0 0 0 3.6667-3.6667V8.3333a1 1 0 0 0-1-1Z", KHOID = "M21 8H8.6667V2.6667H5.6667A3.6667 3.6667 0 0 0 2 6.3333V17.6667A3.6667 3.6667 0 0 0 5.6667 21.3333H18.3333a3.6667 3.6667 0 0 0 3.6667-3.6667V9A1 1 0 0 0 21 8Z";
/** Hai thẻ sau: mỗi thẻ một bảng mốc ty (dương là tụt xuống sau thân, âm là trồi lên). Lúc nghỉ là nét gốc ("tab"), lúc động là hai tấm có chân dài, cắt ở mép thân. */
export const the = (dur, ta, tb) => {
  const op = `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0`;
  return { tab: { o: "15 8.3333", up: "than", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` }, ta: { o: "12 8.3333", up: "than", ty: ta, op }, tb: { o: "18 8.3333", up: "than", ty: tb, op } };
};
/** Bốn style: vien là nét thân, dau(màu) là dấu phụ, ho là khoảng hở 1,5 quanh dấu (đi theo dấu). */
export const veTabs = (vien, dau, ho) => {
  const sau = (y, hinh, id = "s") => khoet(den("than", `M-12 ${y}H36V36H-12z`), hinh, id);
  const day = (c) => net("tab", DAY, c) + net("tab", VACH, c) + sau(8.3333, net("ta", TA, c, AN) + net("tb", TB, c, AN));
  return {
    outline: day(1) + net("than", vien) + dau(2),
    "outline-duo": khoet(ho, mang("than", NEN, 2, 'opacity=".3"'), "n") + day(1) + net("than", vien) + dau(1),
    fill: day(2) + khoet(ho, mang("than", KHOI), "f") + dau(2),
    "fill-duo": mo(0.2, mang("tab", "M22 6.3333A3.6667 3.6667 0 0 0 18.3333 2.6667H15.3333V10.6667H22Z", 2), sau(9.2, mang("tb", "M15.3333 14.6667V2.6667H18.3333a3.6667 3.6667 0 0 1 3.6667 3.6667V14.6667Z", 2, AN), "s2")) + mo(0.4, mang("tab", "M15.3333 2.6667H8V10.6667H15.3333Z", 2), sau(9.2, mang("ta", "M8 14.6667V2.6667H15.3333V14.6667Z", 2, AN))) + khoet(ho, mang("than", KHOID), "f") + dau(1),
  };
};
const VIEN = "M21 11.8973V8.3333H9V3.6667H5.6667a2.6667 2.6667 0 0 0-2.6667 2.6667V17.6667a2.6667 2.6667 0 0 0 2.6667 2.6667H12.5637", CONG = "M19.6667 15.6667V22.3333M23 19H16.3333", DUR = 880, T = 290;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng húc cửa sổ lùi sang trái, thẻ phải rồi thẻ giữa lần lượt trồi lên như mở thêm thẻ mới, rồi cùng đáp xuống",
  spec: spec(DUR, {
    dau: { o: "19.6667 19", deu: 90, r: "150O -30, 180L -30, 430S 97, 610G 88.5, 740G 90", s: `150O .85, 180L .85, ${T}F 1.03, 420O 1.15, 465L 1.15, 630G .97, 760G 1`, tx: `2L -.16, 150O .4, 180L .4, ${T}F -.5333, 420O -1.4, 465L -1.4, 630G -.16, ${DUR - 1.4}L -.16, ${DUR - 0.7}L 0`, ty: `150O .5333, 180L .5333, ${T}F 0, 420O -.2, 465L -.2, 630G .1333, 760G 0` },
    than: { o: "12 20", tx: `${T}L 0, ${T + 140}O -1.4667, ${T + 180}L -1.4667, 660G .2, 790G 0` },
    ...the(DUR, `${T + 65}L 0, ${T + 215}O -1.5333, ${T + 250}L -1.5333, 720G .2667, 830G 0`, `${T}L 0, ${T + 150}O -2.3333, ${T + 190}L -2.3333, 670G .4, 800G 0`),
  }, { tron: true }),
  ve: veTabs(VIEN, (c) => net("dau", CONG, c), netDen("dau", CONG, 6) + netDen("than", CONG, 5.9467)),
};
