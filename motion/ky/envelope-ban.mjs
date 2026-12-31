import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Phong bì dùng chung cho envelope-ban, -clock, -heart, -alert. Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const NAP = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667", NAPT = "M2.4 8.18 10.872 12.8547c.3533.1947.7413.292 1.128.292s.7747-.0973 1.128-.292L21.6 8.18V5.6H2.4z", NAPD = "M1.3747 6.4467 10.8733 11.6867a2.3333 2.3333 0 0 0 2.2533 0l9.4987-5.24L21.2 5.2H2.8z";
const TREN = "M19 4.3333H5A2.6667 2.6667 0 0 0 2.4533 6.2L11.356 10.7773c.4013.2213.8867.2213 1.288 0L21.5467 6.2A2.6667 2.6667 0 0 0 19 4.3333", DUOI = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667 20.9333 6.1333H3.0667z";
const THAND = "M5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7v10a3.6667 3.6667 0 0 1-3.6667 3.6667H5A3.6667 3.6667 0 0 1 1.3333 17v-10A3.6667 3.6667 0 0 1 5 3.3333", TREND = "M1.4 6.2933A3.6667 3.6667 0 0 1 5 3.3333h14a3.6667 3.6667 0 0 1 3.6 2.96z";
/** Thân bị dấu hích lúc t (ms), tới đỉnh sau dai ms, giữ giu ms, quá đà lo độ: ngả ra 4 độ quanh góc dưới trái, nắp hé trễ 40 ms, quá một chút rồi khép. Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp. */
export const biHich = (t, dai = 110, lo = 0.8, giu = 60) => ({
  than: { o: "4.6667 20.6667", r: `${t}L 0, ${t + dai}O -4, ${t + dai + giu}G -3.8, ${t + giu + 230}G ${lo}, ${t + giu + 320}G 0` },
  nap: { o: "12 7.6667", up: "than", ty: `${t + 40}L 0, ${t + 150}O -1.7333, ${t + giu + 140}G -1.6667, ${t + giu + 250}G .2, ${t + giu + 330}G 0`, sx: `${t + 40}L 1, ${t + 150}O .98, ${t + giu + 140}G .98, ${t + giu + 250}G 1` },
  napd: { o: "12 6.2667", up: "than", sy: `${t + 40}L 1, ${t + 150}O .71, ${t + giu + 140}G .72, ${t + giu + 250}G 1.03, ${t + giu + 330}G 1` },
});
/** Bốn style: y và x là chỗ dứt của cạnh phải và cạnh đáy; ho là lỗ quanh dấu ở Fill Duo; phu, phut, phutD là dấu bản nét, Fill, Fill Duo. */
export const phongBi = ({ y, x, ho, phu, phut = phu, phutD = phut }) => {
  const khung = `M21.6667 ${y}V7a2.6667 2.6667 0 0 0-2.6667-2.6667H5a2.6667 2.6667 0 0 0-2.6667 2.6667v10a2.6667 2.6667 0 0 0 2.6667 2.6667H${x}`;
  const khungt = `M5 3.3333A3.6667 3.6667 0 0 0 1.3333 7v10a3.6667 3.6667 0 0 0 3.6667 3.6667H${x}a1 1 0 0 0 0-2H5c-.9187 0-1.6667-.748-1.6667-1.6667V6.828L12 10.5333L20.6667 6.828V${y}a1 1 0 0 0 2 0V7a3.6667 3.6667 0 0 0-3.6667-3.6667z`;
  return {
    outline: net("nap", NAP) + net("than", khung) + phu(2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", khung) + phu(1),
    fill: mang("than", khungt) + mang("napd", NAPT) + phut(2),
    "fill-duo": khoet(ho, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + phutD(1),
  };
};
/** Lỗ 1,5 quanh dấu tròn bán kính 4 ở (14, 14). */
export const HO_TRON = den("dau", "M18.6667 11.3333a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667");
// Dấu cấm: vòng và vạch là hai nét, vạch quay quanh tâm nên lúc nào hai đầu cũng nằm trọn trong bề dày vòng.
const VONG = "M18.6667 23a4.3333 4.3333 0 1 0 0-8.6667a4.3333 4.3333 0 1 0 0 8.6667Z", VACH = "M15.6027 21.7307L21.7227 15.6107";
// Vạch sập nhanh dần đều (đường F quay quá 21 độ mỗi khung), chạm lúc 520 ms.
const SAP = Array.from({ length: 10 }, (_, i) => `${385 + i * 15}L ${(-90 + 90 * ((i + 1) / 10) ** 2).toFixed(2)}`).join(", ");
// Từ lúc chạm vòng bị kéo xoay theo vạch và giật lên. Mép phải và đáy vòng chạm 24: giữ lùi vào 0,12 tới sát lúc hết.
export default {
  y: "Vạch cấm mở ngược một phần tư vòng như thanh chắn nhấc lên, rồi sập phập về vị trí chặn làm vòng giật xoay theo, hích phong bì ngả ra và nắp thư hé lên rồi khép",
  spec: spec(900, {
    dau: { o: "18.6667 18.6667", s: "80O .97, 300G .9, 370L .9, 520F 1, 610O 1.03, 750G .985, 860G 1", r: "80O 4, 300G -6, 370L -6, 520F 0, 610O 17, 750G -4, 860G 0", tx: "1L -.16, 520L -.16, 610O -.4, 750G -.16, 898.3L -.16, 899.1L 0", ty: "1L -.16, 80L -.16, 300G .2667, 370L .2667, 520F -.16, 610O -1, 750G -.16, 898.3L -.16, 899.1L 0" },
    vach: { o: "18.6667 18.6667", up: "dau", r: `80O 8, 300G -90, 370L -90, ${SAP}` },
    ...biHich(520),
  }, { tron: true }),
  ve: phongBi({ y: 10.8932, x: 10.3945, ho: HO_TRON, phu: (c) => net("dau", VONG, c) + net("vach", VACH, c) }),
};
