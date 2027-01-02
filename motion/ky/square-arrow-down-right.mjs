import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { yenNghi } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
// ===== Dùng chung cho square-arrow-* có khung kín: cái hộp vuông bốn vách đều phồng, lõm, dời được, vẽ liền một nét theo nấc (mỗi khung hình đúng một nấc) nên nét luôn dày 2. =====
//   const H = hopVach(DUR, mốc, { khung, sai }); spec(DUR, { ...H.bp, ...tenManh(DUR, HINH, mốc) }, { tron: true }), ve: H.ve(HINH, TO)
// HINH: mũi tên như tenManh. TO: { fill: cả hình Fill, duo: mũi tên Fill Duo }. khung: kênh của riêng cái hộp { o, tx, ty, r }; muốn mũi cùng nghiêng thì dùng root.
/** Mốc (mặc định 0): trai, phai, tren, day: vách dời theo trục khung; cTrai, cPhai, cTren, cDay: vách phồng ra ngoài (âm là lõm vào). */
const TEN = ["trai", "phai", "tren", "day", "cTrai", "cPhai", "cTren", "cDay"], R = 2.6667, H0 = 1.4728, A = 3.6667, B = 20.3333, so = (n) => +n.toFixed(4);
const s2 = (V) => V.map((x) => `${+x.toFixed(2)}`.replace(/^(-?)0\./, "$1.").replace(/^-0$/, "0")).reduce((p, x) => p + (p && x[0] !== "-" ? " " : "") + x, "");
const th = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
const vien = ([t, p, n, d, ct, cp, cn, cd]) => {
  const [x0, x1, y0, y1] = [A + t, B + p, A + n, B + d], E = [[[x0 + R, y0], [x1 - R, y0], [1, 0], [0, -1], cn], [[x1, y0 + R], [x1, y1 - R], [0, 1], [1, 0], cp], [[x1 - R, y1], [x0 + R, y1], [-1, 0], [0, 1], cd], [[x0, y1 - R], [x0, y0 + R], [0, -1], [-1, 0], ct]];
  let q, o; const toi = (c, ...D) => { o += c + s2(D.flatMap(([x, y]) => [+x.toFixed(2) - q[0], +y.toFixed(2) - q[1]])); q = D.at(-1).map((x) => +x.toFixed(2)); };
  // Hướng rời đầu cạnh và hướng tới cuối cạnh theo độ phồng; góc bo nối hai hướng nên không gãy.
  const V = E.map(([a, b, u, r, c]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), h = c / 0.75, k = Math.hypot(l / 3, h), v = [1, -1].map((s) => [0, 1].map((i) => (u[i] * l) / 3 + s * r[i] * h)); return { v, d: v.map(([x, y]) => [x / k, y / k]), cong: Math.abs(c) > 0.02 }; });
  q = E[0][0].map((x) => +x.toFixed(2)); o = `M${s2(q)}`;
  E.forEach(([a, b], i) => { const j = (i + 1) % 4; if (V[i].cong) toi("c", th(a, V[i].v[0], 1), th(b, V[i].v[1], -1), b); else toi("l", b); toi("c", th(b, V[i].d[1], H0), th(E[j][0], V[j].d[0], -H0), E[j][0]); });
  return o + "Z";
};
export const hopVach = (dur, moc, { khung, sai = 0.3, yen = 0.1 } = {}) => {
  for (const k in moc) if (!TEN.includes(k)) throw Error(`không có mốc "${k}"`);
  const F = TEN.map((k) => (moc[k] ? doc("tx", moc[k], dur) : () => 0)), Z = gomNac(dur, (t) => F.map((f) => f(t)), TEN.map(() => 0), (p, q) => Math.max(...p.map((x, i) => Math.abs(x - q[i]))), "n", sai, yen), up = khung ? { up: "khung" } : {};
  return {
    // Nấc gốc: hộp vuông thẳng lúc động (hộp có thể đang dời, xoay) nên đi theo khung, khác với "yen" là hình nghỉ của mũi tên.
    bp: { yen: yenNghi(dur), ...(khung ? { khung } : {}), ...Object.fromEntries(Object.entries(Z.parts).map(([k, v]) => [k, { ...v, ...up }])) },
    ve: (H, TO) => {
      const [dx, dy] = H.huong, w = H.canh * CHEO, p = (f, v) => `${so(H.mui[0] + f * dx - v * dy)} ${so(H.mui[1] + f * dy + v * dx)}`, m = p(0, 0), yen = `M${p(-w, -w)}L${m}L${p(-w, w)}M${m}L${p(-H.dai, 0)}`;
      const dong = (f) => f("tl", `M${m}L${p(-H.toi, 0)}`) + f("ct", `M${m}L${p(-w, -w)}`) + f("cp", `M${m}L${p(-w, w)}`), ten = (c) => net("yen", yen, c) + dong((k, d) => net(k, d, c, AN)), M2 = "var(--hi-c2,currentColor)";
      const nhom = (kieu) => `<g data-lop="" ${kieu} stroke-linejoin="round" stroke-width="2"><path data-part="ny" d="${vien(TEN.map(() => 0))}"/>${Z.nac.map((v, i) => `<path data-part="n${i}" d="${vien(v)}" ${AN}/>`).join("")}</g>`, net1 = nhom('fill="none" stroke="currentColor"');
      return {
        outline: net1 + ten(2), "outline-duo": nhom(`data-color="color-2" opacity=".3" style="fill:${M2}"`) + net1 + ten(1),
        fill: khoet(netDen("yen", yen) + dong((k, d) => netDen(k, d, 2, AN)), nhom('fill="currentColor" stroke="currentColor"')),
        "fill-duo": nhom(`data-color="color-2" opacity=".4" style="fill:${M2};stroke:${M2}"`) + mang("yen", TO.duo) + dong((k, d) => net(k, d, 1, AN)),
      };
    },
  };
};
export const HINH = { mui: [15.6667, 15.6667], huong: [CHEO, CHEO], dai: 7.3333 * Math.SQRT2, toi: 13, canh: 4.6667 };
export const TO = { duo: "M16.6667 15.6667C16.6667 16.2187 16.2187 16.6667 15.6667 16.6667H11C10.448 16.6667 10 16.2187 10 15.6667 10 15.1147 10.448 14.6667 11 14.6667H13.252L7.6267 9.0401C7.236 8.6494 7.236 8.016 7.6267 7.6254 8.0173 7.2347 8.6507 7.2347 9.0413 7.6254L14.668 13.252V11C14.668 10.448 15.116 10 15.668 10 16.22 10 16.668 10.448 16.668 11L16.6667 15.6667Z" };
const DUR = 1000;
const B1 = hopVach(DUR, {
  cPhai: "250L 0, 300O 1.7, 383.333S -.6, 483.333S 0, 600L 0, 650O 1.3, 683.333L 1.3, 800S -.3, 900S 0", cDay: "400L 0, 450O 1.7, 533.333S -.6, 600S 0, 650O 1.3, 683.333L 1.3, 800S -.3, 900S 0",
}, { khung: { o: "12 12", tx: "133.333S -.6, 250L -.6, 300O .6, 400S 0, 600L 0, 650O 1, 683.333L 1, 833.333S 0", ty: "133.333S -.6, 250S -.3, 400L -.3, 450O .7, 550S 0, 600L 0, 650O 1, 683.333L 1, 833.333S 0" } });
export default {
  y: "Quả bóng cao su trong hộp: mũi tên co về góc trên, phóng đập vách phải, nẩy xéo xuống đập đáy, nẩy lên rồi lao cắm vào góc dưới phải, vách nào bị đập thì lồi phồng ra rồi bật lại",
  spec: spec(DUR, {
    ...B1.bp,
    ...tenManh(DUR, HINH, {
      x: "133.333S -1.6, 150L -1.6, 250L 1.3, 300O 2.7, 400L -1.3, 450O -1.5, 516.667O -.9, 600F 1.6, 650O 2.5, 683.333L 2.5, 833.333S -.2, 933.333S 0", y: "133.333S -1.6, 150L -1.6, 250L -1.7, 300O -1.5, 400L 1.6, 450O 2.7, 516.667O -.7, 600F 1.6, 650O 2.5, 683.333L 2.5, 833.333S -.2, 933.333S 0",
      duoi: "250L 0, 300O 1.1, 383.333S 0, 400L 0, 450O 1.1, 533.333S 0, 600L 0, 650O 1.1, 683.333L 1.1, 816.667S 0",
    }),
  }, { tron: true }),
  ve: B1.ve(HINH, TO),
};
