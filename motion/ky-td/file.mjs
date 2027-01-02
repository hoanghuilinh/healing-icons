import { spec } from "./_td.mjs";
import goc, { gap } from "../ky/file.mjs";
const DUR = 980;
// Góc gập chỉ phất nửa chừng (dưới 0,55 thì ba nét dính thành cục, không lật hẳn ra ngoài), nên không cần cung bo phía ngoài; mốc đứng yên thì bỏ bớt cho nhẹ.
const { gc: _, ...goc4 } = gap(DUR, "110L 1, 290O .55, 430S 1.1, 570S .55, 610L .55, 750F 1.1, 890G 1");
const gon = (s) => { const m = s.split(", ").map((x) => x.replace(/ (.*)/, (_, g) => ` ${+(+g).toFixed(3)}`)), v = (i) => m[i].split(" ")[1]; return m.filter((_, i) => !i || i === m.length - 1 || v(i) !== v(i - 1) || v(i) !== v(i + 1)).join(", "); };
export default {
  y: "Một luồng gió thổi tờ giấy bổng lên khỏi khung, góc gập phất phơ, tờ giấy chao hẳn sang trái rồi sang phải như giấy rơi, đáp xuống và góc gập ép lại nếp cũ",
  spec: spec(DUR, {
    than: { o: "12 12", tx: "90O .5, 110L .5, 330G -3.4, 560S 3.2, 730S -.5, 880G 0", ty: "90O .7, 110L .7, 330O -3.6, 445S -2, 560S -2.9, 720F 0, 790O .7, 920G 0", r: "90O -2, 110L -2, 330G 14, 560S -13, 730S 2.5, 880G 0" },
    ...Object.fromEntries(Object.entries(goc4).map(([n, p]) => [n, Object.fromEntries(Object.entries(p).filter(([k]) => k !== "op").map(([k, s]) => [k, k === "o" || k === "up" ? s : gon(s)]))])),
  }, { tron: true }),
  ve: goc.ve,
};
