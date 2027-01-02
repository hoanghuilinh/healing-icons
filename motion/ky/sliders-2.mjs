import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { tuyen } from "./arrows-opposite-direction-x.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho sliders-2*, sliders-3*: thanh ray có núm chạy, hai đoạn thanh dài ngắn theo núm bằng kênh d (nét liền, không nấc, không mặt nạ). =====
// Ray: { k: tên, q: toạ độ ngang ray, a, b: hai đầu ray, c: tâm núm, khe: núm cách đầu đoạn sau bao nhiêu, kheD: số đó ở Fill Duo nếu khác, phu: nét màu 2, rong: núm rỗng ở Fill }.
const so = (n) => +n.toFixed(4), R = 2.3333, dia = (x, y, r) => `M${so(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
/** goc: hình nghỉ gốc của hai bản tô [Fill màu 1, màu 2, Fill Duo đậm, mờ], khi vẽ lại bằng nét và cung thì mép nhoè khác bản gốc. dung: ray dọc (trục ray là y). vach: núm là vạch ngang ray dài 5,33 thay vì vòng tròn. */
export const may = (RAY, { dung = false, vach = false, goc } = {}) => {
  const P = (p, q) => (dung ? `${so(q)} ${so(p)}` : `${so(p)} ${so(q)}`), T = dung ? "ty" : "tx", N = dung ? "tx" : "ty", S = dung ? "sy" : "sx", SN = dung ? "sx" : "sy";
  const LUI = vach ? 0 : 0.3, r0 = vach ? 0 : R, dai = (r) => r.b - r.a;
  const dt = (r, f) => dia(...(dung ? [r.q, r.c] : [r.c, r.q]), f), num = (r) => (vach ? `M${P(r.c, r.q - 2.6667)}L${P(r.c, r.q + 2.6667)}` : dt(r, R));
  /** Mỗi ray: di: núm đi dọc ray; doc, ngang: núm co giãn dọc, ngang ray; r: núm xoay; dau, cuoi: đầu a, đầu b dời; ho: đoạn trước lùi khỏi núm; nhac: núm lệch ngang ray; ray: kênh của cả ray. Mốc theo khung 60 Hz. */
  const bp = (dur, M) => {
    const op = hienDong(dur), ra = { yen: yenNghi(dur) };
    for (const r of RAY) {
      const { di = "1L 0", doc: d, ngang, r: xoay, dau, cuoi, ho, nhac, ray = {} } = M[r.k] ?? {}, D = dai(r) + 6, up = "r" + r.k;
      const f = Object.fromEntries(Object.entries({ di, dau, cuoi, ho }).map(([n, m]) => [n, m ? doc("tx", k60(m), dur) : () => 0])), nut = nutCua(...[di, dau, cuoi, ho].map((m) => m && k60(m)));
      // Phần hiện của đoạn trước (từ đầu a tới núm) và đoạn sau (từ đầu b ngược về núm).
      const truoc = (t) => r.c + f.di(t) - r0 - LUI - f.ho(t) - r.a - f.dau(t), sau = (t) => r.b + f.cuoi(t) - r.c - r.khe - f.di(t), an = (l) => so((D - Math.max(l, 0.01)) / D / 1.01);
      const keo = (l, m, dau) => (m || (dau && ho) ? gonMoc((t) => an(l(t)), dur, 0.0006, nut, 0, 4) : tuyen(k60(di), (dau ? -1 : 1) / D / 1.01, an(l(0))));
      ra[up] = { o: P(r.c, r.q), ...Object.fromEntries(Object.entries(ray).map(([n, m]) => [n, n === "o" ? m : k60(m)])) };
      ra[r.k + "a"] = gon({ o: "12 12", up, [T]: dau && k60(dau), d: keo(truoc, dau, true), op }); ra[r.k + "b"] = gon({ o: "12 12", up, [T]: cuoi && k60(cuoi), d: keo(sau, cuoi, false), op });
      if (r.kheD) ra[r.k + "e"] = gon({ ...ra[r.k + "b"], d: keo((t) => sau(t) + r.khe - r.kheD, cuoi, false) });
      ra[r.k + "n"] = gon({ o: P(r.c, r.q), up, [T]: k60(di), [N]: nhac && k60(nhac), [S]: d && k60(d), [SN]: ngang && k60(ngang), r: xoay && k60(xoay), op });
    }
    return ra;
  };
  const A = (r, c, an) => (an ? "" : net("yen", `M${P(r.a, r.q)}L${P(r.c - r0, r.q)}`, c)) + net(r.k + "a", `M${P(r.a, r.q)}L${P(r.a + dai(r) + 6, r.q)}`, c, AN);
  const B = (r, c, g = r.khe, k = "b", an) => (an ? "" : net("yen", `M${P(r.c + g, r.q)}L${P(r.b, r.q)}`, c)) + net(r.k + k, `M${P(r.b, r.q)}L${P(r.b - dai(r) - 6, r.q)}`, c, AN);
  const K = (r, c, an) => (an ? "" : net("yen", num(r), c)) + net(r.k + "n", num(r), c, AN), dac = (r, c, f, them, an) => (an ? "" : mang("yen", dt(r, f), c)) + mang(r.k + "n", dt(r, f), c, them);
  // Các mảng gốc ngược chiều vẽ nhau nên phải để riêng từng mảng.
  const roi = (i, c) => (goc ? goc[i].split("Z").filter(Boolean).map((d) => mang("yen", d + "Z", c)).join("") : "");
  const moi = (f) => RAY.map(f).join(""), mau = (r) => (r.phu ? 2 : 1), net3 = (m) => moi((r) => A(r, m(r)) + B(r, m(r)) + K(r, m(r)));
  return {
    bp, /** them: bộ phận riêng của icon. */
    chay: (dur, M, root, them = {}) => spec(dur, { ...bp(dur, M), ...them, ...(root ? { root: Object.fromEntries(Object.entries(root).map(([n, m]) => [n, n === "o" ? m : k60(m)])) } : {}) }, { tron: true }),
    ve: {
      outline: net3(mau),
      "outline-duo": (vach ? "" : mo(0.3, moi((r) => dac(r, 2, R, AN)))) + net3(() => 1),
      fill: vach ? net3(mau) : (goc ? mang("yen", goc[0]) + mang("yen", goc[1], 2) : "") + moi((r) => A(r, mau(r), goc) + B(r, mau(r), r.khe, "b", goc) + (r.rong ? K(r, mau(r), goc) : dac(r, mau(r), R + 1, AN, goc))),
      "fill-duo": mo(0.4, roi(3, 2), moi((r) => B(r, 2, r.kheD, r.kheD ? "e" : "b", goc))) + roi(2) + moi((r) => A(r, 1, goc) + (vach ? K(r, 1) : dac(r, 1, R + 1, AN, goc))),
    },
  };
};
export const HAI = [{ k: "t", q: 5, a: 2.3333, b: 21.6667, c: 9, khe: 6 }, { k: "g", q: 12, a: 2.3333, b: 21.6667, c: 14.6667, khe: 5.6667, kheD: 6, phu: true, rong: true }, { k: "d", q: 19, a: 2.3333, b: 21.6667, c: 9, khe: 6 }];
export const BOI = may(HAI), am = (m) => tuyen(m, -1);
// ===== sliders-2: ba làn bơi =====
const BEN = (m) => ({ di: "4S .8, 14L .8, 29S -4.3, 31L -4.3, 42S 1.2, 50S 0", doc: "28L 1, 30O .84, 32L .84, 37S 1.06, 43S 1", ngang: "28L 1, 30O 1.05, 32L 1.05, 37S 1", ray: { tx: "28L 0, 30O -.8, 37S .25, 43S 0", ty: m } });
const SONG = "7L 0, 13S 1.2, 31L 1.2, 43S -.2, 50S 0";
export default {
  y: "Ba làn bơi: hai núm ngoài xuất phát trước, núm giữa ở tít phía sau bứt tốc vượt lên rẽ sóng đẩy hai làn ngoài dạt ra, chạm vách trái trước nhất, bẹp lại đạp vách làm thanh giật, rồi cả ba quay đầu bơi ngược về, núm giữa về đích trước",
  spec: BOI.chay(900, {
    t: BEN(am(SONG)), d: BEN(SONG),
    g: { di: "3L 0, 7S .6, 8L .6, 18S -9.95, 21L -9.95, 35S .35, 45S 0", doc: "8L 1, 13S 1.08, 17L 1.04, 20O .8, 22L .8, 28S 1.08, 37S 1", ngang: "8L 1, 13S .94, 17L 1, 20O 1.1, 22L 1.1, 28S .95, 37S 1", ray: { tx: "17L 0, 20O -1.1, 28S .3, 37S 0" } },
  }),
  ve: BOI.ve,
};
