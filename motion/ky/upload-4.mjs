import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { tenDung, veDung } from "./upload-2.mjs";
// Khay là chảo: nghiêng, nhấc bằng transform `khay`; đáy võng và hai vành toè là dáng, một đường liền gồm cung tròn.
const T = { chop: [12, 3.6667], canh: [[16.6667, 8.3333], [7.3333, 8.3333]], duoi: [12, 13.6667] }, R = 2.6667, RAD = Math.PI / 180, s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** vong: đáy võng xuống (âm là vồng lên); toe: hai vành ngả ra (độ, âm là chụm vào). */
const chao = ([vong, toe]) => {
  if (!vong && !toe) return "M20.3333 15.6667v2c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667v-2";
  const c = [6.3333, 17.6667], pd = (2 * Math.atan(vong / 5.6667)) / RAD, P = (a) => [c[0] + R * Math.cos(a * RAD), c[1] + R * Math.sin(a * RAD)], a = P(180 - toe), b = P(90 + pd), t = [a[0] - 2 * Math.sin(toe * RAD), a[1] - 2 * Math.cos(toe * RAD)], w = ([x, y]) => `${s(x)} ${s(y)}`, soi = ([x, y]) => [24 - x, y], r = s((12 - b[0]) / Math.sin(Math.abs(pd) * RAD));
  return `M${w(t)}L${w(a)}A2.67 2.67 0 0 0 ${w(b)}${Math.abs(pd) < 0.2 ? `L${w(soi(b))}` : `A${r} ${r} 0 0 ${vong > 0 ? 0 : 1} ${w(soi(b))}`}A2.67 2.67 0 0 0 ${w(soi(a))}L${w(soi(t))}`;
};
/** khay: { ty, r, vong, toe }; ten: mốc mũi tên (mui, duoi, nghieng, cup). */
export const hatChao = (dur, { vong, toe, ...khay }, ten, nac = [0.2, 2]) => {
  const f = [vong, toe].map((m) => doc("tx", m, dur)), F = dangNe(dur, "c", giuNac(dur, (t) => f.map((g) => g(t)), nac), [0.001, 0.001], { up: "khay", tranh: Object.values(khay) }), day = (c) => lopDang(F, chao, "net", c);
  return { spec: spec(dur, { khay: { o: "12 18", ...khay }, ...F.bp, ...tenDung(dur, T, ten) }, { tron: true }), ve: { outline: day(1) + veDung(T, 2), "outline-duo": day(1) + veDung(T, 1), fill: day(1) + veDung(T, 2), "fill-duo": mo(0.4, day(2)) + veDung(T, 1) } };
};
export default {
  y: "Xóc chảo hất bánh: chảo chúi sang trái hạ xuống lấy đà, rồi giật ngửa vọt lên thúc vào đuôi mũi tên, mũi tên bay bổng chao nghiêng trên không, chảo hạ xuống ngay ngắn chờ sẵn, mũi tên rơi tõm vào lòng, đáy chảo trĩu xuống đỡ rồi nâng nó về chỗ",
  ...hatChao(940, {
    ty: "165S .9, 190L .9, 258F -2.3, 300O -2.6, 440S -.4, 588S -1.6, 665O .8, 820S 0", r: "165S -4.5, 190L -4.5, 275S 7, 310O 9, 460S -2, 590S 0", vong: "165S .5, 190L .5, 262S 0, 592L 0, 665O 1, 700L 1, 850S 0", toe: "165S -4, 190L -4, 290S 8, 440S 0, 592L 0, 665O -9, 700L -9, 850S 0",
  }, {
    mui: "165S -1.2, 246L -1.2, 262L -.5, 375O 2.4, 450L 2.4, 600F -1.6, 665O -3.3, 700L -3.2, 850S 0", duoi: "165S -2.5, 246L -2.5, 262L -1.8, 395O 4.4, 450L 4.3, 600F -2.8, 665O -5.4, 700L -5.3, 850S 0", nghieng: "165S -5, 236L -5, 390O 9, 450L 9, 610S -3, 740S 1, 860S 0", cup: "236L 0, 290S 8, 400O -5, 480L -5, 620S 4, 700O -5, 850S 0",
  }),
};
