import { gon, hopVach, khoangDau } from "./rect-layout-grid-3.mjs";
// Vạch ngang là ray đứng yên, vách dọc là tấm rèm. Dáng [đầu rèm dời, chân rèm dời, bụng rèm trễ]: dương là sang phải.
const X = 15.6667, Y = 9.6667, D = 20.3333;
const rem = ([a, b, c], y1, y2, dx, noi) => { const f = (y) => { const u = (y - Y) / (D - Y); return X + dx + a + (b - a) * u + 4 * c * u * (1 - u); }; return `${noi}${gon(f(y1))} ${y1}Q${gon(2 * f((y1 + y2) / 2) - (f(y1) + f(y2)) / 2)} ${gon((y1 + y2) / 2)} ${gon(f(y2))} ${y2}`; };
const H = {
  net: (v, dai) => `M${2.3333 - dai} ${Y}H${21.6667 + dai}${rem(v, Y, D + dai, 0, "M")}`,
  nhat: (_, no) => ({ tinh: khoangDau(no, Y) }),
  dac: () => ({ tinh: khoangDau(1, 10.6667) }),
  dam: (v) => ({ tinh: "M18.9 9.6667H22.6667V17.6667C22.6667 19.6888 21.0223 21.3333 19 21.3333H18.9ZM14.6667 2.6667H19C21.0223 2.6667 22.6667 4.3112 22.6667 6.3333V9.7H14.6667Z", dong: `${rem(v, Y, 21.3333, -1, "M")}H18.9L20.7 19V${Y}Z` }),
};
/** dau, chan: mốc đầu rèm, chân rèm dời ngang; bung: bụng rèm phồng. */
export const keoRem = (dur, { dau, chan, bung, khung }) => hopVach(dur, H, { moc: [dau, chan, bung], nac: [0.3, 0.3, 0.5], khung });
export default {
  y: "Kéo rèm trên ray: đầu rèm nhích sang phải lấy đà rồi bị kéo phăng dọc ray sang trái, thân rèm căng gió cong lại, chân rèm lết theo sau rồi văng tới quét vào vách trái làm hộp giật, rèm đu về, đầu đi trước chân đi sau, lố một chút rồi buông thẳng",
  ...keoRem(920, {
    dau: "130S 1.3, 170L 1.3, 385G -8.6, 500L -8.6, 705S .5, 820S 0", chan: "170S 1, 205L 1, 430S -10.1, 485L -10.1, 755S .7, 870S 0", bung: "175L 0, 275S 1.5, 400S 0, 450S -.5, 540S 0, 630S -1, 760S 0",
    khung: { tx: "400L 0, 455O -.85, 490L -.85, 640S .35, 780S 0" },
  }),
};
