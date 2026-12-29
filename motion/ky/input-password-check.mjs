import { spec, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { oNhap, goCham } from "./input-password-alert.mjs";
const DUR = 880, T = 375, Y = 7.17578, X = 7.7627;
const DIA = "M14 9a4 4 0 1 0 0 8a4 4 0 1 0 0-8", TICH = "M12.25 13L13.5 14.25L15.75 11.75", HO = den("dau", "M14 7.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11") + den("khung", "M14 7.62a5.38 5.38 0 1 0 0 10.76a5.38 5.38 0 1 0 0-10.76");
const dia = (c) => khoet(netDen("tich", TICH), mang("dau", DIA, c), "t");
// Ô rơi xuống thì hai chấm còn lơ lửng một nhịp rồi mới đáp, chấm gần dấu trước.
const roi = (i) => ({ ty: `${T + 10}L 0, ${T + 85 - i * 15}O -.8, ${T + 200 - i * 15}G .15, ${T + 330}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, con dấu tích nhấc lên rồi đóng mạnh xuống, nét tích vẽ dài ra, ô mật khẩu gật xuống một cái như nói đúng rồi, hai chấm rơi theo sau",
  spec: spec(DUR, {
    khung: { o: "1.75 13.25", r: `${T}L 0, ${T + 100}O 4.5, ${T + 125}L 4.5, ${T + 280}G -.9, ${T + 420}G 0`, ty: `${T}L 0, ${T + 100}O .45, ${T + 125}L .45, ${T + 280}G 0` },
    // Hai bản Duo: chấm phải ngồi sát khoảng hở, nên hai chấm né sang trái từ lúc con dấu nhấc tới khi ô về chỗ.
    ...goCham([5.5, 9], { tu: 5, tre: 90, them: (i) => ({ ...roi(i), tx: `120L 0, 275G ${i ? -0.5 : -0.2}, 560L ${i ? -0.5 : -0.2}, 760G 0` }) }),
    // Mép phải mặt dấu chạm đúng 18: lúc động giữ lùi vào 0,12.
    dau: { o: "14 13", s: `120O .94, 270G .9, 295L .9, ${T}F .97, ${T + 55}O .92, ${T + 210}G 1`, tx: `3L -.12, 780L -.12, 875G -.1, 879L 0`, ty: `120O .1, 270G -1.1, 295L -1.1, ${T}F .5, ${T + 100}O .95, ${T + 125}L .95, ${T + 280}G -.1, ${T + 420}G 0`, r: `120O 6, 270G -20, 295L -20, ${T}F 0` },
    tich: { o: "13.6 13.2", up: "dau", d: `285L 0, 365G .16, ${T + 5}L .16, ${T + 140}O 0`, s: `${T}L 1, ${T + 140}O 1.18, ${T + 300}G 1` },
  }, { tron: true }),
  ve: (() => { const o = oNhap({ y: Y, x: X, nen: HO, ho: HO }); return { outline: o.outline + dia(2), "outline-duo": o["outline-duo"] + dia(1), fill: o.fill + dia(2), "fill-duo": o["fill-duo"] + dia(1) }; })(),
};
