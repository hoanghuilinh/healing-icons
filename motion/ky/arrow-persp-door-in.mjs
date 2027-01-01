import { spec, mo, khoet, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
import { mocDoi } from "./arrow-bold-right-from-line.mjs";
import { sangMau2 } from "./arrow-move-to-bottom.mjs";
// ===== Dùng chung: cửa phối cảnh mềm (arrow-persp-door-in, arrow-persp-door-out) =====
// Viền cửa là một nét liền vẽ sẵn theo nhiều nấc biến dạng, mỗi khung hình hiện đúng một nấc, nên góc không hở, nét luôn dày 2. Nấc lấy từ chính các giá trị mà hai bản đi qua.
// C: { lui: cửa nằm lệch trái bao nhiêu, uon(u, v, p): điểm dời [dx, dy] khi độ biến dạng là p (u: 0 ở miệng cửa, 1 ở cạnh xa; v: -1 trên, 1 dưới), cac: [[dur, dãy mốc p], ...] của mọi bản, sai: nửa bề rộng một nấc (gần hình gốc thì nấc mịn gấp đôi), chiThan: bản tô chỉ khoét quanh thân mũi tên }.
const DOI = 0.6, so = (n) => +n.toFixed(2), khungSo = (dur) => Math.round(dur * 0.06), ten = (p) => (p ? `c${p < 0 ? "a" : "d"}${Math.round(Math.abs(p) * 100)}` : "cua0");
/** Các nấc: 0 (hình gốc), hai đầu mút và vừa đủ nấc để khung nào cũng lệch không quá sai. */
export const nacCua = ({ cac, sai }) => {
  const V = cac.flatMap(([dur, m]) => { const f = doc("tx", m, dur), n = khungSo(dur); return Array.from({ length: n + 1 }, (_, i) => f((dur * i) / n)); }), lon = Math.max(...V), nho = Math.min(...V), ra = [0], min = 0.3 * Math.max(lon, -nho);
  for (const h of [1, -1]) { const D = V.map((v) => v * h).filter((v) => v > sai).sort((a, b) => a - b); while (D.length) { const a = D[0], W = D.filter((v) => v <= a + (a < min ? sai : 2 * sai)), m = (a + W.at(-1)) / 2; ra.push(+(h * m).toFixed(3)); D.splice(0, W.length); } }
  return ra.map((p) => (p && Math.abs(p - lon) < sai ? +lon.toFixed(3) : p && Math.abs(p - nho) < sai ? +nho.toFixed(3) : p));
};
/** Bộ phận của cửa: cua mang mọi nấc (dời, nghiêng liên tục), mỗi nấc chỉ bật tắt ở giữa hai khung hình. */
export const cuaMem = (dur, C, moc, cho = {}) => {
  const f = doc("tx", moc, dur), N = nacCua(C), n = khungSo(dur), doan = [], o = cho.o ?? "20.3333 12", up = Object.keys(cho).length ? { up: "cua" } : {};
  for (let i = 0; i <= n; i++) { const v = f((dur * i) / n), m = i > n - 2 ? 0 : N.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)); if (doan.at(-1)?.m !== m) doan.push({ m, t: i && mocDoi(i + 0.155, dur) }); }
  // Nấc mới hiện đủ trong 0,6 ms rồi nấc cũ mới tắt, nên không lúc nào viền cửa bị mờ. Mốc mocDoi dịch 0,155 khung để cả hai đoạn lọt giữa các khung của màn 60 đến 240 Hz. track() tự lùi mốc tắt 1 ms nên ở đây viết sớm 1 ms.
  const ms = (t) => +t.toFixed(3), op = (m) => doan.map((d, i) => { const e = doan[i + 1]?.t + DOI - 1; return d.m !== m ? "" : `${i ? `${ms(d.t)}L 0, ${ms(d.t + DOI)}L 1` : "0L 1"}${doan[i + 1] ? `, ${ms(e)}L 1, ${ms(e + DOI)}L 0` : ""}`; }).filter(Boolean).join(", ");
  return { ...(up.up ? { cua: { o, ...cho } } : {}), ...Object.fromEntries([...new Set(doan.map((d) => d.m))].map((m) => [ten(m), { o: "12 12", ...up, op: (m === doan[0].m ? "" : "0L 0, ") + op(m) }])) };
};
/** Viết gọn đường vẽ: toạ độ tương đối, hai số lẻ. */
const gonNet = (d) => {
  let x = 0, y = 0; const s = (v) => `${so(v)}`.replace(/^(-?)0\./, "$1."), noi = (V) => V.map(s).reduce((a, b) => a + (a && b[0] !== "-" ? " " : "") + b, "");
  return d.replace(/([MCL])([^MCLZ]*)/g, (_, c, n) => { const v = n.trim().split(/\s+/).map(Number), k = v.map((a, i) => (c === "M" ? a : a - (i % 2 ? y : x))); [x, y] = v.slice(-2); return (c === "M" ? c : c.toLowerCase()) + noi(k); });
};
/** Góc bo nối êm vào hai cạnh đã uốn: hai điểm điều khiển nằm trên tiếp tuyến của cạnh kề (k, k2: điểm điều khiển cuối và đầu của hai cạnh). */
const noiGoc = (k, a, c1, c2, b, k2) => { const P = [k, a, c1, c2, b, k2].map((s) => s.split(" ").map(Number)), keo = (A, B, C) => { const d = [B[0] - A[0], B[1] - A[1]], e = Math.hypot(C[0] - B[0], C[1] - B[1]) / Math.hypot(...d); return `${so(B[0] + d[0] * e)} ${so(B[1] + d[1] * e)}`; }; return `C${keo(P[0], P[1], P[2])} ${keo(P[5], P[4], P[3])} ${b}`; };
/** Bốn style. G: { net, khoi, lot } đường gốc của cửa (viền, khối tô đủ không khuyết, mảng mờ Outline Duo); khuyet: các nét của mũi tên khoét vào khối tô. */
export const veCuaMem = (C, G, H, TEN) => {
  const T = veManh(H, TEN), N = nacCua(C), D = (p) => (x, y) => { const X = x - C.lui, [a, b] = C.uon((x - 13) / 7.3333, (y - 12) / 9, p); return `${so(X + a)} ${so(y + b)}`; };
  const vien = (q, x) => {
    const d = ((18.544 - x) * 2.016) / 5.544, y = (i, h) => q(x + ((18.544 - x) * i) / 3, h < 0 ? 2.984 + (d * (3 - i)) / 3 : 21.016 - (d * (3 - i)) / 3), [a, b, c, e] = [0, 1, 2, 3].map((i) => y(i, -1)), [f, g, h, k] = [3, 2, 1, 0].map((i) => y(i, 1)), [m, n, o, p] = [4.2373, 9.4, 14.6, 19.7627].map((v) => q(20.3333, v));
    return `M${a}C${b} ${c} ${e}${noiGoc(c, e, q(19.4133, 2.668), q(20.3333, 3.312), m, n)}C${n} ${o} ${p}${noiGoc(o, p, q(20.3333, 20.688), q(19.4133, 21.332), f, g)}C${g} ${h} ${k}`;
  };
  const nhom = (them, goc, f) => `<g data-lop="" ${them}>${N.map((p) => `<path data-part="${ten(p)}" ${p ? AN + " " : ""}d="${p ? gonNet(f(D(p))) : goc}"/>`).join("")}</g>`;
  const NET = 'stroke-linecap="round" stroke-linejoin="round" stroke-width="2"', net = `fill="none" stroke="currentColor" ${NET}`;
  // Khối tô lúc động: lòng cửa viền thêm nét 2, góc miệng cửa bo như gốc.
  const khoi = (q) => `${vien(q, 13.876)}C${q(13.35, 19.13)} ${q(13, 18.63)} ${q(13, 18.07)}L${q(13, 5.93)}C${q(13, 5.37)} ${q(13.35, 4.87)} ${q(13.876, 4.682)}Z`;
  const to = (c) => nhom(c === 2 ? `data-color="color-2" style="fill:var(--hi-c2,currentColor);stroke:var(--hi-c2,currentColor)" ${NET}` : `fill="currentColor" stroke="currentColor" ${NET}`, G.khoi, khoi).replace(/(data-part="cua0")/, '$1 stroke="none" style="stroke:none"');
  const khuyet = T.outline.replaceAll('"currentColor"', '"#000"').replaceAll('stroke-width="2"', 'stroke-width="6"').replace(C.chiThan ? /<path data-part="c[tp]"[^>]*>|(?<=data-part="yen"[^>]* d="M[^M"]*)M[^"]*/g : "", "");
  return {
    outline: nhom(net, G.net, (q) => vien(q, 13)) + sangMau2(T.outline),
    "outline-duo": mo(0.3, nhom('data-color="color-2" style="fill:var(--hi-c2,currentColor)"', G.lot, (q) => vien(q, 13.3333) + "Z")) + nhom(net, G.net, (q) => vien(q, 13)) + T.outline,
    fill: khoet(khuyet, to(1)) + sangMau2(T.fill),
    "fill-duo": mo(0.4, to(2)) + T["fill-duo"],
  };
};
// ===== arrow-persp-door-in =====
export const HINH = { mui: [13.6667, 12], huong: [1, 0], dai: 10, toi: 17, canh: 6.5997 };
const TEN = [
  "m14.3733 11.2933-4.6667-4.6667c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.96 2.96H3.6667c-.552 0-1 .448-1 1s.448 1 1 1h7.5853l-2.96 2.96c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.6667-4.6667c.3907-.3907.3907-1.024 0-1.4147Z",
  "M14.3733 11.2933 9.7067 6.6267C9.316 6.236 8.6827 6.236 8.292 6.6267 7.9013 7.0173 7.9013 7.6507 8.292 8.0413L11.252 11.0013H3.6667C3.1147 11.0013 2.6667 11.4493 2.6667 12.0013 2.6667 12.5533 3.1147 13.0013 3.6667 13.0013H11.252L8.292 15.9613C7.9013 16.352 7.9013 16.9853 8.292 17.376 8.4867 17.5707 8.7427 17.6693 8.9987 17.6693 9.2547 17.6693 9.5107 17.572 9.7053 17.376L14.372 12.7093C14.7627 12.3187 14.7627 11.6853 14.372 11.2947L14.3733 11.2933Z",
];
const DUR = 900, PHONG = "155S -.6, 205L -.6, 395S 1, 480L 1, 645S -.25, 760S .08, 860S 0", DUR_TD = 1100, PHONG_TD = "190S -.9, 240L -.9, 410S 1.45, 500S .95, 580S 1.45, 620L 1.45, 780S -.35, 900S .15, 1020S 0";
/** Má cửa phồng (p dương) hay hóp (p âm): cạnh xa và hai cạnh xiên cong ra, hai góc bo nhích theo. */
export const CUA = { lui: 0, sai: 0.085, cac: [[DUR, PHONG], [DUR_TD, PHONG_TD]], uon: (u, v, p) => [p * u * (0.35 + 2.5 * (1 - v * v)), p * v * (0.5 + 0.1 * u + 4.4 * u * (1 - u))] };
export { DUR_TD, PHONG_TD };
export default {
  y: "Cánh cửa phối cảnh hóp má nín hơi thổi mũi tên lùi nhẹ, rồi hít một hơi: mũi tên bị hút dài ra chui tọt vào lòng cửa, cửa phồng căng như ngậm đầy miệng, giữ một nhịp rồi xì ra, mũi tên trượt về chỗ",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "155S -1.2, 205L -1.2, 345F 3.4, 395O 4.2, 485L 4.2, 660S -.5, 800S 0", duoi: "155S -1, 225L -1, 385F 2.6, 435O 3.4, 490L 3.4, 675S -.5, 810S 0", cup: "205L 0, 320S 11, 480L 11, 640S 0",
    }),
    ...cuaMem(DUR, CUA, PHONG),
  }, { tron: true }),
  ve: veCuaMem(CUA, {
    net: "m13 5 5.544-2.016c.8693-.316 1.7893.328 1.7893 1.2533V19.7627c0 .9253-.92 1.5693-1.7893 1.2533l-5.544-2.016",
    khoi: "M20.3387 2.3267C19.716 1.8907 18.9173 1.784 18.2013 2.0453L13.5347 3.7427C12.616 4.076 11.9987 4.9574 11.9987 5.9347V18.068C11.9987 19.0453 12.616 19.9267 13.5347 20.26L18.2013 21.9573C18.46 22.0507 18.7293 22.0973 18.9973 22.0973 19.4707 22.0973 19.94 21.9533 20.3373 21.6747 20.96 21.2387 21.332 20.524 21.332 19.764V4.2373C21.332 3.4773 20.96 2.7627 20.3373 2.3267H20.3387Z",
    lot: "M13.3333 19.1212 18.544 21.016C19.4133 21.332 20.3333 20.688 20.3333 19.7627V4.2373C20.3333 3.312 19.4133 2.668 18.544 2.984L13.3333 4.8788V19.1212Z",
  }, HINH, TEN),
};
