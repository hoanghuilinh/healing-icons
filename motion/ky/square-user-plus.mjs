import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ square-user-*: người ("than", "dau") trong khung vuông ("o").
// Thân vẽ dài thêm xuống dưới rồi cắt theo khung, nên người cúi, trồi mà không hở chân; mép cắt nằm dưới nét khung.
export const THAN = "M4.31 21L5.03088 15.2505A4 4 0 0 1 12.9691 15.2505L13.69 21", THANT = "M2.825 21L4.4004 15.0608C4.9285 13.0139 6.7864 11.5005 9 11.5005C11.2136 11.5005 13.0715 13.0139 13.5996 15.0608L15.175 21Z";
const DAU = "M9 9.2505C9.9669 9.2505 10.75 8.467 10.75 7.5005C10.75 6.534 9.9669 5.7505 9 5.7505C8.0331 5.7505 7.25 6.534 7.25 7.5005C7.25 8.467 8.0331 9.2505 9 9.2505Z", DAUT = "M8.9981 10.0005a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5";
/** Ô vuông bo góc, nửa cạnh a, tâm 9 9. */
export const o = (a) => { const r = a - 4.25, c = 2 * 4.25; return `M${9 - a} ${9 - 4.25}a${r} ${r} 0 0 1 ${r}-${r}h${c}a${r} ${r} 0 0 1 ${r} ${r}v${c}a${r} ${r} 0 0 1-${r} ${r}h-${c}a${r} ${r} 0 0 1-${r}-${r}z`; };
/** Khoét mọi thứ nằm ngoài ô nửa cạnh a. */
export const ngoaiO = (a) => den("o", `M-40-40h98v98h-98z${o(a)}`, 'fill-rule="evenodd"');
/** Bốn style. vien: nét khung hở góc; dau(c): dấu phụ màu c; ho: khoảng hở đi theo dấu; goc: khoảng hở vốn có, đứng yên, để lúc dấu thu lại mép khung không mọc ra. */
export const veO = ({ vien, dau, ho, goc }) => {
  const nguoi = (c) => khoet(ngoaiO(6.25), net("than", THAN, c), "a") + net("dau", DAU, c), nguoiT = (c, a) => khoet(ngoaiO(a), mang("than", THANT, c), "a") + mang("dau", DAUT, c), nhat = (o, p, d) => mang(p, d, 2, `opacity="${o}"`);
  return {
    outline: nguoi(2) + net("o", vien) + dau(2),
    "outline-duo": khoet(ngoaiO(6.25), nhat(0.3, "than", THAN), "n") + nhat(0.3, "dau", DAU) + nguoi(1) + net("o", vien) + dau(1),
    fill: nguoiT(2, 6.9) + net("o", vien) + dau(2),
    "fill-duo": khoet(ho + goc, nhat(0.4, "o", o(7)), "n") + nguoiT(1, 7) + dau(1),
  };
};
const CONG = "M14.75 .7505V5.7505M17.25 3.2505H12.25", VIEN = "M9.2959 2.7505H4.75C3.645 2.7505 2.75 3.6455 2.75 4.7505V13.2505C2.75 14.3555 3.645 15.2505 4.75 15.2505H13.25C14.355 15.2505 15.25 14.3555 15.25 13.2505V8.7046";
const DUR = 860, T = 300;
// Dấu cộng chạm mép trên và mép phải: phồng tới đâu dời vào tới đó, lúc động giữ lùi vào 0,12 rồi thả trong 100 ms cuối.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, hích khung vuông lùi chéo về góc dưới, người bên trong bị xô cúi đầu xuống rồi ngẩng lên",
  spec: spec(DUR, {
    cong: { o: "14.75 3.25", deu: 90, r: "145O -28, 180L -28, 435S 97, 610G 88.5, 735G 90", s: `145O .84, 180L .84, ${T}F 1.02, 425O 1.18, 465L 1.18, 620G .97, 745G 1`, tx: `145O -.12, 180L -.12, ${T}F -.2, 425O -.74, 465L -.74, 620G -.12, 760L -.12, 860S 0`, ty: `145O .12, 180L .12, ${T}F .2, 425O .74, 465L .74, 620G .12, 760L .12, 860S 0` },
    // Lúc dấu xoay, đĩa này làm tròn khoảng hở ở Fill Duo để mép không răng cưa theo bốn đầu dấu.
    lot: { o: "14.75 3.25", s: `0L 1, 145O 1.4, ${T}L 1.4, 425S 1.17, 465L 1.17, 620G 1`, tx: `${T}L 0, 425O -.74, 465L -.74, 620G 0`, ty: `${T}L 0, 425O .74, 465L .74, 620G 0` },
    goc: { o: "9 9" },
    o: { o: "9 9", tx: `${T}L 0, 440O -1.2, 480L -1.2, 650G .1, 780G 0`, ty: `${T}L 0, 440O 1.2, 480L 1.2, 650G -.1, 780G 0`, r: `${T}L 0, 440O -4.5, 480L -4.5, 650G .8, 780G 0` },
    than: { o: "9 15", up: "o", ty: `${T + 20}L 0, 460O .9, 500L .9, 670G -.2, 810G 0`, tx: `${T + 20}L 0, 460O -.2, 500L -.2, 670G 0` },
    dau: { o: "9 7.5", up: "o", ty: `${T + 20}L 0, 470O 1.2, 510L 1.2, 685G -.3, 820G 0`, tx: `${T + 20}L 0, 470O -.9, 510L -.9, 685G .1, 820G 0` },
  }, { tron: true }),
  ve: veO({ vien: VIEN, dau: (c) => net("cong", CONG, c), ho: netDen("cong", CONG, 3.9) + den("lot", "M14.75 6.32a3.07 3.07 0 1 0 0-6.14a3.07 3.07 0 1 0 0 6.14"), goc: netDen("goc", CONG, 4.5) }),
};
