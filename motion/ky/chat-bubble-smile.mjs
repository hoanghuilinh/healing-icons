import { spec, net, AN } from "./_dung.mjs";
import { vuong } from "./chat-bubble-quote.mjs";
const so = (n) => +n.toFixed(4);
/** Nửa miệng: cung tròn từ đáy (cx, cy + R) vòng lên bên phải (h = 1) hay trái (h = -1) hết `do_` độ, chẻ khúc 6 độ cho Chromium đo `d` đúng. */
export const nuaMieng = (cx, cy, R, h, do_) => { const n = Math.ceil(do_ / 6), p = (a) => `${so(cx + h * R * Math.sin(a))} ${so(cy + R * Math.cos(a))}`; return `M${cx} ${so(cy + R)}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${h > 0 ? 0 : 1} ${p((((i + 1) / n) * do_ * Math.PI) / 180)}`).join(""); };
export const HET = 78;
/** Giá trị `d` để mỗi nửa miệng dài `a` độ (máy chạy nhân d với 1,01). */
export const dai = (a) => so((1 - a / HET) / 1.01);
/** Miệng vẽ từ giữa ra hai bên (yen: hình nghỉ; mt, mp: hai nửa lúc động), dày đều dù mím hay cười toét. */
export const mieng = (yen, cx, cy, R) => {
  const T = nuaMieng(cx, cy, R, -1, HET), P = nuaMieng(cx, cy, R, 1, HET);
  const n = (p, d, them = "") => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${them}/>`;
  return { phu: (c) => net("yen", yen, c) + net("mt", T, c, AN) + net("mp", P, c, AN), lo: n("yen", yen) + n("mt", T, AN) + n("mp", P, AN) };
};
/** Track đổi giữa hình nghỉ và hình động. */
export const doiNghi = (dur) => ({ dong: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, nghi: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` });
const DUR = 920, OP = doiNghi(DUR), N = dai(45);
// Mím còn 10 độ mỗi bên, bung ra 75 độ, mỗi tiếng cười khép lại một chút.
const m = { o: "12 11", up: "than", op: OP.dong, d: `0L ${N}, 150G ${dai(11)}, 200L ${dai(11)}, 340O ${dai(75)}, 420G ${dai(65)}, 500G ${dai(74)}, 580G ${dai(63)}, 650G ${dai(68)}, 840G ${N}`, ty: "150G .5, 200L .5, 340O -.1, 650L -.1, 840G 0", s: "200L 1, 340O 1.1, 650L 1.08, 840G 1" };
export default {
  y: "Miệng mím lại nhỏ xíu nín cười rồi bật cười toét rộng, bong bóng rung lên từng tiếng ha ha nhỏ dần rồi yên",
  spec: spec(DUR, {
    yen: { o: "12 11", up: "than", op: OP.nghi }, mt: m, mp: m,
    than: { o: "12 15", ty: "150G .5, 215L .5, 330O -1.6, 415G .2, 495G -1.3, 575G .1, 650G -.7, 760G 0", r: "215L 0, 330O -4, 415G 3, 495G -3, 575G 2, 650G -1.2, 760G 0", sy: "150G .96, 215L .96, 330O 1.02, 415G .98, 495G 1.01, 575G 1" },
  }, { tron: true }),
  ve: vuong(mieng("M15.536 12.2027c-1.952 1.952-5.1187 1.952-7.0707 0", 12, 8.6667, 5)),
};
