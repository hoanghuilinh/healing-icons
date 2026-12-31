import { spec, net, mang, mo } from "./_dung.mjs";
import { uon } from "./feather-2-plus.mjs";
import { dongNot, notCo } from "./music-note-2-sparkle.mjs";
const DUR = 880, CONG = "M6.3333 3V9.6667M9.6667 6.3333H3", NOT = notCo(1.3333);
// Nốt chỉ động sau khi dấu bung 55 ms và luôn đi sau dấu.
const NHIP = { lac: "225L 0, 450S 9.5, 480G 9.5, 660G -2, 800G 0", go: "225L 0, 450S .9333, 480G .9333, 650G -.1333, 780G 0", co1: "225L 0, 370S -5, 520S 8, 550G 8, 710G -3, 840G 0", co2: "240L 0, 390S -3, 540S 6, 570G 6, 730G -2.5, 855G 0" };
// Fill Duo vẽ mảnh hơn (đầu nốt r 3,25, cuống lệch phải): hình và khớp riêng, cùng nhịp.
const { doan: [notd, cod1, cod2] } = uon(DUR, [[12.3333, 17.6667, NHIP.lac, NHIP.go], [15.6667, 3, NHIP.co1], [17.0493, 4.9067, NHIP.co2]], [0, 1]);
const chia = (P, t) => { const l = (u, v) => u.map((x, i) => x + (v[i] - x) * t), [p, q, r, s] = P, A = l(p, q), B = l(q, r), C = l(r, s), D = l(A, B), E = l(B, C), F = l(D, E); return [[p, A, D, F], [F, E, C, s]]; };
const cong = (P) => `C${P.slice(1).map((p) => p.map((x) => +x.toFixed(4)).join(" ")).join(" ")}`, tai = (p) => p.map((x) => +x.toFixed(4)).join(" ");
const NGOAI = [[16.6067, 2.6197], [17.0167, 3.2703], [18.8044, 5.9168], [21.4987, 7.4665]], TRONG = [[20.5013, 9.2001], [18.9151, 8.2877], [17.6187, 7.0695], [16.6667, 5.9957]];
const [n1] = chia(NGOAI, 0.42), [, n2] = chia(NGOAI, 0.42), [, t1] = chia(TRONG, 0.7);
const DAUD = "M16.6667 17.6667A4.3333 4.3333 0 1 1 8 17.6667A4.3333 4.3333 0 1 1 16.6667 17.6667Z", CUONGD = "M14.6667 3A1 1 0 0 1 16.6667 3V17.6667H14.6667Z";
const COD1 = `M14.6667 3C14.6667 2.5485 14.9692 2.1531 15.4049 2.0349C15.8407 1.9167 16.3015 2.1052 16.5296 2.4947L16.6067 2.6197${cong(n1)}L${tai(t1[0])}${cong(t1)}L15.3333 4.5333Z`;
const COD2 = `M${tai(n2[0])}${cong(n2)}C21.9773 7.7419 22.1423 8.3532 21.8668 8.832C21.5915 9.3107 20.9801 9.4756 20.5013 9.2001${cong(TRONG)}L16.6667 5.3333Z`;
// Miếng tròn ở khớp giữa cờ, vừa đúng bề dày cờ: cờ quất tới đâu mép ngoài cũng không gãy bậc.
const KHOP = "M18.036 4.9067A.9866 .9866 0 1 1 16.0627 4.9067A.9866 .9866 0 1 1 18.036 4.9067Z";
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật, hích cuống nốt ngả sang phải, đuôi cờ ở lại rồi quất theo trễ một nhịp, nốt lắc về đứng yên",
  spec: spec(DUR, {
    cong: { o: "6.3333 6.3333", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 600G 88.5, 740G 90", s: "140O .84, 170G .84, 300S .92, 415G 1.16, 455G 1.16, 610G .97, 750G 1", tx: "140O -.4, 170G -.4, 400G .2, 460G .2, 620G 0", ty: "140O -.4, 170G -.4, 400G .1333, 460G .1333, 620G 0" },
    ...dongNot(DUR, { dx: 1.3333, ...NHIP }), notd, cod1, cod2,
  }, { tron: true }),
  ve: {
    outline: NOT.outline + net("cong", CONG, 2),
    "outline-duo": NOT["outline-duo"] + net("cong", CONG),
    fill: NOT.fill + net("cong", CONG, 2),
    "fill-duo": mo(0.4, mang("notd", DAUD, 2) + mang("notd", CUONGD, 2) + mang("cod1", COD1, 2) + mang("cod2", COD2, 2) + mang("cod2", KHOP, 2)) + net("cong", CONG),
  },
};
