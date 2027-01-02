import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { nhan } from "./grid-empty-obj-bottom-left.mjs";
// Trải thảm: hai hàng, mỗi hàng một cuộn tròn (1 trên, 2 dưới) và hai dòng là tấm thảm. Dòng = thân phẳng co giãn quanh đầu phải + nửa đầu tròn bên trái chạy rời, nên đổi độ dài liên tục mà đầu nét vẫn tròn.
const XV = 6.6667, YV = { 1: 6.6667, 2: 17.3333 }, DONG = { 1: [5, 9], 2: [15, 19] }, TRAI = 14, PHAI = 20.3333;
const dia = (y, r) => `M${XV - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
// Lỗ của vòng mở trước, đóng sau vành động (xem nhipVong ở circle-arrow-down.mjs).
const yen = (dur) => ({ o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` }), day = (m, r) => m.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(1 + v / r).toFixed(4)}`);
/** hang: { 1: { lan, cuon, day, dat, cao }, 2: ... }. lan: vòng lăn sang phải bao nhiêu, cuon: mép trái tấm thảm lùi sang phải bao nhiêu, day: cuộn dày thêm bao nhiêu (nét vẫn 2), dat: cả hai dòng dạt ngang, cao: vòng nhấc dọc. them: sửa, thêm bộ phận trước khi ghép. Mốc đếm bằng khung 60 Hz. */
export const traiTham = (dur, hang, them = (bp) => bp) => {
  const bp = { yen: yen(dur), yend: yenNghi(dur) }, op = hienDong(dur);
  for (const [i, { lan, cuon, day: d, dat, cao }] of Object.entries(hang)) {
    const o = `${XV} ${YV[i]}`, di = { tx: k60(lan), ...(cao ? { ty: k60(cao) } : {}) }, X = dat ? { tx2: k60(dat) } : {};
    for (const [n, r] of [["n", 4.3333], ["l", 2.3333], ["g", 3.3333], ["f", 4]]) bp[n + i] = { o, ...di, s: k60(day(d, r)), ...(n === "n" ? { op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` } : {}) };
    bp["t" + i] = { o: `${PHAI} 12`, sx: k60(nhan(-1, cuon).replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${+(1 + v / (PHAI - TRAI)).toFixed(4)}`)), ...(dat ? { tx: k60(dat) } : {}), op };
    bp["m" + i] = { o: "12 12", tx: k60(cuon), ...X, op }; bp["p" + i] = { o: "12 12", ...(dat ? { tx: k60(dat) } : {}), op };
  }
  return spec(dur, them(bp), { tron: true });
};
// Đầu tròn kèm một mấu hẹp hơn 0,15 mỗi bên chui vào thân: không hở sọc ở chỗ nối, mép không bị tô hai lần.
export const dong = (c) => net("yend", "M14 5H20.3333M14 9H20.3333M14 15H20.3333M14 19H20.3333", c) + [1, 2].map((i) => mang("t" + i, DONG[i].map((y) => `M${TRAI} ${y - 1}H${PHAI}v2H${TRAI}Z`).join(""), c, AN) + [["m", TRAI, 0, 0.7], ["p", PHAI, 1, -0.7]].map(([n, x, q, g]) => mang(n + i, DONG[i].map((y) => `M${x} ${y - 1}a1 1 0 0 ${q} 0 2v-.15h${g}v-1.7h${-g}Z`).join(""), c, AN)).join("")).join("");
const hai = (f) => [1, 2].map(f).join("");
export const veTham = (D = dong) => {
  const vong = net("yen", hai((i) => dia(YV[i], 3.3333))) + khoet(hai((i) => den("l" + i, dia(YV[i], 2.3333))), hai((i) => mang("n" + i, dia(YV[i], 4.3333), 1, AN)), "v");
  return {
    outline: D(2) + vong, "outline-duo": mo(0.3, hai((i) => mang("g" + i, dia(YV[i], 3.3333), 2))) + D(1) + vong,
    fill: D(2) + hai((i) => mang("f" + i, dia(YV[i], 4))), "fill-duo": mo(0.4, D(2)) + hai((i) => mang("f" + i, dia(YV[i], 4))),
  };
};
/** Cả dãy mốc muộn hơn k khung hình. */
export const muon = (k, o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, `${k}L 0, ` + m.replace(/([\d.]+)(?=[OGFPSL] )/g, (x) => +x + k)]));
const H = { lan: "7S -1.1, 9L -1.1, 19S 6, 22L 6, 31S -1, 39S .25, 46S 0", cuon: "7S -.5, 9L -.5, 19S 5.5, 22L 5.5, 31S -.8, 39S .2, 46S 0", day: "9L 0, 19S .6, 22L .6, 31S -.15, 39S 0", dat: "24L 0, 32S 1, 35L 1, 43S 0" }, DUR = 950;
export default {
  y: "Trải thảm: vòng tròn hàng trên lùi lấy đà rồi lăn sang phải cuốn hai dòng ngắn lại, cuộn dày lên, rồi lăn về một mạch trải hai dòng dài ra căng thẳng; hàng dưới làm theo sau một nhịp",
  spec: traiTham(DUR, { 1: H, 2: muon(8, H) }),
  ve: veTham(),
};
