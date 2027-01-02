import { luoi } from "./rect-layout-grid.mjs";
// Hai đợt ngang là hai tay bễ, vách dọc là màng bễ. be: 1 bóp, âm là há; day: màng bị thổi sang cột; phong: màng phồng.
export const thoiBe = (dur, { be, day, phong, khung }) => luoi(dur, { phai: true, moc: [be, day, phong], nac: [0.34, 0.4, 0.75], dang: ([b, d, c]) => [-d, -d, -c, 1.35 * b, -b, -1.35 * b, b], khung });
export default {
  y: "Ống bễ thổi lò: hai vạch ngang là hai tay bễ, há rộng ở vách trái hút vách dọc nhích vào, rồi bóp kẹp lại, luồng hơi phụt phồng vách dọc sang phải ép cột phải hẹp dí, khung giật theo, cột bật trả vách về, tay bễ hé ra rồi nằm song song",
  ...thoiBe(900, {
    be: "130S -.7, 160L -.7, 300G 1.1, 430L 1.1, 590S -.35, 740S 0", day: "130S -.9, 190L -.9, 370G 2.8, 440L 2.8, 610S -1, 770S 0", phong: "190L 0, 290S 1.5, 315L 1.5, 385S .75, 440L .75, 530S -1.5, 740S 0",
    khung: { tx: "210L 0, 395S 1.4, 440L 1.4, 620S -.5, 780S 0" },
  }),
};
