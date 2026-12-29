import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ circle-user-* có dấu ở góc trên phải (minus, plus...): vòng tròn hở góc ("vong"), người trong vòng ("than", "dau").
export const DAU = "M9 9.75a2 2 0 1 0 0-4a2 2 0 1 0 0 4", DAUT = "M9 10a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5";
// Thân vẽ dài thêm xuống dưới rồi cắt theo vòng tròn, nên người cúi xuống, ngả đi mà không hở chân; mép cắt nằm dưới nét vòng.
export const THAN = "M4.1 21L4.45 17.6L5.154 15.147C5.633 13.474 7.173 12.25 9 12.25C10.827 12.25 12.367 13.474 12.846 15.147L13.55 17.6L13.9 21", THANT = "M3.4 21L4.4 15.061C4.928 13.014 6.786 11.5 9 11.5C11.214 11.5 13.072 13.014 13.6 15.061L14.6 21Z", THAND = "M2.83 21L4.4 15.061C4.928 13.014 6.786 11.5 9 11.5C11.214 11.5 13.072 13.014 13.6 15.061L15.17 21Z";
/** Đĩa tròn bán kính r tâm 9 9; ngoai: mọi thứ nằm ngoài đĩa đó (để khoét). */
export const dia = (r) => `M9 ${9 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
export const ngoai = (r, part = "vong") => den(part, `M-40-40h98v98h-98z${dia(r)}`, 'fill-rule="evenodd"');
/** Bốn style. vong: nét vòng hở; dau(c): dấu phụ màu c; ho: khoảng hở đi theo dấu; goc: khoảng hở vốn có, đi theo vòng, để lúc dấu thu lại mép vòng không mọc ra; nenDia: Outline Duo tô cả đĩa (không thì chỉ tô người); vat: góc nhỏ hình gốc vạt đi ở nền đó. */
export const veVong = ({ vong, dau, ho, goc, nenDia, vat = "", dauNet = DAU }) => {
  const nguoi = (c) => khoet(ngoai(7.25), net("than", THAN, c), "a") + net("dau", dauNet, c), nguoiT = (c) => mang("dau", DAUT, c) + khoet(ngoai(8), mang("than", THAND, c), "a");
  const nhat = (o, x) => mang(x[0], x[1], 2, `opacity="${o}"`);
  return {
    outline: nguoi(2) + net("vong", vong) + dau(2),
    "outline-duo": (nenDia ? khoet(den("dau", DAU) + den("than", THAN) + ho + goc + vat, nhat(0.3, ["vong", dia(7.25)]), "n") : khoet(ngoai(7.25), nhat(0.3, ["than", THAN]), "n") + nhat(0.3, ["dau", DAU])) + nguoi(1) + net("vong", vong) + dau(1),
    fill: khoet(ngoai(7.9), mang("than", THANT, 2), "a") + mang("dau", DAUT, 2) + net("vong", vong) + dau(2),
    "fill-duo": khoet(ho + goc, nhat(0.4, ["vong", dia(8)]), "n") + nguoiT(1) + dau(1),
  };
};
const TICH = "M12.2436 3.75L13.8526 5.25L16.75 1.5", VONG = "M9.9606 1.8208C9.6455 1.7791 9.3265 1.75 9 1.75C4.996 1.75 1.75 4.9958 1.75 9S4.996 16.25 9 16.25S16.25 13.0039 16.25 9C16.25 8.4072 16.1711 7.8345 16.0369 7.283";
const DUR = 880, T = 330;
export default {
  y: "Nét tích rút ngắn nhấc lên khỏi góc vòng, rồi vẽ vụt ra đóng chéo xuống, hích vòng tròn lùi về góc dưới, người trong vòng cúi đầu gật một cái rồi ngẩng lên",
  spec: spec(DUR, {
    tich: { o: "14 4", d: `150O .5, 195L .5, ${T + 10}F 0`, s: `150O .92, 195L .92, ${T}F 1, 425O 1.13, 465L 1.13, 635G .97, 765G 1`, tx: `150O 1.3, 195L 1.3, ${T}F -.1, 425O -.7, 465L -.7, 635G .1, 765G 0`, ty: `150O -1.1, 195L -1.1, ${T}F .1, 425O .8, 465L .8, 635G -.1, 765G 0` },
    vong: { o: "9 9", tx: `${T}L 0, 440O -.75, 480L -.75, 650G .15, 780G 0`, ty: `${T}L 0, 440O .75, 480L .75, 650G -.15, 780G 0` },
    than: { o: "9 17", up: "vong", ty: `${T + 25}L 0, 470O 1, 510L 1, 685G -.4, 815G 0` },
    dau: { o: "9 7.75", up: "vong", ty: `${T + 25}L 0, 470O 1.35, 510L 1.35, 685G -.6, 815G 0`, tx: `${T + 25}L 0, 470O .3, 510L .3, 685G 0` },
  }, { tron: true }),
  ve: veVong({ vong: VONG, dau: (c) => net("tich", TICH, c), ho: netDen("tich", TICH, 4.5), goc: netDen("vong", TICH, 4.48), nenDia: true, vat: den("vong", "M10.35 1.7H11.2V2.4H10.62zM15.2 6.2H16.3V6.76H15.7L15.5 6.75z"), dauNet: "M9 9.75a2 2 0 1 0 0-3.999a2 2 0 0 0 0 4" }),
};
