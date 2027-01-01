import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Ngoặc hắt hơi: hít hai hơi phồng lưng, rồi lưng bật phẳng và cả ngoặc chồm tới bắn mũi tên ra (không thóp ngực, vì lưng lõm cộng mũi tên thành hình trái tim) =====
// n: giữa cạnh phải (lưng) dời ngang, dương là phồng ra sau, âm là lõm vào; m: hai mép (môi) chúm lại và vươn tới, âm là há ra.
const s = (v) => +v.toFixed(2), T = { chop: [3.6667, 12], canh: [[8.3333, 7.3333], [8.3333, 16.6667]], duoi: [13.6667, 12] };
const nguc = ([n, m]) => {
  const x = s(13 - (m > 0 ? 1.5 : -0.3) * m), y = 3.6667 + m, g = m > 0 ? 15 : 15.5, q = s(20.3333 + n), L = (k) => `${x} ${s(12 + k * (12 - y))}`;
  const moi = m ? [`M${L(-1)}Q${g} 3.67 17.67 3.67`, `Q${g} 20.33 ${L(1)}`] : ["M13 3.67H17.67", "H13"];
  return `${moi[0]}A2.67 2.67 0 0 1 20.33 6.33${n ? `C20.33 8 ${q} 7.8 ${q} 12S20.33 16 20.33 17.67` : "V17.67"}A2.67 2.67 0 0 1 17.67 20.33${moi[1]}`;
};
/** moc: n, m, than (cả ngoặc chồm tới trước, âm là sang trái). */
export const hatHoi = (dur, { n, m, than }, ten) => {
  const N = doc("tx", n, dur), M = doc("tx", m, dur), P = dangNe(dur, "n", giuNac(dur, (t) => [N(t), M(t)], [0.25, 0.3]), [0.01, 0.01], { up: "nguoi", tranh: [than] }), ve = (c) => lopDang(P, nguc, "net", c);
  const G = doc("tx", than, dur), K = tenNe(dur, T, ten, [{ P, ve: nguc, dich: (t) => [G(t), 0], moc: than, loc: ([x, y]) => x > 15 && Math.abs(y - 12) < 7, dau: "duoi" }]);
  return { spec: spec(dur, { ...P.bp, nguoi: { o: "12 12", tx: than }, ...nhe(K.bp) }, { tron: true }), ve: noi({ outline: ve(1) + veTen(T, 2), "outline-duo": ve(1) + veTen(T, 1), fill: ve(1) + veTen(T, 2), "fill-duo": mo(0.4, ve(2)) + veTen(T, 1) }, T) };
};
export default {
  y: "Ngoặc hắt hơi: hít một hơi ngắn rồi một hơi dài, mỗi hơi lưng phồng tròn thêm, hai môi chúm lại, mũi tên bị hút vào từng nấc, rồi hắt xì, lưng bật phẳng, cả ngoặc chồm phắt tới thúc đuôi mũi tên bắn vọt ra, hai môi bị hơi thổi bạt rộng, rồi ngoặc sụt sịt lùi về chỗ",
  ...hatHoi(980, {
    n: "85S .5, 120S .3, 225S 1.3, 255L 1.3, 300F -.2, 385O 0, 460L 0, 610S .6, 760S 0", m: "85S .4, 120S .2, 225S .9, 255L .9, 400O -1.4, 465L -1.4, 640S .3, 790S 0", than: "85S .2, 120S 0, 225S .5, 255L .5, 300F -1.7, 395O -3.6, 470L -3.6, 660S .5, 820S 0",
  }, {
    mui: "85S -.9, 120S -.6, 225S -1.8, 283L -1.8, 395O 2.6, 480L 2.6, 700G -.4, 850G 0", duoi: "85S -.8, 120S -.6, 225S -1.8, 300L -1.8, 400O 3.2, 480L 3.1, 710G -.4, 860G 0", cup: "300L 0, 385O 7, 480L 6, 660G 0",
  }),
};
