import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ circle-user-* có dấu ở góc trên phải (minus, plus...): vòng tròn hở góc ("vong"), người trong vòng ("than", "dau").
export const DAU = "M12 13a2.6666 2.6666 0 1 0 0-5.3333a2.6666 2.6666 0 1 0 0 5.3333", DAUT = "M12 13.3333a3 3 0 1 0 0-6a3 3 0 1 0 0 6";
// Thân vẽ dài thêm xuống dưới rồi cắt theo vòng tròn, nên người cúi xuống, ngả đi mà không hở chân; mép cắt nằm dưới nét vòng.
export const THAN = "M5.4667 28L5.9333 23.4667L6.872 20.196C7.5107 17.9653 9.564 16.3333 12 16.3333C14.436 16.3333 16.4893 17.9653 17.128 20.196L18.0667 23.4667L18.5333 28", THANT = "M4.5333 28L5.8667 20.0813C6.5707 17.352 9.048 15.3333 12 15.3333C14.952 15.3333 17.4293 17.352 18.1333 20.0813L19.4667 28Z", THAND = "M3.7733 28L5.8667 20.0813C6.5707 17.352 9.048 15.3333 12 15.3333C14.952 15.3333 17.4293 17.352 18.1333 20.0813L20.2267 28Z";
/** Đĩa tròn bán kính r tâm 9 9; ngoai: mọi thứ nằm ngoài đĩa đó (để khoét). */
export const dia = (r) => `M12 ${12 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
export const ngoai = (r, part = "vong") => den(part, `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${dia(r)}`, 'fill-rule="evenodd"');
/** Bốn style. vong: nét vòng hở; dau(c): dấu phụ màu c; ho: khoảng hở đi theo dấu; goc: khoảng hở vốn có, đi theo vòng, để lúc dấu thu lại mép vòng không mọc ra; nenDia: Outline Duo tô cả đĩa (không thì chỉ tô người); vat: góc nhỏ hình gốc vạt đi ở nền đó. */
export const veVong = ({ vong, dau, ho, goc, nenDia, vat = "", dauNet = DAU }) => {
  const nguoi = (c) => khoet(ngoai(9.6667), net("than", THAN, c), "a") + net("dau", dauNet, c), nguoiT = (c) => mang("dau", DAUT, c) + khoet(ngoai(10.6667), mang("than", THAND, c), "a");
  const nhat = (o, x) => mang(x[0], x[1], 2, `opacity="${o}"`);
  return {
    outline: nguoi(2) + net("vong", vong) + dau(2),
    "outline-duo": (nenDia ? khoet(den("dau", DAU) + den("than", THAN) + ho + goc + vat, nhat(0.3, ["vong", dia(9.6667)]), "n") : khoet(ngoai(9.6667), nhat(0.3, ["than", THAN]), "n") + nhat(0.3, ["dau", DAU])) + nguoi(1) + net("vong", vong) + dau(1),
    fill: khoet(ngoai(10.5333), mang("than", THANT, 2), "a") + mang("dau", DAUT, 2) + net("vong", vong) + dau(2),
    "fill-duo": khoet(ho + goc, nhat(0.4, ["vong", dia(10.6667)]), "n") + nguoiT(1) + dau(1),
  };
};
const TICH = "M16.3248 5L18.4701 7L22.3333 2", VONG = "M13.2808 2.4277C12.8607 2.3721 12.4353 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6611 2.3333 12S6.6613 21.6667 12 21.6667S21.6667 17.3385 21.6667 12C21.6667 11.2096 21.5615 10.446 21.3825 9.7107";
const DUR = 880, T = 330;
export default {
  y: "Nét tích rút ngắn nhấc lên khỏi góc vòng, rồi vẽ vụt ra đóng chéo xuống, hích vòng tròn lùi về góc dưới, người trong vòng cúi đầu gật một cái rồi ngẩng lên",
  spec: spec(DUR, {
    tich: { o: "18.6667 5.3333", d: `150O .5, 195L .5, ${T + 10}F 0`, s: `150O .92, 195L .92, ${T}F 1, 425O 1.13, 465L 1.13, 635G .97, 765G 1`, tx: `150O 1.7333, 195L 1.7333, ${T}F -.1333, 425O -.9333, 465L -.9333, 635G .1333, 765G 0`, ty: `150O -1.4667, 195L -1.4667, ${T}F .1333, 425O 1.0667, 465L 1.0667, 635G -.1333, 765G 0` },
    vong: { o: "12 12", tx: `${T}L 0, 440O -1, 480L -1, 650G .2, 780G 0`, ty: `${T}L 0, 440O 1, 480L 1, 650G -.2, 780G 0` },
    than: { o: "12 22.6667", up: "vong", ty: `${T + 25}L 0, 470O 1.3333, 510L 1.3333, 685G -.5333, 815G 0` },
    dau: { o: "12 10.3333", up: "vong", ty: `${T + 25}L 0, 470O 1.8, 510L 1.8, 685G -.8, 815G 0`, tx: `${T + 25}L 0, 470O .4, 510L .4, 685G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("tich", TICH, c), ho: netDen("tich", TICH, 6), goc: netDen("vong", TICH, 5.9733), nenDia: true, vat: den("vong", "M13.8 2.2667H14.9333V3.2H14.16zM20.2667 8.2667H21.7333V9.0133H20.9333L20.6667 9z"), dauNet: "M12 13a2.6667 2.6667 0 1 0 0-5.332a2.6666 2.6666 0 0 0 0 5.3333" }),
};
