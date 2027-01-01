import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Ngoặc hắt hơi: hít hai hơi ngắn rồi thóp ngực bắn mũi tên ra =====
// n: giữa cạnh phải (ngực) dời ngang, dương là ưỡn ra sau, âm là thóp vào; m: hai mép (môi) chúm lại và vươn tới, âm là há ra.
const s = (v) => +v.toFixed(2), T = { chop: [3.6667, 12], canh: [[8.3333, 7.3333], [8.3333, 16.6667]], duoi: [13.6667, 12] };
const nguc = ([n, m]) => {
  const x = s(13 - (m > 0 ? 1.5 : 0.5) * m), y = 3.6667 + m, q = s(20.3333 + n), L = (k) => `${x} ${s(12 + k * (12 - y))}`;
  const moi = m ? [`M${L(-1)}Q15 3.67 17.67 3.67`, `Q15 20.33 ${L(1)}`] : ["M13 3.67H17.67", "H13"];
  return `${moi[0]}A2.67 2.67 0 0 1 20.33 6.33${n ? `C20.33 8.3 ${q} 8.6 ${q} 12S20.33 15.7 20.33 17.67` : "V17.67"}A2.67 2.67 0 0 1 17.67 20.33${moi[1]}`;
};
/** moc: n, m, than (cả ngoặc chồm tới trước, âm là sang trái). */
export const hatHoi = (dur, { n, m, than }, ten) => {
  const N = doc("tx", n, dur), M = doc("tx", m, dur), P = dangNe(dur, "n", (t) => [N(t), M(t)], [0.25, 0.3], { up: "nguoi", tranh: [than] }), ve = (c) => lopDang(P, nguc, "net", c);
  return { spec: spec(dur, { ...P.bp, nguoi: { o: "12 12", tx: than }, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: noi({ outline: ve(1) + veTen(T, 2), "outline-duo": ve(1) + veTen(T, 1), fill: ve(1) + veTen(T, 2), "fill-duo": mo(0.4, ve(2)) + veTen(T, 1) }, T) };
};
export default {
  y: "Ngoặc hắt hơi: hít một hơi ngắn rồi một hơi dài, mỗi hơi miệng há thêm, ngực ưỡn ra, mũi tên bị hút vào từng nấc, rồi hắt xì, ngực thóp phập vào thúc đuôi mũi tên, hai môi chúm tới, mũi tên bắn vọt ra, ngoặc chồm theo rồi sụt sịt về chỗ",
  ...hatHoi(980, {
    n: "85S .5, 120S .3, 225S 1, 255L 1, 300F -.6, 385O -2.8, 450L -2.7, 610S .9, 760S -.2, 880S 0", m: "85S -.6, 120S -.4, 225S -1.3, 262L -1.3, 385O 1.6, 450L 1.6, 620S -.3, 780S 0", than: "120S 0, 225S .5, 255L .5, 300F -.66, 385O -2.1, 460L -2, 640S .3, 800S 0",
  }, {
    mui: "85S -1.5, 120S -1.2, 225S -3, 255L -3, 300S -2.9, 395O 2.4, 480L 2.3, 700G -.4, 850G 0", duoi: "85S -1.4, 120S -1.1, 225S -2.9, 300L -2.9, 400O 3.4, 480L 3.3, 710G -.4, 860G 0", cup: "300L 0, 385O 7, 480L 6, 660G 0",
  }),
};
