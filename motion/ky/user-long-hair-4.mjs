import { spec, mang } from "./_dung.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
const V = nguoiToc([]), bui = (ten) => ten.map((n, i) => mang(n, `M${i ? 18.6667 : 5.3333} 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z`)).join("");
/** Hai búi tóc quanh tâm đầu. Mỗi mốc: "ms+cong góc xa" (góc: xoay quanh đầu về phía tai, xa: rời đầu ra bao nhiêu, "cham" là chạm: khe còn 0,8). bt, bp cho ba bản, dt, dp cho Fill Duo vì đầu bản đó nhỏ hơn 0,67. */
export const haiBui = (trai, phai, them = [{}, {}]) => {
  const p = {};
  for (const [i, moc] of [trai, phai].entries()) for (const [ten, khe] of [["b", 1.4281], ["d", 2.0948]]) {
    const b = i ? 1 : -1, M = moc.split(",").map((m) => m.trim().split(" "));
    const xa = ([, g, x, s = 1]) => (x === "cham" ? 0.82 - khe + 8.4 * (1 - s) : +x), noi = (f) => M.map((m) => `${m[0]} ${f(m).toFixed(4)}`).join(", ");
    const huong = (m) => ((45 - +m[1]) * Math.PI) / 180;
    p[ten + (i ? "p" : "t")] = { o: "12 8.6667", up: "dau", r: noi((m) => b * m[1]), tx: noi((m) => b * xa(m) * Math.cos(huong(m))), ty: noi((m) => -xa(m) * Math.sin(huong(m))), ...them[i] };
  }
  return p;
};
export default {
  y: "Hai búi tóc là hai quả của con lắc Newton: búi trái nhấc ra rồi gõ cộp vào đầu, lực truyền qua đầu hất búi phải văng ra, búi phải rơi về gõ trả, búi trái nảy nhẹ một cái rồi yên",
  spec: spec(960, {
    root: { o: "12 22.3333", ty: "120O .85, 760L .85, 930G 0" },
    dau: { o: "12 14.6667", r: "285L 0, 400O 2, 565L 2, 690O -3.5, 760L -3.5, 900G 0", tx: "285L 0, 565L 0, 690O -.4, 760L -.4, 900G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "285L 0, 400O .5, 565L .5, 690O -.5, 760L -.5, 900G 0" },
    ...haiBui("165G 20 1.35, 190L 20 1.35, 285F 0 cham, 318L 0 cham, 400O 0 0, 590L 0 0, 720O 9 .7, 745L 9 .7, 850G 0 -.1, 925G 0 0", "305L 0 0, 425O 21 .95, 465L 21 .95, 565F 0 cham, 598L 0 cham, 680O 0 0"),
    vai: { o: "12 22.3333", tx: "300L 0, 420O .5, 585L .5, 700O -.5, 770L -.5, 910G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(V).map(([s, v]) => [s, v + bui(s === "fill-duo" ? ["dt", "dp"] : ["bt", "bp"])])),
};
