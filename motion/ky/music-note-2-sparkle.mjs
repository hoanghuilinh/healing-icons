import { spec, net, mang, mo } from "./_dung.mjs";
import { uon } from "./feather-2-plus.mjs";
// ===== Nốt đuôi cong dùng chung cho họ music-note-2-* =====
// Cuống và đầu nốt là một khối cứng lắc quanh tâm đầu nốt; đuôi cờ mềm, uốn ở hai khớp (đỉnh cuống, giữa cờ). Không co giãn nên nét giữ độ dày.
const doi = (d, dx) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${+(+a + dx).toFixed(4)} ${b}`);
/** Động tác. lac: góc lắc của nốt; go: đầu nốt nhấc (âm) và gõ xuống (dương); co1, co2: góc cờ ở đỉnh cuống và ở giữa cờ, dương là rũ xuống. huong: hướng của go (mặc định thẳng xuống). dx: cả nốt lệch ngang so với music-note-2-sparkle (music-note-2-plus: 1). */
export const dongNot = (dur, { dx = 0, lac, go, co1, co2, huong = [0, 1] }) => {
  const { doan: [not, g1, g2] } = uon(dur, [[6.75 + dx, 13.25, lac, go], [9.75 + dx, 1.75, co1], [11 + dx, 3.35, co2]], huong);
  return { not, co1: g1, co2: g2 };
};
const tron = (r) => { const k = r * 0.5523, [a, b, c, d] = [6.75 - r, 6.75 - k, 6.75 + k, 6.75 + r], [e, f, g, h] = [13.25 - r, 13.25 - k, 13.25 + k, 13.25 + r]; return `M${d} 13.25C${d} ${g} ${c} ${h} 6.75 ${h}C${b} ${h} ${a} ${g} ${a} 13.25C${a} ${f} ${b} ${e} 6.75 ${e}C${c} ${e} ${d} ${f} ${d} 13.25Z`; };
const DAU = tron(3), CUONG = "M9.75 13.25L9.75 1.75", CO1 = "M9.75 1.75C9.75 1.75 10.1875 2.4375 10.9688 3.3125", CO2 = "M10.9688 3.3125C11.75 4.1875 12.875 5.25 14.25 6";
const DAUT = tron(3.75), CUONGT = "M9 1.75C9 1.336 9.336 1 9.75 1C10.164 1 10.5 1.336 10.5 1.75L10.5 13.25L9 13.25Z";
const CO1T = "M9 1.75C9 1.4166 9.2202 1.1231 9.5403 1.0299C9.8603 .9367 10.2034 1.0659 10.3825 1.3469C10.4732 1.4876 10.5712 1.6238 10.6704 1.7585C10.866 2.0242 11.1559 2.396 11.5282 2.813C11.7 3.2 11.4 3.9 11 4.09C10.8 4.12 10.65 4.075 10.5 3.9128L9.6 3Z";
const CO2T = "M11.5282 2.813C12.2779 3.6526 13.3372 4.6478 14.6091 5.3416C14.9728 5.5399 15.1068 5.9955 14.9084 6.3591C14.7101 6.7228 14.2545 6.8568 13.8909 6.6584C12.4669 5.8817 11.3096 4.8046 10.5 3.9128C10.1 3.4 10.3 2.9 10.6 2.72C10.9 2.55 11.3 2.55 11.5282 2.813Z";
/** Phần vẽ của nốt; cuong là nét cuống và cờ, chưa có đầu nốt. Fill Duo của music-note-2-plus vẽ mảnh hơn (đầu nốt r 3,25), phải tự viết riêng. */
export const notCo = (dx = 0) => {
  const N = (p, d) => net(p, doi(d, dx)), M = (p, d, c, t) => mang(p, doi(d, dx), c, t), cuong = N("not", CUONG) + N("co1", CO1) + N("co2", CO2), vien = cuong + N("not", DAU), khoi = (c) => M("not", DAUT, c) + M("not", CUONGT, c) + M("co1", CO1T, c) + M("co2", CO2T, c);
  return { cuong, outline: vien, "outline-duo": M("not", DAU, 2, 'opacity=".3"') + vien, fill: khoi(1), "fill-duo": mo(0.4, khoi(2)) };
};
// ===== Ba đốm =====
const NHO = "M4.493 6.242L3.547 5.927L3.231 4.98C3.129 4.674 2.622 4.674 2.52 4.98L2.204 5.927L1.258 6.242C1.105 6.293 1.001 6.436 1.001 6.598C1.001 6.76 1.105 6.903 1.258 6.954L2.204 7.269L2.52 8.216C2.571 8.369 2.714 8.472 2.875 8.472C3.036 8.472 3.18 8.368 3.23 8.216L3.546 7.269L4.492 6.954C4.645 6.903 4.749 6.76 4.749 6.598C4.749 6.436 4.646 6.293 4.493 6.242Z";
const LON = "M16.658 10.99L15.395 10.569L14.974 9.306C14.837 8.898 14.162 8.898 14.025 9.306L13.604 10.569L12.341 10.99C12.137 11.058 11.999 11.249 11.999 11.464C11.999 11.679 12.137 11.87 12.341 11.938L13.604 12.359L14.025 13.622C14.093 13.826 14.285 13.964 14.5 13.964C14.715 13.964 14.906 13.826 14.975 13.622L15.396 12.359L16.659 11.938C16.863 11.87 17.001 11.679 17.001 11.464C17.001 11.249 16.862 11.058 16.658 10.99Z";
const CHAM = "M5.25 3.5C5.664 3.5 6 3.164 6 2.75C6 2.336 5.664 2 5.25 2C4.836 2 4.5 2.336 4.5 2.75C4.5 3.164 4.836 3.5 5.25 3.5Z";
const dom = (c) => mang("cham", CHAM, c) + mang("nho", NHO, c) + mang("lon", LON, c), NOT = notCo();
// Đốm thu nhỏ từ a tới a + 140, chờ tới b rồi loé to xoay một phần tư vòng.
const loe = (a, b, to, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 140}O ${nho}, ${b}L ${nho}, ${b + 120}O ${to}, ${b + 250}G .94, ${b + 350}G 1`, r: `${a}L 0, ${a + 140}O -20, ${b}L -20, ${b + 180}S 96, ${b + 310}G 90` });
export default {
  y: "Nốt nhạc ngả về trái nhấc lên rồi gõ xuống sang phải, đuôi cờ quất theo trễ một nhịp, ánh sáng loé nối nhau từ chấm trên, đốm trái rồi đốm lớn dưới phải",
  spec: spec(900, {
    ...dongNot(900, { lac: "150O -6, 190G -6, 345F 11, 385G 11, 580G -2, 760G 0", go: "150O -.5, 190G -.5, 345F .75, 385G .75, 580G -.1, 720G 0", co1: "150G 4, 200G 4, 330S -12, 445S 8, 485G 8, 655G -3, 810G 0", co2: "170G 3, 220G 3, 345S -7, 465S 5, 505G 5, 675G -2.5, 830G 0" }),
    cham: { o: "5.25 2.75", ...loe(0, 345, 1.45, .6), tx: "0L 0, 150O -.4, 330L -.4, 580G 0" },
    nho: { o: "2.875 6.598", ...loe(80, 410, 1.28) },
    lon: { o: "14.5 11.464", ...loe(150, 500, 1.2), tx: "150L 0, 345F .5, 640L .45, 790G 0", ty: "150L 0, 345F .5, 640L .4, 790G 0" },
  }, { tron: true }),
  ve: { outline: NOT.outline + dom(2), "outline-duo": NOT["outline-duo"] + dom(1), fill: NOT.fill + dom(2), "fill-duo": NOT["fill-duo"] + dom(1) },
};
