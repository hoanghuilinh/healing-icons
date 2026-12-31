import { spec, track, net, mang, den, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { giay } from "./map-check.mjs";
import { tungCanh, tatNep, veHoYen } from "./map-refresh.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { theo } from "./pin-pen.mjs";
export const PHAI = 11.7019, DAY = 11.7588;
const TX = 18.6667, TY = 18, NEP = [2.3333, 8.3333, 15.6667, 21.6667];
const KINH = "M18.6667 21C20.324 21 21.6667 19.6573 21.6667 18C21.6667 16.3427 20.324 15 18.6667 15C17.0093 15 15.6667 16.3427 15.6667 18C15.6667 19.6573 17.0093 21 18.6667 21Z", CAN = "M20.7867 20.12L23 22.3333";
const KINHT = "M18.6667 14C16.4571 14 14.6667 15.7904 14.6667 18C14.6667 20.2096 16.4571 22 18.6667 22C19.4087 22 20.1033 21.7981 20.6988 21.4463L22.2929 23.0404C22.6835 23.4309 23.3165 23.4309 23.7071 23.0404C24.0976 22.6499 24.0976 22.0168 23.7071 21.6263L22.1129 20.0321C22.4648 19.4367 22.6667 18.742 22.6667 18C22.6667 15.7904 20.8763 14 18.6667 14ZM16.6667 18C16.6667 16.8949 17.5616 16 18.6667 16C19.7717 16 20.6667 16.8949 20.6667 18C20.6667 19.1051 19.7717 20 18.6667 20C17.5616 20 16.6667 19.1051 16.6667 18Z";
// ---- Kính rời góc thì viền tờ giấy khép lại. Hai đầu nét hở mọc tiếp dọc mép giấy, bám theo nếp gấp: "bp" từ cạnh phải xuống, vòng qua góc bo rồi sang mép dưới tới tận nếp gấp trái;
// "bq" từ mép dưới qua nếp gấp phải tới góc. Mỗi đầu nét dừng cách kính ít nhất như lúc nghỉ, kính về thì rút lại. ----
const DO = 180 / Math.PI, P0 = [21.6667, 6.6628], P1 = [21.6667, 17.9307], P2 = [20.6227, 19.232], N2 = [15.6667, 20.2773], Q0 = [8.6987, 17.7989], n4 = (v) => +v.toFixed(4), xa2 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const CUNG = `M21.6667 17.9307C21.6667 18.556 21.232 19.0967 ${P2.join(" ")}`, DAIC = dodai(CUNG), DP = PHAI - P0[1], CUOI = [DAY, 18.9112], DQ = xa2(Q0, CUOI);
// Đoạn thẳng vẽ dư ra 3 đơn vị: tờ giấy phồng làm mép dài thêm bao nhiêu thì nét dài thêm bấy nhiêu, bề dày và đầu tròn giữ nguyên.
const du = (a, b) => { const L = xa2(a, b), k = (L + 3) / L; return { d: `M${a.join(" ")}L${n4(a[0] + (b[0] - a[0]) * k)} ${n4(a[1] + (b[1] - a[1]) * k)}`, L: L + 3, g: Math.atan2(b[1] - a[1], b[0] - a[0]) }; };
const DOAN = { bp1: du(P0, P1), bp3: du(P2, N2), bp4: du(N2, Q0), bq1: du(Q0, N2), bq2: du(N2, P2) };
/** Hai nét thêm vào hai bản Outline. */
const netKhep = Object.entries(DOAN).map(([n, { d }]) => net(n, d, 1, AN)).join("") + net("bp2", chia(CUNG), 1, AN);
// Nền Outline Duo dừng ở đường nối hai đầu nét ("goc"): cắt bỏ phía ngoài đường đó.
const GOC0 = Math.atan2(PHAI - CUOI[1], P0[0] - CUOI[0]), CAT = (() => { const c = Math.cos(GOC0), s = Math.sin(GOC0), q = (u, v) => `${n4(CUOI[0] + u * c - v * s)} ${n4(CUOI[1] + u * s + v * c)}`; return `M${q(0, 0.3)}L${q(40, 0.3)}L${q(40, 40)}L${q(0, 40)}Z`; })();
/** Các bộ phận cho netKhep và CAT. g: kết quả của giay; kinh: kính; ho: dãy mốc khoảng hở; mo(t): kính đã rời góc chưa; v: đầu nét đi nhiều nhất mấy đơn vị mỗi khung hình. */
const khepGoc = (dur, g, kinh, ho, mo, v = 3) => {
  const y = ["bc0", "bl1", "bl2", "bc3"].map((b) => track("ty", g[b].ty, dur)), M = theo(dur, kinh), H = track("s", ho, dur), n = Math.round(dur * 0.06);
  const m = (p, j, t) => { const a = tai(y[j], t); return [p[0], p[1] + a + ((tai(y[j + 1], t) - a) * (p[0] - NEP[j])) / (NEP[j + 1] - NEP[j])]; };
  // Dáng hai đường lúc t: [điểm đầu, điểm cuối] của từng đoạn; góc bo coi như dây cung khi đo khoảng cách.
  const dang = (t) => { const [a, b, c, e, f] = [m(P0, 2, t), m(P1, 2, t), m(P2, 2, t), m(N2, 2, t), m(Q0, 1, t)]; return { p: [[a, b, xa2(a, b)], [b, c, DAIC], [c, e, xa2(c, e)], [e, f, xa2(e, f)]], q: [[f, e, xa2(f, e)], [e, c, xa2(e, c)]] }; };
  const tren = (D, s) => { for (const [i, [a, b, L]] of D.entries()) { if (s <= L || i === D.length - 1) { const k = Math.min(1, s / L); return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } s -= L; } };
  const du_ = (p, t) => { const K = M(t), o = K([TX, TY]), a = K([20.7867, 20.12]), b = K([23, 22.3333]), k = Math.min(1, Math.max(0, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / xa2(a, b) ** 2)); return Math.min(xa2(p, o) - 6 * K.s * tai(H, t) - 0.965, xa2(p, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]) - 2.5 * K.s - 0.965); };
  const T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), tong = (D) => D.reduce((a, d) => a + d[2], 0);
  const dau = (c, nghi, chan) => {
    const S = T.map((t, i) => { if (!i || i === n) return nghi; const D = dang(t)[c], het = mo(t) ? tong(D) - (chan ? chan(t) + 3.4 : 0) : nghi; let s = 0.4; while (s < het && du_(tren(D, s), t) >= 0) s += 0.05; return Math.min(s, het); });
    const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
    return (t) => { const u = (t / dur) * n, i = Math.min(n - 1, Math.floor(u)); return E[i] + (E[i + 1] - E[i]) * (u - i); };
  };
  // Hai đầu nét không chạm nhau: luôn còn khe 1,4 ngay dưới kính.
  const Eq = dau("q", DQ), E = { q: Eq, p: dau("p", DP, Eq) }, ra = {};
  for (const [c, ten] of [["p", ["bp1", "bp2", "bp3", "bp4"]], ["q", ["bq1", "bq2"]]]) ten.forEach((b, i) => {
    const dai = (t) => E[c](t) - dang(t)[c].slice(0, i).reduce((a, d) => a + d[2], 0), moc = [];
    for (let t = 1; t < dur - 3; t++) for (const f of [(x) => dai(x) > 0, (x) => dai(x) > dang(x)[c][i][2]]) if (f(t) !== f(t - 1)) moc.push(t);
    const an = [...Array(dur - 3).keys()].filter((t) => t && dai(t) > 0 !== dai(t - 1) > 0), op = [`0L ${dai(0) > 0 ? 1 : 0}`, ...an.flatMap((t) => { const k = dai(t) > 0 ? 1 : 0; return [`${t - 1}L ${1 - k}`, `${t}L ${k}`]; }), `${dur - 1.2}L ${i ? 0 : 1}`, `${dur - 0.6}L 0`].join(", ");
    const W = DOAN[b], cung = () => { const { o, op: _, d: __, ...k } = g.bc3; return { o, ...k, d: khung(dur, o, "giay", (t) => ({ d: Math.min(0.99, Math.max(0, 1 - dai(t) / DAIC)) }), moc).d }; };
    ra[b] = { ...(W ? khung(dur, W.d.slice(1).split("L")[0], "giay", (t) => { const [a, e, L] = dang(t)[c][i], [x, z] = W.d.slice(1).split("L")[0].split(" ").map(Number); let r = Math.atan2(e[1] - a[1], e[0] - a[0]) - W.g; if (r > Math.PI) r -= 2 * Math.PI; if (r < -Math.PI) r += 2 * Math.PI; return { tx: a[0] - x, ty: a[1] - z, r: r * DO, d: 1 - Math.min(L, Math.max(0.01, dai(t))) / W.L }; }, moc) : cung()), op };
  });
  return { ...ra, goc: khung(dur, CUOI.join(" "), "giay", (t) => { const D = dang(t), a = tren(D.q, E.q(t)), b = tren(D.p, E.p(t)); return { tx: a[0] - CUOI[0], ty: a[1] - CUOI[1], r: (Math.atan2(b[1] - a[1], b[0] - a[0]) - GOC0) * DO }; }) };
};
/** Kính lia một vòng vào lòng bản đồ rồi về, kèm tờ giấy phồng đúng chỗ kính đang soi.
 * xa: chỗ xa nhất so với lúc nghỉ; vong: lúc đi vồng lên bao nhiêu (vuông góc với đường đi), ra: phần của quãng đó lúc về (âm là vẫn đi phía trên); phong: [mép trái, nếp 1, nếp 2, mép phải] phồng lên mấy đơn vị khi kính ở ngay trên; rong: kính soi rộng bao nhiêu;
 * lui: [dãy mốc dời ngang, dọc] cộng thêm; r, s: kính nghiêng, phồng; ho: khoảng hở co giãn; them: tham số thêm cho giay. */
export const liaBanDo = (dur, { T0, T1, xa: [LX, LY], vong, ra = 0, phong, rong = 4.6, lui: [ux, uy], r, s, ho, moc = [], them = {} }) => {
  const UX = track("tx", ux, dur), UY = track("ty", uy, dur), L = Math.hypot(LX, LY);
  const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = vong * (e < 0.5 ? 1 : ra) * Math.sin(2 * Math.PI * e); return { a, x: LX * a - (LY / L) * w, y: LY * a + (LX / L) * w }; };
  const kinh = khung(dur, `${TX} ${TY}`, undefined, (t) => { const k = tam(t); return { tx: k.x + tai(UX, t), ty: k.y + tai(UY, t) }; }, moc);
  delete kinh.up;
  // Chỉ phồng khi kính đã nằm trong tờ giấy (a từ 0,25 tới 0,8); giấy theo kính trễ một khung hình rưỡi.
  const soi = (i, t) => { const { a, x } = tam(t - 25), v = Math.min(1, Math.max(0, (a - 0.2) / 0.55)); return phong[i] * v * v * (3 - 2 * v) * Math.exp(-(((TX + x - NEP[i]) / rong) ** 2)); };
  const g = giay(dur, { ...tungCanh(dur, soi), keo: [0, -1], phai: PHAI, day: DAY, ...them });
  const { bh, bd1, bk, bj, ...giu } = tatNep(g, dur), K = { ...kinh, r, s };
  return { ...giu, ...khepGoc(dur, g, K, ho, (t) => tam(t).a > 0.2), kinh: K, quang: { o: `${TX} ${TY}`, up: "kinh", s: ho } };
};
const DUR = 940;
export default {
  y: "Kính lúp thu lại lấy đà rồi lia một vòng vào lòng bản đồ để dò, kính soi tới nếp gấp nào thì nếp đó phồng lên dưới kính, kính đi qua thì xẹp xuống, kính lùi về góc thì tờ giấy phẳng lại",
  spec: spec(DUR, {
    // Cán sát mép 24: lúc động giữ lùi vào 0,2.
    ...liaBanDo(DUR, { T0: 120, T1: 600, xa: [-8.2, -7.3], vong: 1.2, ra: -0.7, phong: [0.5, 1.5, 2.4, 0.4], lui: ["2L -.2, 938L -.2, 939L 0", "0L 0"], r: "120O -9, 340G -4, 600G 0, 700G -1.5, 830G 0", s: "120O .86, 320G 1.02, 470L 1.02, 620G .95, 760G 1", ho: "120L 1, 260G .92, 480L .92, 600G 1", moc: [2, 938, 939] }),
  }, { tron: true }),
  ve: (() => {
    const lo = (R, w) => den("quang", `M${TX} ${TY - R}a${R} ${R} 0 1 0 0 ${2 * R}a${R} ${R} 0 1 0 0-${2 * R}`) + netDen("kinh", CAN, w);
    // Khoảng hở tròn 6 đơn vị quanh kính chính là góc khuyết của hình gốc: kính đi vào giữa thì góc giấy tự khép lại, kính về thì tự mở ra, không cần góc khuyết riêng.
    const ve = veHoYen({ phai: PHAI, day: DAY, ho: lo(6, 5) + den("goc", CAT), hoT: lo(6, 5.2) }, (c, st) => (/fill/.test(st) ? mang("kinh", KINHT, c, 'fill-rule="evenodd"') : netKhep + net("kinh", KINH, c) + net("kinh", CAN, c)));
    // Hai đoạn đầu nét hở và chỗ rút mặc định của veBanDo đã có netKhep và CAT thay.
    return Object.fromEntries(Object.entries(ve).map(([st, h]) => [st, h.replace(/<path data-part="(bh|bd1|bk)"[^>]*>/g, "")]));
  })(),
};
