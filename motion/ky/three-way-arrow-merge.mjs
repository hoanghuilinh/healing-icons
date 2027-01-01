import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doi } from "./focus.mjs";
// Gập ô: hai chân bên là nét thẳng quay quanh điểm nằm giữa thân, đầu tròn vừa khít bề dày của thân nên khép, mở không bướu, không hở, chân luôn dài bằng hình nghỉ.
// Khúc cong lấp nách (tf, pf) đứng yên, chỉ tắt lúc chân khép quá KHIT độ, khi đó chân đã che chỗ ấy.
const T = { chop: [12, 2.3333], canh: [[7.6667, 6.6667], [16.3333, 6.6667]], duoi: [12, 20.6667] }, GOC = "12 11.6667", KHIT = 3.5;
const nach = (moc, dur) => { const f = doc("r", moc, dur), t = Array.from({ length: dur * 2 }, (_, i) => i / 2), a = t.find((x) => f(x) > KHIT), b = t.findLast((x) => f(x) > KHIT); return `0L 1, ${a}L 1, ${a + 1}L 0, ${b}L 0, ${b + 1}L 1`; };
/** trai, phai: hai chân khép vào bao nhiêu độ (âm là xoạc ra); nhun: cả hình dời lên bao nhiêu; ten: mốc mũi tên so với chỗ nhập. */
export const gapO = (dur, { trai, phai, nhun }, ten) => {
  const K = Object.fromEntries(Object.entries(nhe(tenKeo(dur, T, ten))).map(([k, v]) => [k, { ...v, up: "than" }]));
  return spec(dur, { than: { o: GOC, ty: doi(nhun, (v) => -v) }, ...K, t: { o: GOC, up: "than", r: doi(trai, (v) => -v) }, p: { o: GOC, up: "than", r: phai }, tf: { o: GOC, up: "than", op: nach(trai, dur) }, pf: { o: GOC, up: "than", op: nach(phai, dur) } }, { tron: true });
};
const chan = (c) => [["t", -1], ["p", 1]].map(([k, h]) => net(`${k}f`, `M12 10.5627c0 .7066 ${h * 0.2813} 1.3853 ${h * 0.7813} 1.8853`, c) + net(k, `M12 11.6667l${h * 7.3333} 7.3333`, c)).join("");
const ve = (c, dau) => veTen(T, c, (p, d, them) => (p.startsWith("canh") === dau ? net(p, d, c, them) : "")), hai = chan(2) + ve(2, false) + ve(1, true);
export default {
  y: "Gập ô: hai chân xoạc rộng, thân hơi chùng xuống, rồi hai chân khép phập vào gần chân giữa, ba dòng dồn thành một thân dài, mũi vọt lên, xong chân trái bật mở ra trước, chân phải mở theo sau, nhún một cái rồi đứng yên",
  spec: gapO(900, {
    trai: "150S -7, 175L -7, 330F 18, 365O 20.5, 440L 20.5, 615S -4, 765S .8, 860S 0", phai: "150S -7, 175L -7, 330F 18, 365O 20.5, 475L 20.5, 655S -4, 795S .8, 870S 0",
    nhun: "150S -.3, 175L -.3, 330S -.7, 480L -.7, 700S .15, 850S 0",
  }, { mui: "150S -.15, 185L -.15, 375G 1.8, 500L 1.8, 740S -.2, 870S 0", duoi: "150S 0, 330S -.1, 500L -.1, 700S 0", cup: "150S -5, 200L -5, 320S 9, 460S 0" }),
  ve: { outline: hai, "outline-duo": chan(1) + ve(1, false) + ve(1, true), fill: hai, "fill-duo": mo(0.4, chan(2), ve(2, false)) + ve(1, true) },
};
