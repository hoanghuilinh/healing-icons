import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { docMay, mayGiay, ruotCanh, vienCanh, dac, nghieng } from "./paper-plane-2.mjs";
import { doc } from "../ky-td/_td.mjs";
export const MAY = docMay("M20.9696 3.8041L16.2221 18.573C16.0598 19.0793 15.3729 19.1547 15.1056 18.6942L11.4952 12.5046L5.3053 8.8943C4.8458 8.6258 4.9201 7.94 5.4265 7.7778L20.196 3.0305C20.6725 2.8773 21.1229 3.3277 20.9696 3.8041Z");
const GAP = "M20.8164 3.1836L11.4951 12.5047", V = Math.SQRT1_2, n4 = (v) => +v.toFixed(4);
// Hai vệt gió: đầu gần máy bay (toạ độ), độ dài lúc nghỉ.
const VET = [[[9, 17], 4.3333 * Math.SQRT2], [[6, 14], 2 * Math.SQRT2]], DAI = 12;
const vet = (i, k, c, them) => net(`v${i}${k}`, `M${VET[i][0].join(" ")}l${-DAI} ${DAI}`, c, them);
/** Vệt gió chạy: mỗi vệt là ba lượt nối nhau. Một lượt mọc ra từ phía máy bay, dài về sau, rồi đầu trước đuổi theo đầu sau thành đốm và nhỏ dần đi; lượt sau mọc ra cùng lúc đó nên không lúc nào tắt hẳn.
 * moc[i]: [lúc lượt 1 thu, lúc lượt 2 mọc, lúc lượt 2 thu, lúc lượt 3 mọc, lúc lượt 3 dài đủ]; truoc[i], sau[i]: lượt mọc ra trước đầu nghỉ và chạy quá đuôi nghỉ mấy đơn vị; tx: dãy mốc máy bay đi ngang, đầu trước của lượt cuối vươn theo đúng quãng đó (nhân theo khi máy bay ở trước chỗ nghỉ); nhip: ms của một lần thu hay mọc. */
export const gio = (dur, { moc, truoc, sau, tx, theo = 0.8, nhip = 130 }) => {
  const S = (x) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); }, bp = {}, X = doc("tx", tx, dur), K = (t) => { const x = X(t) * Math.SQRT2; return x > 0 ? x * theo : x; };
  VET.forEach(([o, L], i) => {
    const [a, b, c, d, e] = moc[i], N = truoc[i], Z = L + sau[i], G = 0.15;
    // dau, duoi: chỗ đầu trước và đầu sau dọc vệt (0 là đầu nghỉ gần máy bay, dương là về phía đuôi); co: cỡ đốm lúc mới mọc hay sắp tan.
    const luot = [
      (t) => ({ dau: S((t - a) / nhip) * (Z - G), duoi: L + S((t - a) / nhip) * sau[i], co: 1 - S((t - a - nhip * 0.75) / 55) }),
      (t) => ({ dau: -N + S((t - c) / nhip) * (Z + N - G), duoi: -N + G + S((t - b) / nhip) * (Z + N - G), co: S((t - b + 20) / 55) * (1 - S((t - c - nhip * 0.75) / 55)) }),
      (t) => ({ dau: -K(t), duoi: Math.max(-K(t) + G, -K(d) + G + S((t - d) / (e - d)) * (L + K(d) - G)), co: S((t - d + 20) / 55) }),
    ];
    luot.forEach((f, k) => {
      bp[`v${i}${k}`] = { ...khung(dur, o.join(" "), undefined, (t) => { const { dau, duoi, co } = f(t); return { tx: -dau * V, ty: dau * V, s: Math.max(0.001, co), d: (1 - (duoi - dau) / (DAI * Math.SQRT2)) / 1.01 }; }), op: k === 0 ? `0L 1, ${a + nhip + 45}L 1, ${a + nhip + 46}L 0, ${dur - 3}L 0, ${dur - 2}L 1` : k === 1 ? `0L 0, ${b - 21}L 0, ${b - 20}L 1, ${c + nhip + 45}L 1, ${c + nhip + 46}L 0` : `0L 0, ${d - 21}L 0, ${d - 20}L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
    });
    bp[`v${i}`] = { o: o.join(" "), op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` };
    bp[`v${i}0`].op = `0L 0, 1L 1, ${a + nhip + 45}L 1, ${a + nhip + 46}L 0`;
  });
  for (const k in bp) delete bp[k].up;
  return bp;
};
const haiVet = (c) => VET.map(([o, L], i) => net(`v${i}`, `M${o.join(" ")}l${n4(-L * V)} ${n4(L * V)}`, c) + [0, 1, 2].map((k) => vet(i, k, c, AN)).join("")).join("");
/** Máy bay rung: cánh vỗ lật phật qua lại quanh trục (phi) và bề rộng chung w. */
export const rung = (dur, { phi, w, q, c }) => { const P = doc("r", phi, dur), W = doc("s", w, dur), Q = doc("q", q, dur), C = doc("c", c, dur); return (t) => ({ w: nghieng(P(t)).map((v) => v * W(t)), q: [Q(t), Q(t)], c: C(t) }); };
const KHOI = "m21.5248 2.474c-.4297-.4297-1.0533-.5827-1.6355-.3952L5.1197 6.8255c-.6133.1972-1.0391.7181-1.1093 1.3593-.0703.6328.2396 1.25.7904 1.5736l4.5667 2.6635 5.5107-3.6739c.2453-.1637.5375.1285.374.3737l-3.674 5.5111 2.6616 4.5625c.2904.5013.8255.8047 1.3972.8047.0573 0 .1145-.0032.1719-.0091.6355-.0684 1.1705-.5045 1.3659-1.112l4.7473-14.7689s0-.0013.0013-.0013c.1849-.5788.0325-1.2051-.3984-1.6348Z";
// Rãnh gấp hình nêm, mỗi nửa kéo theo cánh của nó.
const NEM = den("x1", "M14.7 9.3L15.17 8.83L15.2522 9.1217L11.5782 14.6328L10.3536 16.4698L6.9 16.3L14.5 9.1Z") + den("x2", "M14.7 9.3L15.17 8.83L14.8782 8.748L9.3675 12.4219L7.5306 13.6465L7.7 17.1L14.9 9.5Z");
const DUR = 900, TX = "90S -.4, 380S -.9, 420L -.9, 550F 1.5, 600L 1.5, 760G -.25, 860G 0";
export default {
  y: "Máy bay giấy bị gió thổi ép lùi, hai cánh rung lật phật, hai vệt gió chạy vụt qua phía sau lần lượt, rồi thu cánh vọt lên bỏ gió lại và hãm nhẹ về chỗ",
  spec: spec(DUR, {
    ...mayGiay(DUR, MAY,
      { o: "13 11", tx: TX, ty: "90S .4, 380S .9, 420L .9, 550F -1.5, 600L -1.5, 760G .25, 860G 0", r: "70S 3, 130S -5, 190S 5, 250S -5, 310S 5, 370S -4, 425S 0" },
      rung(DUR, { phi: "70S -9, 130S 18, 190S -18, 250S 18, 310S -18, 370S 14, 425S 0", w: "380S 1, 420L 1, 540F .74, 600L .74, 720O 1.06, 850G 1", q: "420L 0, 540F 1, 600L 1, 720O -.6, 850G 0", c: "420L 0, 540F .3, 600L .3, 720O -.4, 850G 0" })),
    ...gio(DUR, { moc: [[20, 150, 270, 400, 540], [90, 220, 340, 460, 590]], truoc: [-0.4, -0.5], sau: [0.2, 1.6], tx: TX }),
  }, { tron: true }),
  ve: {
    outline: net("yen", GAP) + net("gap", GAP, 1, AN) + net("yen", MAY.VIEN) + vienCanh(MAY, 0) + vienCanh(MAY, 1) + haiVet(2),
    "outline-duo": mo(0.3, mang("yen", MAY.VIEN, 2), ruotCanh(MAY, 0, 2), ruotCanh(MAY, 1, 2)) + net("yen", GAP) + net("gap", GAP, 1, AN) + net("yen", MAY.VIEN) + vienCanh(MAY, 0) + vienCanh(MAY, 1) + haiVet(1),
    fill: mang("yen", KHOI) + khoet(NEM, dac(MAY)) + haiVet(2),
    "fill-duo": mo(0.4, mang("yen", KHOI, 2), khoet(NEM, dac(MAY, 2))) + haiVet(1),
  },
};
