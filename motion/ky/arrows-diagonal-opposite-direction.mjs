import { spec, net, mang, mo } from "./_dung.mjs";
import { muiCheo, chumCheo, veCheo, yen } from "./arrows-cross.mjs";
const DAI = 10.6667 * Math.SQRT2;
/** a: mũi trên chỉ lên phải; b: mũi dưới chỉ xuống trái (màu 2). */
export const A = muiCheo(1, -1, [13.6667, 3], DAI, 6.0133, DAI + 7), B = muiCheo(-1, 1, [10.3333, 21], DAI, 6.0133, DAI + 7);
const NET_A = net("yen", "M7.6533 3H13.6667V9.0133") + net("yen", "M3 13.6667 13.6667 3"), NET_B = ["M21 10.3333 10.3333 21", "M16.3467 21H10.3333V14.9867"];
const vien = (c) => NET_A + NET_B.map((d) => net("yen", d, c)).join("") + veCheo("a", A) + veCheo("b", B, c);
const DUR = 900;
/** Lưỡi cưa: ngả mạnh nhất ở giữa mỗi nhát, thẳng lại ở hai đầu nhát. */
const MOC = {
  mui: "116.67S -2.1, 133.33L -2.1, 250S 2.3, 266.67L 2.3, 383.33S -1.7, 400L -1.7, 516.67S 2.3, 566.67L 2.3, 733.33S -.4, 850S 0", duoi: "116.67S -1.7, 133.33L -1.7, 266.67S 2.2, 283.33L 2.2, 400S -1.5, 416.67L -1.5, 533.33S 2.2, 583.33L 2.2, 750S -.4, 866.67S 0",
  nghieng: "66.67S 3, 133.33S 0, 200S -6, 266.67S 0, 333.33S 4, 400S 0, 466.67S -5, 550S 0", cup: "116.67S -5, 133.33L -5, 200S 9, 266.67S 0, 383.33S -5, 400L -5, 466.67S 9, 550S 0",
};
export const tre = (o, t) => Object.fromEntries(Object.entries(o).map(([k, m]) => [k, `${t}L 0, ${m.replace(/(^|,)\s*([\d.]+)/g, (_, a, x) => `${a} ${+(+x + t).toFixed(2)}`)}`]));
export default {
  y: "Hai mũi tên kéo cưa ngược chiều nhau: cùng lùi lấy đà, cưa tới một nhát, kéo về, cưa nhát nữa, mình tên ngả theo từng nhát và cánh mũi cụp xoè như răng cưa cắn gỗ, xong thu về chỗ",
  spec: spec(DUR, { yen: yen(DUR), ...chumCheo(DUR, [{ p: "a", H: A, tam: DAI / 2, moc: MOC }, { p: "b", H: B, tam: DAI / 2, moc: tre(MOC, 33.33) }]) }, { tron: true }),
  ve: {
    outline: vien(2), "outline-duo": vien(1),
    fill: mang("yen", "m20.2929 9.6263-8.9596 8.9596v-3.5989c0-.5521-.4479-1-1-1s-1 .4479-1 1v6.0131c0 .5521.4479 1 1 1h6.0131c.5521 0 1-.4479 1-1s-.4479-1-1-1h-3.5989l8.9596-8.9596c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0Z", 2) + veCheo("b", B, 2) + mang("yen", "m12.6667 9.0131c0 .5521.4479 1 1 1s1-.4479 1-1V3c0-.5521-.4479-1-1-1h-6.0131c-.5521 0-1 .4479-1 1s.4479 1 1 1h3.5989L2.2929 12.9596c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l8.9596-8.9596v3.5989Z") + veCheo("a", A),
    "fill-duo": mang("yen", "m12.6667 9.0131c0 .5521.4479 1 1 1s1-.4479 1-1V3c0-.5521-.4479-1-1-1h-6.0131c-.5521 0-1 .4479-1 1s.4479 1 1 1h3.5989L2.2929 12.9596c-.3907.3907-.3907 1.0235 0 1.414.1953.1953.4505.2929.7071.2929s.5117-.0976.7071-.2929l8.9596-8.9596v3.5989Z") + veCheo("a", A) + mo(0.4, mang("yen", "m20.2929 9.6263-8.9596 8.9596v-3.5989c0-.5521-.4479-1-1-1s-1 .4479-1 1v6.0131c0 .5521.4479 1 1 1h6.0131c.5521 0 1-.4479 1-1s-.4479-1-1-1h-3.5989l8.9596-8.9596c.3907-.3907.3907-1.0235 0-1.414s-1.0235-.3907-1.414 0Z", 2), veCheo("b", B, 2)),
  },
};
