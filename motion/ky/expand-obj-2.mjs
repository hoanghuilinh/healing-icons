import { spec, net, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
const O = "M9.6667 16.3333H14.3333C15.4379 16.3333 16.3333 15.4379 16.3333 14.3333V9.6667C16.3333 8.5621 15.4379 7.6667 14.3333 7.6667L9.6667 7.6667C8.5621 7.6667 7.6667 8.5621 7.6667 9.6667L7.6667 14.3333C7.6667 15.4379 8.5621 16.3333 9.6667 16.3333Z";
const G = ["M21 8.3333V4.3333C21 3.5973 20.4027 3 19.6667 3H15.6667", "M8.3333 21H4.3333C3.5973 21 3 20.4027 3 19.6667V15.6667"];
const gac = (c) => net("g1", G[0], c) + net("g2", G[1], c), dac = (c) => mang("o", O, c) + net("o", O, c);
export const veGac = { outline: net("o", O) + gac(2), "outline-duo": mo(0.3, mang("o", O, 2)) + net("o", O) + gac(1), fill: dac(1) + gac(2), "fill-duo": mo(0.4, dac(2)) + gac(1) };
const am = (s) => s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(-v).toFixed(3) + 0}`);
/** Hai góc khung đi quanh ô. di: góc quay quanh tâm; gan: lùi vào gần ô trên mỗi trục (âm là bước ra); nga: mỗi lính tự ngả quanh góc mình; o: kênh của ô. Mốc đếm bằng khung 60 Hz. */
export const doiGac = (dur, { di, gan, nga, o }) => {
  const p = k60(gan), m = am(p), r = nga && { r: k60(nga) };
  return spec(dur, {
    di: { o: "12 12", r: k60(di) }, g1: { o: "21 3", up: "di", tx: m, ty: p, ...r }, g2: { o: "3 21", up: "di", tx: p, ty: m, ...r },
    o: { o: "12 12", ...Object.fromEntries(Object.entries(o).map(([k, s]) => [k, k60(s)])) },
  }, { tron: true });
};
export default {
  y: "Đổi gác: hai góc khung là hai lính canh, lùi nửa bước rồi đi một phần tư vòng sang hai góc trống, đứng nghiêm dậm chân, lại đi tiếp một phần tư vòng vào đúng chỗ của nhau, ô vuông ở giữa quay đầu nhìn theo",
  spec: doiGac(1000, {
    di: "5S -8, 19S 90, 25L 90, 40S 180", gan: "3S .2, 5L .3, 12S 1.35, 19S 0, 22O -.5, 25S 0, 32.5S 1.35, 40S 0, 43O -.45, 50S 0",
    o: { r: "9L 0, 23S 22, 27L 22, 45S 96, 53S 90", s: "5S 1, 12S .9, 19S 1, 22O .95, 26S 1, 32.5S .92, 40S 1, 43O .94, 52S 1" },
  }),
  ve: veGac,
};
