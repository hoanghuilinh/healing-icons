import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, yenNghi } from "./arrow-trend-down.mjs";
import { nacTheo } from "./redo-2.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
// ===== Dùng chung (rect-logout, rect-arrow-up-right): khung mềm có miệng hở bên trái, vẽ liền nét theo nấc, mỗi khung hình hiện đúng một nấc nên nét luôn dày 2. =====
//   const K = khungMem(DUR, HINH, mốc, { khung, sai }); spec(DUR, { ...K.bp, ...tenManh(DUR, HINH.ten, mốc) }, { tron: true }), ve: K.ve(TO)
// HINH: bang [x trái, y nóc, x phải, y đáy] theo tim nét; khe: nửa bề cao miệng hở (bỏ trống là khung kín); ten: như tenManh.
// Mốc (đơn vị, mặc định 0): trai, phai, tren, day: cạnh dời (theo trục khung); khe: nửa miệng há thêm (âm là khép); moi: hai đầu môi dời ngang; cPhai, cTren, cDay: cạnh cong phồng ra ngoài (âm là lõm vào).
const so = (n, le = 2) => +n.toFixed(le), R = 2.6667, H0 = 1.4728, TEN = ["trai", "phai", "tren", "day", "khe", "moi", "cPhai", "cTren", "cDay"];
const s2 = (V) => V.map((x) => `${so(x)}`.replace(/^(-?)0\./, "$1.")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
const vien = ([x0, y0, x1, y1], khe, le, [trai, phai, tren, day, kh, moi, cp, ct, cd]) => {
  const a = x0 + trai, b = y0 + tren, c = x1 + phai, d = y1 + day, y = (y0 + y1) / 2, g = khe ? Math.max(0, khe + kh) : 0;
  // Ba cạnh cong được: [điểm đầu, điểm cuối, hướng đi, hướng ra ngoài, độ cong]; góc nối hai cạnh bằng một đoạn cong tiếp tuyến với cả hai.
  const E = [[[a + R, b], [c - R, b], [1, 0], [0, -1], ct], [[c, b + R], [c, d - R], [0, 1], [1, 0], cp], [[c - R, d], [a + R, d], [-1, 0], [0, 1], cd]], P = [a + (khe ? moi : 0), y - g].map((x) => so(x, le));
  let o = `M${s2(P)}`, q = P; const toi = (chu, ...D) => { o += chu + s2(D.flatMap(([x, z]) => [so(x, le) - q[0], so(z, le) - q[1]])); q = D.at(-1).map((x) => so(x, le)); };
  const day2 = (e) => { const l = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]), h = e[4] / 0.75, n = Math.hypot(l / 3, h), u = [0, 1].map((i) => e[2][i] * (l / 3) + e[3][i] * h), v = [0, 1].map((i) => e[2][i] * (l / 3) - e[3][i] * h); return { u, v, n }; };
  const th = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k], goc = (p, v, r, w) => toi("c", th(p, v, H0), th(r, w, -H0), r);
  const len = [a, b + R], xuong = [a, d - R];
  if (khe && Math.abs(moi) > 0.02) toi("q", [a, (P[1] + len[1]) / 2], len); else toi("l", len);
  let v = [0, -1];
  for (const e of E) { const D = day2(e); goc(q, v, e[0], [D.u[0] / D.n, D.u[1] / D.n]); if (Math.abs(e[4]) < 0.02) toi("l", e[1]); else toi("c", th(e[0], D.u, 1), th(e[1], D.v, -1), e[1]); v = [D.v[0] / D.n, D.v[1] / D.n]; }
  goc(q, v, xuong, [0, -1]);
  if (khe) { const m = [a + moi, y + g]; if (Math.abs(moi) > 0.02) toi("q", [a, (m[1] + xuong[1]) / 2], m); else toi("l", m); }
  return o;
};
const lech = (a, b) => Math.max(...a.map((x, i) => Math.abs(x - b[i])));
/** Gom các dáng (F: các hàm theo thời gian, dáng nghỉ toàn số 0) thành ít nấc, lệch số thật không quá sai; đứng giữ thì đúng nấc, chạy nhanh mắt không thấy nên cho lệch thêm. Trả { N: dáng của từng nấc, chon(t): số thứ tự cho nacTheo, "" là dáng nghỉ }. */
export const gomNac = (dur, F, sai, toi = 0.5) => {
  const n = Math.round(dur * 0.06), V = Array.from({ length: n + 1 }, (_, i) => F.map((f) => f((dur * i) / n))), N = [F.map(() => 0)], gan = (v) => N.reduce((m, g, i) => (lech(g, v) < lech(N[m], v) - 1e-9 ? i : m), 0);
  V.forEach((v, i) => { if (i && lech(v, V[i - 1]) < 1e-3 && !N.some((g) => lech(g, v) < 0.02)) N.push(v); });
  V.map((v, i) => [v, lech(V[Math.max(0, i - 1)], V[Math.min(n, i + 1)]) / 2]).sort((a, b) => a[1] - b[1]).forEach(([v, toc]) => { if (!N.some((g) => lech(g, v) <= Math.min(toi, sai + 0.35 * toc))) N.push(v); });
  return { N, chon: (t) => { const m = gan(F.map((f) => f(t))); return m ? `${m}` : ""; } };
};
export const khungMem = (dur, H, moc, { khung, sai = 0.16 } = {}) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const n = Math.round(dur * 0.06), F0 = TEN.map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), up = khung ? "khung" : undefined, parts = {};
  const gom = (dau, F) => {
    const { N, chon } = gomNac(dur, F, sai), T = nacTheo(dur, chon, dau, up), { [dau + "y"]: y, ...k } = T.parts;
    // Nấc gốc (k) vẽ riêng, để tắt bật cùng hình nghỉ.
    Object.assign(parts, k, { [dau + "k"]: gon({ o: "12 12", up, op: `${y.op.replace(/^0L 1/, "0L 0, 1L 1")}, ${dur - 3}L 1, ${dur - 2}L 0` }) });
    return [[dau + "k", 2, N[0]], ...T.nac.map((k, i) => [dau + i, 1, N[+k]])];
  };
  // m: viền có miệng hở; b: thân kín, không cần nấc riêng cho miệng nên ít hơn.
  const NM = gom("m", F0), NB = H.khe ? gom("b", F0.map((f, i) => (TEN[i] === "khe" ? () => 0 : f))) : NM, X = (t) => F0[0](t) + F0[5](t);
  const mep = Array.from({ length: n + 1 }, (_, i) => `${+((dur * i) / n).toFixed(3)}L ${so(X((dur * i) / n))}`).filter((_, i, A) => !i || i === n || [A[i - 1], A[i + 1]].some((z) => z.split(" ")[1] !== A[i].split(" ")[1])).join(", ");
  const trai = H.khe && (moc.trai || moc.moi) ? mep : undefined;
  return {
    bp: { yen: yenNghi(dur), ...(khung ? { khung } : {}), ...parts, ...(H.khe ? { mep: gon({ o: "12 12", up, tx: trai }) } : {}) },
    /** TO: { net: khung viền gốc (Outline), nen: mảng nhạt gốc, fill: [thân có lỗ, đoạn đuôi ngoài thân nếu có], lechNen: mép trái của mảng nhạt lệch so với viền, khoi: mảng Fill Duo, duo: mũi Fill Duo, lechDuo }. */
    ve: (TO) => {
      const M = H.ten, [dx, dy] = M.huong, w = M.canh * CHEO, sf = (x) => +x.toFixed(4), L = TO.lechDuo ?? [0, 0];
      const p = (e) => (f, v) => `${sf(M.mui[0] + e[0] + f * dx - v * dy)} ${sf(M.mui[1] + e[1] + f * dy + v * dx)}`, tinh = (e = [0, 0]) => { const q = p(e); return `M${q(-w, -w)}L${q(0, 0)}L${q(-w, w)}M${q(0, 0)}L${q(-M.dai, 0)}`; };
      const dong = (f, e = [0, 0]) => { const q = p(e), m = q(0, 0); return f("tl", `M${m}L${q(-M.toi, 0)}`) + f("ct", `M${m}L${q(-w, -w)}`) + f("cp", `M${m}L${q(-w, w)}`); };
      const nhom = (kieu, kin, x = 0) => `<g data-lop="" ${kieu} stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${(kin ? NB : NM).map(([k, le, v]) => `<path data-part="${k}" ${AN} d="${vien(H.bang, H.khe, le, [v[0] + x, ...v.slice(1)])}${kin || !H.khe ? "Z" : ""}"/>`).join("")}</g>`;
      const M2 = "var(--hi-c2,currentColor)", mui = (c) => net("yen", tinh(), c) + dong((k, d) => net(k, d, c, AN)), lo = netDen("yen", tinh()) + dong((k, d) => netDen(k, d, 2, AN));
      return {
        outline: net("yen", TO.net) + nhom('fill="none" stroke="currentColor"') + mui(2),
        "outline-duo": mo(0.3, mang("yen", TO.nen, 2), nhom(`data-color="color-2" style="fill:${M2}"`, 1, TO.lechNen)) + net("yen", TO.net) + nhom('fill="none" stroke="currentColor"') + mui(1),
        fill: mang("yen", TO.fill[0]) + (TO.fill[1] ? mang("yen", TO.fill[1], 2) : "") + khoet(lo, nhom('fill="currentColor" stroke="currentColor"', 1)) + (H.khe ? khoet(den("mep", `M${sf(H.bang[0] - 1)}-20h60v64h-60Z`), dong((k, d) => net(k, d, 2, AN)), "n") : ""),
        "fill-duo": mo(0.4, mang("yen", TO.khoi, 2), nhom(`data-color="color-2" style="fill:${M2};stroke:${M2}"`, 1)) + mang("yen", TO.duo) + dong((k, d) => net(k, d, 1, AN), L),
      };
    },
  };
};
// ===== rect-login =====
export const HINH = { bang: [6.3333, 3, 19, 21], khe: 4.3333, ten: { mui: [13.6667, 12], huong: [1, 0], dai: 11.3334, toi: 15, canh: 5.1855 } };
export const TO = {
  net: "M6.3333 7.6667v-2c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.3333c1.4733 0 2.6667 1.1933 2.6667 2.6667V18.3333c0 1.4733-1.1933 2.6667-2.6667 2.6667H9c-1.4733 0-2.6667-1.1933-2.6667-2.6667v-2",
  nen: "M6.6667 7.6667V5.6667C6.6667 4.1933 7.86 3 9.3333 3H16.3333C17.8067 3 19 4.1933 19 5.6667V18.3333C19 19.8067 17.8067 21 16.3333 21H9.3333C7.86 21 6.6667 19.8067 6.6667 18.3333V16.3333",
  fill: ["M16.3333 2H9c-2.0227 0-3.6667 1.644-3.6667 3.6667v5.3333h5.9187l-1.96-1.96c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.6667 3.6667c.3907.3907.3907 1.024 0 1.4147l-3.6667 3.6667c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933c-.3907-.3907-.3907-1.024 0-1.4147l1.96-1.96H5.3333v5.3333c0 2.0227 1.644 3.6667 3.6667 3.6667h7.3333c2.0227 0 3.6667-1.644 3.6667-3.6667V5.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z", "M5.3333 11H2.3333c-.552 0-1 .448-1 1s.448 1 1 1h3v-2Z"],
  khoi: "M16.3333 2H9C6.975 2 5.3333 3.6416 5.3333 5.6667V18.332C5.3333 20.3571 6.975 21.9987 9 21.9987H16.3333C18.3584 21.9987 20 20.3571 20 18.332V5.6667C20 3.6416 18.3584 2 16.3333 2Z",
  lechNen: 0.3333,
  duo: "M10.7071 7.6263C10.3164 7.2357 9.6836 7.2357 9.2931 7.6263 8.9025 8.017 8.9024 8.6497 9.2931 9.0402L11.2527 10.9999H2.3333C1.7812 10.9999 1.3333 11.4477 1.3333 11.9999 1.3333 12.552 1.7812 12.9999 2.3333 12.9999H11.2527L9.2931 14.9595C8.9024 15.3501 8.9024 15.9831 9.2931 16.3736 9.4884 16.5689 9.7436 16.6664 10.0001 16.6664 10.2567 16.6664 10.5119 16.5689 10.7072 16.3736L14.3739 12.7069C14.7645 12.3162 14.7645 11.6834 14.3739 11.2928L10.7071 7.6263Z",
};
const DUR = 950;
const K = khungMem(DUR, HINH, {
  khe: "83.333O 2, 216.667L 2, 300F -1.5, 350L -1.5, 416.667S .6, 516.667F -1.6, 583.333L -1.6, 666.667O 2, 800S -.2, 900S 0",
  cPhai: "200L 0, 316.667O .9, 416.667S .1, 533.333O 1.9, 583.333L 1.9, 683.333O -.5, 800S .2, 900S 0", cTren: "416.667L 0, 533.333O 1, 583.333L 1, 683.333O -.3, 800S 0", cDay: "416.667L 0, 533.333O 1, 583.333L 1, 683.333O -.3, 800S 0",
  phai: "416.667L 0, 533.333O .9, 583.333L .9, 683.333O -.6, 800S .2, 900S 0", tren: "200L 0, 316.667O -.3, 416.667S .2, 533.333O -.7, 583.333L -.7, 683.333O .7, 800S -.2, 900S 0", day: "200L 0, 316.667O .3, 416.667S -.2, 533.333O .7, 583.333L .7, 683.333O -.7, 800S .2, 900S 0",
}, { sai: 0.2, khung: { o: "12 12", tx: "133.333S 1.1, 183.333L 1.1, 283.333F -.9, 350L -.9, 416.667S .5, 516.667F -1, 583.333L -1, 683.333O .8, 833.333S -.2, 916.667S 0" } });
export default {
  y: "Máy nuốt thẻ: mũi tên lùi ra, miệng khe há đón, máy chồm tới ngoạm một miếng, há ra ngoạm miếng nữa nuốt mũi tên vào sâu, bụng phồng căng, nín một nhịp rồi hóp bụng nhả mũi tên trở ra một chút và về chỗ",
  spec: spec(DUR, {
    ...K.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "133.333S -1.3, 183.333L -1.3, 283.333F .9, 416.667L 1, 516.667F 3.7, 583.333L 3.7, 683.333O -1, 816.667S .3, 916.667S 0", duoi: "133.333S -1.1, 183.333L -1.1, 283.333F .8, 416.667L .9, 516.667F 2.9, 583.333L 2.9, 683.333O -1, 816.667S .3, 916.667S 0",
      cup: "133.333S 5, 183.333L 5, 283.333S 0, 683.333L 0, 733.333S 4, 883.333S 0",
    }),
  }, { tron: true }),
  ve: K.ve(TO),
};
