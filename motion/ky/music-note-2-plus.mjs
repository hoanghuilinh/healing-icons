import { spec, net, mang, mo } from "./_dung.mjs";
import { uon } from "./feather-2-plus.mjs";
import { dongNot, notCo } from "./music-note-2-sparkle.mjs";
const DUR = 880, CONG = "M4.75 2.25V7.25M7.25 4.75H2.25", NOT = notCo(1);
// Nốt chỉ động sau khi dấu bung 55 ms và luôn đi sau dấu.
const NHIP = { lac: "225L 0, 450S 9.5, 480G 9.5, 660G -2, 800G 0", go: "225L 0, 450S .7, 480G .7, 650G -.1, 780G 0", co1: "225L 0, 370S -5, 520S 8, 550G 8, 710G -3, 840G 0", co2: "240L 0, 390S -3, 540S 6, 570G 6, 730G -2.5, 855G 0" };
// Fill Duo vẽ mảnh hơn (đầu nốt r 3,25, cuống lệch phải): hình và khớp riêng, cùng nhịp.
const { doan: [notd, cod1, cod2] } = uon(DUR, [[9.25, 13.25, NHIP.lac, NHIP.go], [11.75, 2.25, NHIP.co1], [12.787, 3.68, NHIP.co2]], [0, 1]);
const chia = (P, t) => { const l = (u, v) => u.map((x, i) => x + (v[i] - x) * t), [p, q, r, s] = P, A = l(p, q), B = l(q, r), C = l(r, s), D = l(A, B), E = l(B, C), F = l(D, E); return [[p, A, D, F], [F, E, C, s]]; };
const cong = (P) => `C${P.slice(1).map((p) => p.map((x) => +x.toFixed(4)).join(" ")).join(" ")}`, tai = (p) => p.map((x) => +x.toFixed(4)).join(" ");
const NGOAI = [[12.455, 1.9648], [12.7625, 2.4527], [14.1033, 4.4376], [16.124, 5.5999]], TRONG = [[15.376, 6.9001], [14.1863, 6.2158], [13.214, 5.3021], [12.5, 4.4968]];
const [n1] = chia(NGOAI, 0.42), [, n2] = chia(NGOAI, 0.42), [, t1] = chia(TRONG, 0.7);
const DAUD = "M12.5 13.25A3.25 3.25 0 1 1 6 13.25A3.25 3.25 0 1 1 12.5 13.25Z", CUONGD = "M11 2.25A.75 .75 0 0 1 12.5 2.25V13.25H11Z";
const COD1 = `M11 2.25C11 1.9114 11.2269 1.6148 11.5537 1.5262C11.8805 1.4375 12.2261 1.5789 12.3972 1.871L12.455 1.9648${cong(n1)}L${tai(t1[0])}${cong(t1)}L11.5 3.4Z`;
const COD2 = `M${tai(n2[0])}${cong(n2)}C16.483 5.8064 16.6067 6.2649 16.4001 6.624C16.1936 6.983 15.7351 7.1067 15.376 6.9001${cong(TRONG)}L12.5 4Z`;
// Miếng tròn ở khớp giữa cờ, vừa đúng bề dày cờ: cờ quất tới đâu mép ngoài cũng không gãy bậc.
const KHOP = "M13.527 3.68A.74 .74 0 1 1 12.047 3.68A.74 .74 0 1 1 13.527 3.68Z";
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật, hích cuống nốt ngả sang phải, đuôi cờ ở lại rồi quất theo trễ một nhịp, nốt lắc về đứng yên",
  spec: spec(DUR, {
    cong: { o: "4.75 4.75", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 600G 88.5, 740G 90", s: "140O .84, 170G .84, 300S .92, 415G 1.16, 455G 1.16, 610G .97, 750G 1", tx: "140O -.3, 170G -.3, 400G .15, 460G .15, 620G 0", ty: "140O -.3, 170G -.3, 400G .1, 460G .1, 620G 0" },
    ...dongNot(DUR, { dx: 1, ...NHIP }), notd, cod1, cod2,
  }, { tron: true }),
  ve: {
    outline: NOT.outline + net("cong", CONG, 2),
    "outline-duo": NOT["outline-duo"] + net("cong", CONG),
    fill: NOT.fill + net("cong", CONG, 2),
    "fill-duo": mo(0.4, mang("notd", DAUD, 2) + mang("notd", CUONGD, 2) + mang("cod1", COD1, 2) + mang("cod2", COD2, 2) + mang("cod2", KHOP, 2)) + net("cong", CONG),
  },
};
