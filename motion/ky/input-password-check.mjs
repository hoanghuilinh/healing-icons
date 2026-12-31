import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { oNhap, goCham } from "./input-password-alert.mjs";
const DUR = 880, T = 375, Y = 9.5677, X = 10.3503;
const DIA = "M18.6667 12a5.3333 5.3333 0 1 0 0 10.6667a5.3333 5.3333 0 1 0 0-10.6667", TICH = "M16.3333 17.3333L18 19L21 15.6667", HO = den("dau", "M18.6667 10a7.3333 7.3333 0 1 0 0 14.6667a7.3333 7.3333 0 1 0 0-14.6667") + den("khung", "M18.6667 10.16a7.1733 7.1733 0 1 0 0 14.3467a7.1733 7.1733 0 1 0 0-14.3467");
const dia = (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t");
// Ô rơi xuống thì hai chấm còn lơ lửng một nhịp rồi mới đáp, chấm gần dấu trước.
const roi = (i) => ({ ty: `${T + 10}L 0, ${T + 85 - i * 15}O -1.0667, ${T + 200 - i * 15}G .2, ${T + 330}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, con dấu tích nhấc lên rồi đóng mạnh xuống, nét tích vẽ dài ra, ô mật khẩu gật xuống một cái như nói đúng rồi, hai chấm rơi theo sau",
  spec: spec(DUR, {
    khung: { o: "2.3333 17.6667", r: `${T}L 0, ${T + 100}O 4.5, ${T + 125}L 4.5, ${T + 280}G -.9, ${T + 420}G 0`, ty: `${T}L 0, ${T + 100}O .6, ${T + 125}L .6, ${T + 280}G 0` },
    // Hai bản Duo: chấm phải ngồi sát khoảng hở, nên hai chấm né sang trái từ lúc con dấu nhấc tới khi ô về chỗ.
    ...goCham([7.3333, 12], { tu: 5, tre: 90, them: (i) => ({ ...roi(i), tx: `120L 0, 275G ${i ? -0.6667 : -0.2667}, 560L ${i ? -0.6667 : -0.2667}, 760G 0` }) }),
    // Mép phải mặt dấu chạm đúng 24: lúc động giữ lùi vào 0,12.
    dau: { o: "18.6667 17.3333", s: `120O .94, 270G .9, 295L .9, ${T}F .97, ${T + 55}O .92, ${T + 210}G 1`, tx: `3L -.16, 780L -.16, 875G -.1333, 879L 0`, ty: `120O .1333, 270G -1.4667, 295L -1.4667, ${T}F .6667, ${T + 100}O 1.2667, ${T + 125}L 1.2667, ${T + 280}G -.1333, ${T + 420}G 0`, r: `120O 6, 270G -20, 295L -20, ${T}F 0` },
    tich: { o: "18.1333 17.6", up: "dau", d: `285L 0, 365G .16, ${T + 5}L .16, ${T + 140}O 0`, s: `${T}L 1, ${T + 140}O 1.18, ${T + 300}G 1` },
  }, { tron: true }),
  ve: (() => { const o = oNhap({ y: Y, x: X, nen: HO, ho: HO }); return { outline: o.outline + dia(2), "outline-duo": o["outline-duo"] + dia(1), fill: o.fill + dia(2), "fill-duo": o["fill-duo"] + dia(1) }; })(),
};
