import { spec, net, mang, mo } from "./_dung.mjs";
import { uon } from "./feather-2-plus.mjs";
// ===== Nốt đuôi cong dùng chung cho họ music-note-2-* =====
// Cuống và đầu nốt là một khối cứng lắc quanh tâm đầu nốt; đuôi cờ mềm, uốn ở hai khớp (đỉnh cuống, giữa cờ). Không co giãn nên nét giữ độ dày.
const doi = (d, dx) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${+(+a + dx).toFixed(4)} ${b}`);
/** Động tác. lac: góc lắc của nốt; go: đầu nốt nhấc (âm) và gõ xuống (dương); co1, co2: góc cờ ở đỉnh cuống và ở giữa cờ, dương là rũ xuống. huong: hướng của go (mặc định thẳng xuống). dx: cả nốt lệch ngang so với music-note-2-sparkle (music-note-2-plus: 1). */
export const dongNot = (dur, { dx = 0, lac, go, co1, co2, huong = [0, 1] }) => {
  const { doan: [not, g1, g2] } = uon(dur, [[9 + dx, 17.6667, lac, go], [13 + dx, 2.3333, co1], [14.6667 + dx, 4.4667, co2]], huong);
  return { not, co1: g1, co2: g2 };
};
const tron = (r) => { const k = r * 0.5523, [a, b, c, d] = [9 - r, 9 - k, 9 + k, 9 + r], [e, f, g, h] = [17.6667 - r, 17.6667 - k, 17.6667 + k, 17.6667 + r]; return `M${d} 17.6667C${d} ${g} ${c} ${h} 9 ${h}C${b} ${h} ${a} ${g} ${a} 17.6667C${a} ${f} ${b} ${e} 9 ${e}C${c} ${e} ${d} ${f} ${d} 17.6667Z`; };
const DAU = tron(4), CUONG = "M13 17.6667L13 2.3333", CO1 = "M13 2.3333C13 2.3333 13.5833 3.25 14.6251 4.4167", CO2 = "M14.6251 4.4167C15.6667 5.5833 17.1667 7 19 8";
const DAUT = tron(5), CUONGT = "M12 2.3333C12 1.7813 12.448 1.3333 13 1.3333C13.552 1.3333 14 1.7813 14 2.3333L14 17.6667L12 17.6667Z";
const CO1T = "M12 2.3333C12 1.8888 12.2936 1.4975 12.7204 1.3732C13.1471 1.2489 13.6045 1.4212 13.8433 1.7959C13.9643 1.9835 14.0949 2.1651 14.2272 2.3447C14.488 2.6989 14.8745 3.1947 15.3709 3.7507C15.6 4.2667 15.2 5.2 14.6667 5.4533C14.4 5.4933 14.2 5.4333 14 5.2171L12.8 4Z";
const CO2T = "M15.3709 3.7507C16.3705 4.8701 17.7829 6.1971 19.4788 7.1221C19.9637 7.3865 20.1424 7.994 19.8779 8.4788C19.6135 8.9637 19.006 9.1424 18.5212 8.8779C16.6225 7.8423 15.0795 6.4061 14 5.2171C13.4667 4.5333 13.7333 3.8667 14.1333 3.6267C14.5333 3.4 15.0667 3.4 15.3709 3.7507Z";
/** Phần vẽ của nốt; cuong là nét cuống và cờ, chưa có đầu nốt. Fill Duo của music-note-2-plus vẽ mảnh hơn (đầu nốt r 3,25), phải tự viết riêng. */
export const notCo = (dx = 0) => {
  const N = (p, d) => net(p, doi(d, dx)), M = (p, d, c, t) => mang(p, doi(d, dx), c, t), cuong = N("not", CUONG) + N("co1", CO1) + N("co2", CO2), vien = cuong + N("not", DAU), khoi = (c) => M("not", DAUT, c) + M("not", CUONGT, c) + M("co1", CO1T, c) + M("co2", CO2T, c);
  return { cuong, outline: vien, "outline-duo": M("not", DAU, 2, 'opacity=".3"') + vien, fill: khoi(1), "fill-duo": mo(0.4, khoi(2)) };
};
// ===== Ba đốm =====
const NHO = "M5.9907 8.3227L4.7293 7.9027L4.308 6.64C4.172 6.232 3.496 6.232 3.36 6.64L2.9387 7.9027L1.6773 8.3227C1.4733 8.3907 1.3347 8.5813 1.3347 8.7973C1.3347 9.0133 1.4733 9.204 1.6773 9.272L2.9387 9.692L3.36 10.9547C3.428 11.1587 3.6187 11.296 3.8333 11.296C4.048 11.296 4.24 11.1573 4.3067 10.9547L4.728 9.692L5.9893 9.272C6.1933 9.204 6.332 9.0133 6.332 8.7973C6.332 8.5813 6.1947 8.3907 5.9907 8.3227Z";
const LON = "M22.2107 14.6533L20.5267 14.092L19.9653 12.408C19.7827 11.864 18.8827 11.864 18.7 12.408L18.1387 14.092L16.4547 14.6533C16.1827 14.744 15.9987 14.9987 15.9987 15.2853C15.9987 15.572 16.1827 15.8267 16.4547 15.9173L18.1387 16.4787L18.7 18.1627C18.7907 18.4347 19.0467 18.6187 19.3333 18.6187C19.62 18.6187 19.8747 18.4347 19.9667 18.1627L20.528 16.4787L22.212 15.9173C22.484 15.8267 22.668 15.572 22.668 15.2853C22.668 14.9987 22.4827 14.744 22.2107 14.6533Z";
const CHAM = "M7 4.6667C7.552 4.6667 8 4.2187 8 3.6667C8 3.1147 7.552 2.6667 7 2.6667C6.448 2.6667 6 3.1147 6 3.6667C6 4.2187 6.448 4.6667 7 4.6667Z";
const dom = (c) => mang("cham", CHAM, c) + mang("nho", NHO, c) + mang("lon", LON, c), NOT = notCo();
// Đốm thu nhỏ từ a tới a + 140, chờ tới b rồi loé to xoay một phần tư vòng.
const loe = (a, b, to, nho = 0.5) => ({ deu: 90, s: `${a}L 1, ${a + 140}O ${nho}, ${b}L ${nho}, ${b + 120}O ${to}, ${b + 250}G .94, ${b + 350}G 1`, r: `${a}L 0, ${a + 140}O -20, ${b}L -20, ${b + 180}S 96, ${b + 310}G 90` });
export default {
  y: "Nốt nhạc ngả về trái nhấc lên rồi gõ xuống sang phải, đuôi cờ quất theo trễ một nhịp, ánh sáng loé nối nhau từ chấm trên, đốm trái rồi đốm lớn dưới phải",
  spec: spec(900, {
    ...dongNot(900, { lac: "150O -6, 190G -6, 345F 11, 385G 11, 580G -2, 760G 0", go: "150O -.6667, 190G -.6667, 345F 1, 385G 1, 580G -.1333, 720G 0", co1: "150G 4, 200G 4, 330S -12, 445S 8, 485G 8, 655G -3, 810G 0", co2: "170G 3, 220G 3, 345S -7, 465S 5, 505G 5, 675G -2.5, 830G 0" }),
    cham: { o: "7 3.6667", ...loe(0, 345, 1.45, .6), tx: "0L 0, 150O -.5333, 330L -.5333, 580G 0" },
    nho: { o: "3.8333 8.7973", ...loe(80, 410, 1.28) },
    lon: { o: "19.3333 15.2853", ...loe(150, 500, 1.2), tx: "150L 0, 345F .6667, 640L .6, 790G 0", ty: "150L 0, 345F .6667, 640L .5333, 790G 0" },
  }, { tron: true }),
  ve: { outline: NOT.outline + dom(2), "outline-duo": NOT["outline-duo"] + dom(1), fill: NOT.fill + dom(2), "fill-duo": NOT["fill-duo"] + dom(1) },
};
