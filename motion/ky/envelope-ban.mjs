import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Phong bì dùng chung cho envelope-ban, -clock, -heart, -alert. Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const NAP = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75", NAPT = "M1.8 6.135 8.154 9.641c.265.146.556.219.846.219s.581-.073.846-.219L16.2 6.135V4.2H1.8z", NAPD = "M1.031 4.835 8.155 8.765a1.75 1.75 0 0 0 1.69 0l7.124-3.93L15.9 3.9H2.1z";
const TREN = "M14.25 3.25H3.75A2 2 0 0 0 1.84 4.65L8.517 8.083c.301.166.665.166.966 0L16.16 4.65A2 2 0 0 0 14.25 3.25", DUOI = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75 15.7 4.6H2.3z";
const THAND = "M3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25v7.5a2.75 2.75 0 0 1-2.75 2.75H3.75A2.75 2.75 0 0 1 1 12.75v-7.5A2.75 2.75 0 0 1 3.75 2.5", TREND = "M1.05 4.72A2.75 2.75 0 0 1 3.75 2.5h10.5a2.75 2.75 0 0 1 2.7 2.22z";
/** Thân bị dấu hích lúc t (ms), tới đỉnh sau dai ms, giữ giu ms, quá đà lo độ: ngả ra 4 độ quanh góc dưới trái, nắp hé trễ 40 ms, quá một chút rồi khép. Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp. */
export const biHich = (t, dai = 110, lo = 0.8, giu = 60) => ({
  than: { o: "3.5 15.5", r: `${t}L 0, ${t + dai}O -4, ${t + dai + giu}G -3.8, ${t + giu + 230}G ${lo}, ${t + giu + 320}G 0` },
  nap: { o: "9 5.75", up: "than", ty: `${t + 40}L 0, ${t + 150}O -1.3, ${t + giu + 140}G -1.25, ${t + giu + 250}G .15, ${t + giu + 330}G 0`, sx: `${t + 40}L 1, ${t + 150}O .98, ${t + giu + 140}G .98, ${t + giu + 250}G 1` },
  napd: { o: "9 4.7", up: "than", sy: `${t + 40}L 1, ${t + 150}O .71, ${t + giu + 140}G .72, ${t + giu + 250}G 1.03, ${t + giu + 330}G 1` },
});
/** Bốn style: y và x là chỗ dứt của cạnh phải và cạnh đáy; ho là lỗ quanh dấu ở Fill Duo; phu, phut, phutD là dấu bản nét, Fill, Fill Duo. */
export const phongBi = ({ y, x, ho, phu, phut = phu, phutD = phut }) => {
  const khung = `M16.25 ${y}V5.25a2 2 0 0 0-2-2H3.75a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2H${x}`;
  const khungt = `M3.75 2.5A2.75 2.75 0 0 0 1 5.25v7.5a2.75 2.75 0 0 0 2.75 2.75H${x}a.75.75 0 0 0 0-1.5H3.75c-.689 0-1.25-.561-1.25-1.25V5.121l5.654 3.12a1.76 1.76 0 0 0 1.692 0L15.5 5.121V${y}a.75.75 0 0 0 1.5 0V5.25a2.75 2.75 0 0 0-2.75-2.75z`;
  return {
    outline: net("nap", NAP) + net("than", khung) + phu(2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", khung) + phu(1),
    fill: mang("than", khungt) + mang("napd", NAPT) + phut(2),
    "fill-duo": khoet(ho, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + phutD(1),
  };
};
/** Lỗ 1,5 quanh dấu tròn bán kính 4 ở (14, 14). */
export const HO_TRON = den("dau", "M14 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11");
// Dấu cấm: vòng và vạch là hai nét, vạch quay quanh tâm nên lúc nào hai đầu cũng nằm trọn trong bề dày vòng.
const VONG = "M14 17.25a3.25 3.25 0 1 0 0-6.5a3.25 3.25 0 1 0 0 6.5Z", VACH = "M11.702 16.298L16.292 11.708";
// Vạch sập nhanh dần đều (đường F quay quá 21 độ mỗi khung), chạm lúc 520 ms.
const SAP = Array.from({ length: 10 }, (_, i) => `${385 + i * 15}L ${(-90 + 90 * ((i + 1) / 10) ** 2).toFixed(2)}`).join(", ");
// Từ lúc chạm vòng bị kéo xoay theo vạch và giật lên. Mép phải và đáy vòng chạm 18: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Vạch cấm mở ngược một phần tư vòng như thanh chắn nhấc lên, rồi sập phập về vị trí chặn làm vòng giật xoay theo, hích phong bì ngả ra và nắp thư hé lên rồi khép",
  spec: spec(900, {
    dau: { o: "14 14", s: "80O .97, 300G .9, 370L .9, 520F 1, 610O 1.03, 750G .985, 860G 1", r: "80O 4, 300G -6, 370L -6, 520F 0, 610O 17, 750G -4, 860G 0", tx: "1L -.12, 520L -.12, 610O -.3, 750G -.12, 898.3L -.12, 899.1L 0", ty: "1L -.12, 80L -.12, 300G .2, 370L .2, 520F -.12, 610O -.75, 750G -.12, 898.3L -.12, 899.1L 0" },
    vach: { o: "14 14", up: "dau", r: `80O 8, 300G -90, 370L -90, ${SAP}` },
    ...biHich(520),
  }, { tron: true }),
  ve: phongBi({ y: 8.1699, x: 7.7959, ho: HO_TRON, phu: (c) => net("dau", VONG, c) + net("vach", VACH, c) }),
};
