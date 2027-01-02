import { doc, spec } from "./_td.mjs";
import { AN, net } from "../ky/_dung.mjs";
import { dop, veDop } from "../ky/repeat.mjs";
import { duoiRoi } from "../ky/repeat-3.mjs";
import { nacTheo, netNac } from "../ky/redo-2.mjs";
import { k60 } from "../ky/repeat-2.mjs";
const DUR = 1100;
// Đuôi là cây roi: góc uốn (nghỉ 90) và đoạn thẳng sau góc bo (nghỉ 1).
const U = doc("tx", k60("0L 90, 7S 96, 10L 96, 15O -32, 19L -32, 27S 92, 41L 90, 45O -48, 50L -48, 60S 90"), DUR), D = doc("tx", k60("0L 1, 10L 1, 15O 3, 19L 3, 27S 1, 41L 1, 45O 4, 50L 4, 60S 1"), DUR);
const N = nacTheo(DUR, (t) => `${Math.round(U(t) / 7.5) * 7.5}|${Math.round(D(t) * 2) / 2}`.replace("-0|", "0|"), "q", "vong");
// Dáng nghỉ của đuôi chỉ hiện từ 1 ms, không chồng lên hình nghỉ.
N.parts.qy.op = N.parts.qy.op.replace(/^0L 1/, "0L 0, 1L 1") + `, ${DUR - 3}L 1, ${DUR - 2}L 0`;
const nghi = (k) => { const [p, d] = k.split("|").map(Number); return `M3 12.33V15.67${duoiRoi(3, 15.6667, 90, p, d)}`; };
const K = dop(DUR, {
  ngoam: k60("7S -2.4, 9L -2.4, 13S 4.2, 17L 4.2, 25S -2.2, 28L -2.2, 32F 3.9, 41L 3.9, 46O -2.6, 60S 0"), ha: k60("7S 18, 10L 18, 15S -10, 19S 0, 25S 18, 28L 18, 33S -14, 41L -14, 46O 14, 58S 0"),
  vong: { o: "12 12", s: k60("7S .97, 14S 1, 25S .96, 32S .96, 37O 1.14, 41L 1.14, 46S .94, 60S 1"), tx: k60("7S 1, 14F -.8, 25S .8, 32F -.3, 41L -.3, 47O 4.2, 51L 4.2, 64S 0"), r: k60("7S 3, 14F -3, 25S 3, 32F 0, 41L 0, 47O 11, 51L 11, 62S -2, 66S 0"), ty: k60("32L 0, 37O -1.4, 41L -1.4, 47S -.6, 60S 0") },
});
export default {
  y: "Mũi tên vồ đuôi mình: vồ cú đầu thì đuôi vẩy tung ra ngoài khung né được, đuôi cuộn về thì cú sau ngoạm trúng, cả khung liền mạch phồng căng nẩy lên, rồi đuôi quất văng khỏi miệng, khung ngã lùi sang phải, đuôi cuộn lại và khung về chỗ",
  spec: spec(DUR, { ...K, ...N.parts }, { tron: true }),
  ve: veDop((c) => net("qy", nghi("90|1"), c, AN) + netNac(N.nac, "q", nghi, c)),
};
