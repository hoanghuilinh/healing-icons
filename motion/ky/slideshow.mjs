import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
const CHAM = [["c1", 6.6667, 1.3333], ["c2", 12, 1.6667], ["c3", 17.3333, 1.3333]], tron = (x, r) => `M${+(x - r).toFixed(4)} 21.3333a${r} ${r} 0 1 1 ${+(2 * r).toFixed(4)} 0a${r} ${r} 0 1 1 ${+(-2 * r).toFixed(4)} 0Z`;
// Màn là hai nửa chồng nhau ở giữa, mỗi nửa vẽ dài quá tim rồi bị cắt ở tim: đẩy hai nửa vào ra thì màn hẹp rộng mà góc bo và nét giữ nguyên.
const NUA = {
  net: ["M21 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V14.3333C2.3333 15.8061 3.5272 17 5 17H21", "M3 3.6667H19C20.4728 3.6667 21.6667 4.8606 21.6667 6.3333V14.3333C21.6667 15.8061 20.4728 17 19 17H3"],
  to: ["M21 2.6667H5C2.9749 2.6667 1.3333 4.3083 1.3333 6.3333V14.3333C1.3333 16.3584 2.9749 18 5 18H21Z", "M3 2.6667H19C21.0251 2.6667 22.6667 4.3083 22.6667 6.3333V14.3333C22.6667 16.3584 21.0251 18 19 18H3Z"],
};
const cham = (c) => CHAM.map(([n, x, r]) => mang(n, tron(x, r), c)).join("");
/** hep: mỗi bên thu vào bao nhiêu (âm là rộng ra); m: kênh cả màn; c: kênh của ba chấm trái, giữa, phải. Mốc đếm bằng khung 60 Hz. */
export const lat = (dur, { hep, m, c }) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([n, v]) => [n, k60(v)])), am = hep.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, e, v) => `${e} ${-v + 0}`), up = m ? { up: "m" } : {};
  return spec(dur, { ...(m ? { m: { o: "12 10.3333", ...k(m) } } : {}), l: { o: "12 10.3333", ...up, tx: k60(hep) }, p: { o: "12 10.3333", ...up, tx: k60(am) }, ...Object.fromEntries(CHAM.map(([n, x], i) => [n, { o: `${x} 21.3333`, ...k(c[i]) }])) });
};
// Hai nửa chồng nhau một sợi ở tim; mảng tô có thêm miếng lót nằm khuất bên trong để không hở sợi mà mép trên dưới không đậm lên.
const CAT = ["M12.15 -12H36V36H12.15Z", "M11.85 -12H-12V36H11.85Z"], man = (ve, id) => ["l", "p"].map((n, i) => khoet(den("m", CAT[i]), ve(n, i), id + n)).join("");
const dac = (c, hinh, id, lot = "M11.2 3H12.8V17.6667H11.2Z") => man((n, i) => mang(n, hinh[i], c), id) + mang("m", lot, c);
export const veMan = {
  outline: cham(2) + man((n, i) => net(n, NUA.net[i]), "a"),
  "outline-duo": mo(0.3, dac(2, NUA.net.map((d) => d + "Z"), "b", "M11.2 4.2H12.8V16.4667H11.2Z")) + cham(1) + man((n, i) => net(n, NUA.net[i]), "a"),
  fill: cham(2) + dac(1, NUA.to, "a"),
  "fill-duo": cham(1) + mo(0.4, dac(2, NUA.to, "b")),
};
export default {
  y: "Đèn chiếu phim: màn căng rộng một chút rồi lật tách một tấm, hẹp lại rồi bật rộng ra, chấm bên phải phình lên thay chấm giữa, lật tấm nữa thì tới chấm trái, lật tấm cuối thì chấm giữa phình lại",
  spec: lat(950, {
    hep: "5S -.9, 12S 5.5, 13L 5.5, 20S -.9, 26S 4.8, 27L 4.8, 34S -.7, 40S 3.6, 41L 3.6, 48S -.3, 55S 0",
    c: [{ s: "9L 1, 15S .8, 24L .8, 30S 1.65, 38L 1.65, 44S .9, 52S 1" }, { s: "5S 1.15, 9L 1.15, 15S .68, 38L .68, 45S 1.22, 53S 1" }, { s: "9L 1, 16S 1.65, 24L 1.65, 30S .8, 42L .8, 51S 1" }],
  }),
  ve: veMan,
};
