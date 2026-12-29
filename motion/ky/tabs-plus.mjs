import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ tabs-*: cửa sổ ("than") có thẻ trước liền thân, hai thẻ sau ("ta" giữa, "tb" phải) là tấm cứng trượt lên xuống sau thân.
const DAY = "M6.75 2.75H13.75a2 2 0 0 1 2 2V6.25", VACH = "M11.25 2.75V6.25", TA = "M6.75 11V2.75H11.25V11", TB = "M11.25 11V2.75H13.75a2 2 0 0 1 2 2V11";
const NEN = "M4.25 2.75H6.75V6.25H15.75V13.25a2 2 0 0 1-2 2H4.25a2 2 0 0 1-2-2V4.75a2 2 0 0 1 2-2Z";
const KHOI = "M15.75 5.5H7.5V2.75a.75.75 0 0 0-.75-.75H4.25A2.75 2.75 0 0 0 1.5 4.75V13.25A2.75 2.75 0 0 0 4.25 16H13.75a2.75 2.75 0 0 0 2.75-2.75V6.25a.75.75 0 0 0-.75-.75Z", KHOID = "M15.75 6H6.5V2H4.25A2.75 2.75 0 0 0 1.5 4.75V13.25A2.75 2.75 0 0 0 4.25 16H13.75a2.75 2.75 0 0 0 2.75-2.75V6.75A.75.75 0 0 0 15.75 6Z";
/** Hai thẻ sau: mỗi thẻ một bảng mốc ty (dương là tụt xuống sau thân, âm là trồi lên). Lúc nghỉ là nét gốc ("tab"), lúc động là hai tấm có chân dài, cắt ở mép thân. */
export const the = (dur, ta, tb) => {
  const op = `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0`;
  return { tab: { o: "11.25 6.25", up: "than", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` }, ta: { o: "9 6.25", up: "than", ty: ta, op }, tb: { o: "13.5 6.25", up: "than", ty: tb, op } };
};
/** Bốn style: vien là nét thân, dau(màu) là dấu phụ, ho là khoảng hở 1,5 quanh dấu (đi theo dấu). */
export const veTabs = (vien, dau, ho) => {
  const sau = (y, hinh) => khoet(den("than", `M-9 ${y}H27V27H-9z`), hinh, "s");
  const day = (c) => net("tab", DAY, c) + net("tab", VACH, c) + sau(6.25, net("ta", TA, c, AN) + net("tb", TB, c, AN));
  const tam = (c, d, op) => mo(op, mang(c, d, 2, AN));
  return {
    outline: day(1) + net("than", vien) + dau(2),
    "outline-duo": khoet(ho, mang("than", NEN, 2, 'opacity=".3"'), "n") + day(1) + net("than", vien) + dau(1),
    fill: day(2) + khoet(ho, mang("than", KHOI), "f") + dau(2),
    "fill-duo": mang("tab", "M16.5 4.75A2.75 2.75 0 0 0 13.75 2H11.5V8H16.5Z", 2, 'opacity=".2"') + mang("tab", "M11.5 2H6V8H11.5Z", 2, 'opacity=".4"') + sau(6.9, tam("tb", "M11.5 11V2H13.75a2.75 2.75 0 0 1 2.75 2.75V11Z", 0.2) + tam("ta", "M6 11V2H11.5V11Z", 0.4)) + khoet(ho, mang("than", KHOID), "f") + dau(1),
  };
};
const VIEN = "M15.75 8.92297V6.25H6.75V2.75H4.25a2 2 0 0 0-2 2V13.25a2 2 0 0 0 2 2H9.42281", CONG = "M14.75 11.75V16.75M17.25 14.25H12.25", DUR = 880, T = 290;
export default {
  y: "Dấu cộng thu lại vặn ngược, bật to xoay một phần tư vòng húc cửa sổ lùi sang trái, thẻ phải rồi thẻ giữa lần lượt trồi lên như mở thêm thẻ mới, rồi cùng đáp xuống",
  spec: spec(DUR, {
    dau: { o: "14.75 14.25", deu: 90, r: "150O -30, 180L -30, 430S 97, 610G 88.5, 740G 90", s: `150O .85, 180L .85, ${T}F 1.03, 420O 1.15, 465L 1.15, 630G .97, 760G 1`, tx: `2L -.12, 150O .3, 180L .3, ${T}F -.4, 420O -1.05, 465L -1.05, 630G -.12, ${DUR - 1.4}L -.12, ${DUR - 0.7}L 0`, ty: `150O .4, 180L .4, ${T}F 0, 420O -.15, 465L -.15, 630G .1, 760G 0` },
    than: { o: "9 15", tx: `${T}L 0, ${T + 140}O -1.1, ${T + 180}L -1.1, 660G .15, 790G 0` },
    ...the(DUR, `${T + 65}L 0, ${T + 215}O -1.15, ${T + 250}L -1.15, 720G .2, 830G 0`, `${T}L 0, ${T + 150}O -1.75, ${T + 190}L -1.75, 670G .3, 800G 0`),
  }, { tron: true }),
  ve: veTabs(VIEN, (c) => net("dau", CONG, c), netDen("dau", CONG, 4.5) + netDen("than", CONG, 4.46)),
};
