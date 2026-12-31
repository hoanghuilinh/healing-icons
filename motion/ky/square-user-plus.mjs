import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Dùng chung cho họ square-user-*: người ("than", "dau") trong khung vuông ("o").
// Thân vẽ dài thêm xuống dưới rồi cắt theo khung, nên người cúi, trồi mà không hở chân; mép cắt nằm dưới nét khung.
export const THAN = "M5.7467 28L6.7078 20.334A5.3333 5.3333 0 0 1 17.2921 20.334L18.2533 28", THANT = "M3.7667 28L5.8672 20.0811C6.5713 17.3519 9.0485 15.334 12 15.334C14.9515 15.334 17.4287 17.3519 18.1328 20.0811L20.2333 28Z";
const DAU = "M12 12.334C13.2892 12.334 14.3333 11.2893 14.3333 10.0007C14.3333 8.712 13.2892 7.6673 12 7.6673C10.7108 7.6673 9.6667 8.712 9.6667 10.0007C9.6667 11.2893 10.7108 12.334 12 12.334Z", DAUT = "M11.9975 13.334a3 3 0 1 0 0-6a3 3 0 1 0 0 6";
/** Ô vuông bo góc, nửa cạnh a, tâm 9 9. */
export const o = (a) => { const r = a - 5.6667, c = 2 * 5.6667; return `M${12 - a} ${12 - 5.6667}a${r} ${r} 0 0 1 ${r}-${r}h${c}a${r} ${r} 0 0 1 ${r} ${r}v${c}a${r} ${r} 0 0 1-${r} ${r}h-${c}a${r} ${r} 0 0 1-${r}-${r}z`; };
/** Khoét mọi thứ nằm ngoài ô nửa cạnh a. */
export const ngoaiO = (a) => den("o", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${o(a)}`, 'fill-rule="evenodd"');
/** Bốn style. vien: nét khung hở góc; dau(c): dấu phụ màu c; ho: khoảng hở đi theo dấu; goc: khoảng hở vốn có, đứng yên, để lúc dấu thu lại mép khung không mọc ra. */
export const veO = ({ vien, dau, ho, goc }) => {
  const nguoi = (c) => khoet(ngoaiO(8.3333), net("than", THAN, c), "a") + net("dau", DAU, c), nguoiT = (c, a) => khoet(ngoaiO(a), mang("than", THANT, c), "a") + mang("dau", DAUT, c), nhat = (o, p, d) => mang(p, d, 2, `opacity="${o}"`);
  return {
    outline: nguoi(2) + net("o", vien) + dau(2),
    "outline-duo": khoet(ngoaiO(8.3333), nhat(0.3, "than", THAN), "n") + nhat(0.3, "dau", DAU) + nguoi(1) + net("o", vien) + dau(1),
    fill: nguoiT(2, 9.2) + net("o", vien) + dau(2),
    "fill-duo": khoet(ho + goc, nhat(0.4, "o", o(9.3333)), "n") + nguoiT(1, 9.3333) + dau(1),
  };
};
const CONG = "M19.6667 1.0007V7.6673M23 4.334H16.3333", VIEN = "M12.3945 3.6673H6.3333C4.86 3.6673 3.6667 4.8607 3.6667 6.334V17.6673C3.6667 19.1407 4.86 20.334 6.3333 20.334H17.6667C19.14 20.334 20.3333 19.1407 20.3333 17.6673V11.6061";
const DUR = 860, T = 300;
// Dấu cộng chạm mép trên và mép phải: phồng tới đâu dời vào tới đó, lúc động giữ lùi vào 0,12 rồi thả trong 100 ms cuối.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi bật to xoay một phần tư vòng, hích khung vuông lùi chéo về góc dưới, người bên trong bị xô cúi đầu xuống rồi ngẩng lên",
  spec: spec(DUR, {
    cong: { o: "19.6667 4.3333", deu: 90, r: "145O -28, 180L -28, 435S 97, 610G 88.5, 735G 90", s: `145O .84, 180L .84, ${T}F 1.02, 425O 1.18, 465L 1.18, 620G .97, 745G 1`, tx: `145O -.16, 180L -.16, ${T}F -.2667, 425O -.9867, 465L -.9867, 620G -.16, 760L -.16, 860S 0`, ty: `145O .16, 180L .16, ${T}F .2667, 425O .9867, 465L .9867, 620G .16, 760L .16, 860S 0` },
    // Lúc dấu xoay, đĩa này làm tròn khoảng hở ở Fill Duo để mép không răng cưa theo bốn đầu dấu.
    lot: { o: "19.6667 4.3333", s: `0L 1, 145O 1.4, ${T}L 1.4, 425S 1.17, 465L 1.17, 620G 1`, tx: `${T}L 0, 425O -.9867, 465L -.9867, 620G 0`, ty: `${T}L 0, 425O .9867, 465L .9867, 620G 0` },
    goc: { o: "12 12" },
    o: { o: "12 12", tx: `${T}L 0, 440O -1.6, 480L -1.6, 650G .1333, 780G 0`, ty: `${T}L 0, 440O 1.6, 480L 1.6, 650G -.1333, 780G 0`, r: `${T}L 0, 440O -4.5, 480L -4.5, 650G .8, 780G 0` },
    than: { o: "12 20", up: "o", ty: `${T + 20}L 0, 460O 1.2, 500L 1.2, 670G -.2667, 810G 0`, tx: `${T + 20}L 0, 460O -.2667, 500L -.2667, 670G 0` },
    dau: { o: "12 10", up: "o", ty: `${T + 20}L 0, 470O 1.6, 510L 1.6, 685G -.4, 820G 0`, tx: `${T + 20}L 0, 470O -1.2, 510L -1.2, 685G .1333, 820G 0` },
  }, { tron: true }),
  ve: veO({ vien: VIEN, dau: (c) => net("cong", CONG, c), ho: netDen("cong", CONG, 5.2) + den("lot", "M19.6667 8.4267a4.0933 4.0933 0 1 0 0-8.1867a4.0933 4.0933 0 1 0 0 8.1867"), goc: netDen("goc", CONG, 6) }),
};
