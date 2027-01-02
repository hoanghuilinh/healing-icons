import { spec, mang, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
/** Dây bola: q quay cả cặp chấm ngoài quanh chấm giữa, xa: hai chấm ra xa (dương) hay thu gần (âm) tâm; giua: kênh của chấm giữa; tung: dãy mốc cả dây bay lên xuống. Mốc đếm bằng khung 60 Hz. */
export const bola = (dur, quay, xa, giua, tung) => {
  const am = xa.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${-v + 0}`);
  return spec(dur, { ...(tung ? { root: { o: "12 12", ty: k60(tung) } } : {}), q: { o: "12 12", r: k60(quay), deu: 180 }, t: { o: "4.3333 12", up: "q", tx: k60(am) }, p: { o: "19.6667 12", up: "q", tx: k60(xa) }, g: { o: "12 12", ...Object.fromEntries(Object.entries(giua).map(([k, m]) => [k, k60(m)])) } }, { tron: true });
};
const CHAM = [["g", 12], ["t", 4.3333], ["p", 19.6667]], tron = (x, r) => `M${+(x - r).toFixed(4)} 12a${r} ${r} 0 1 1 ${+(2 * r).toFixed(4)} 0a${r} ${r} 0 1 1 ${+(-2 * r).toFixed(4)} 0Z`;
const ve = (c) => CHAM.map(([p, x], i) => mang(p, tron(x, 1.6667), i ? 1 : c)).join("");
export const VE = { outline: ve(2), "outline-duo": ve(1), fill: ve(2), "fill-duo": mo(0.4, mang("g", tron(12, 1.6667), 2)) + CHAM.slice(1).map(([p, x]) => mang(p, tron(x, 1.6667))).join("") };
export default {
  y: "Dây bola: hai chấm ngoài thu vào vặn ngược lấy đà, rồi văng ra vung nửa vòng quanh chấm giữa, lướt qua trên và dưới nó thì chấm giữa phình lên, hai chấm đổi hẳn chỗ cho nhau rồi đứng yên",
  spec: bola(900, "8S -22, 9L -22, 27S 190, 34S 177, 41S 180", "8S -1.8, 9L -1.8, 18S 1.7, 28S -.6, 38S 0", { s: "8S .84, 9L .84, 18S 1.38, 28S .92, 38S 1" }),
  ve: VE,
};
