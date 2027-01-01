import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung as layMau, netDen, tai } from "./file.mjs";
// ---- Dùng chung cho họ aspect-ratio-*: khung chữ nhật bo góc có hai góc ngắm bên trong. Cách dùng:
//   const K = tyLe([x, y, rộng, cao], cheo, doiCo)   số lấy đúng từ <rect> của Outline: ngang [2.3333, 3.6667, 19.3333, 16.6667], vuông [3.6667, 3.6667, 16.6667, 16.6667], dọc [3.6667, 2.3333, 16.6667, 19.3333]
//     cheo: 1 là góc ngắm ở trên trái và dưới phải (aspect-ratio-horizontal, -square, -vertical); 2 là trên phải và dưới trái (các icon -2)
//     doiCo: true thì khung đổi cỡ được (nét luôn dày 2, góc bo giữ nguyên); false thì khung cứng, nhẹ hơn nhiều, chỉ dời và xoay qua `ca`
//   ve: K.ve   đủ 4 style (path dựng từ số, trùng hình gốc)
//   spec: K.spec(dur, { canh, ga, gb, ca })
//     canh: { trai, phai, tren, duoi } dãy mốc dời của từng cạnh (x dương sang phải, y dương xuống dưới), chỉ khi doiCo. Viết cùng mốc giờ và cùng đường cong cho cả bốn cạnh thì file gọn; khác mốc thì hàm tự lấy mẫu 60 khung/giây
//     ga, gb: góc ngắm phía trên và phía dưới, { tx, ty, r, o } dời tự do; góc ngắm KHÔNG tự đi theo khung, phải ghi cả quãng khung đã dời
//     ca: { o, r, tx, ty, sx, sy } cho cả hình, mọi bộ phận gắn vào nó
//   Giới hạn: góc ngắm cách đường giữa nét khung 4 (bản tô 3,3333), mỗi cánh dài 4. Khe tới khung từ 0,8 nghĩa là góc ngắm đi ra xa hơn khung tối đa 1,2; khung thấp nhất khoảng 10,9 nếu góc ngắm đi cùng cạnh.
const so = (n) => +n.toFixed(4), BO = 2.6667;
const tach = (moc) => `0L 0, ${moc}`.split(",").map((x) => { const [, t, v] = /^\s*([\d.]+[OGFPSL]?)\s+(\S+)/.exec(x); return [t, +v]; });
/** Ghép hai dãy mốc bằng công thức bậc nhất f(a, b): cùng mốc thì ghi thẳng, khác mốc thì lấy mẫu. */
const ghep = (dur, a, b, f) => {
  const A = tach(a), B = tach(b);
  if (A.length === B.length && A.every(([t], i) => t === B[i][0])) return A.map(([t, v], i) => `${t} ${so(f(v, B[i][1]))}`).join(", ");
  const [P, Q] = [a, b].map((m) => track("t", m, dur));
  return layMau(dur, "", "", (t) => ({ v: f(tai(P, t), tai(Q, t)) }), [...P, ...Q].map((m) => m[0])).v;
};
// Một phần tư góc bo quanh (x, y), đáy vát vào trong 1,6 để chồng lên hai tấm mà không chồng ở mép ngoài (chồng ở mép thì chỗ nối đậm lên như gồ).
const gocBo = (x, y, u, v, R) => `M${x} ${so(y + v * R)}A${R} ${R} 0 0 ${u * v > 0 ? 0 : 1} ${so(x + u * R)} ${y}L${so(x + u * (R - 0.3))} ${so(y - v * 1.6)}H${so(x - u * 1.6)}V${so(y + v * (R - 0.3))}Z`;
const hop = (x, y, w, h, r) => { const c = so(r * 0.4477), e = so(r - c); return `M${so(x + r)} ${so(y)}H${so(x + w - r)}c${e} 0 ${r} ${c} ${r} ${r}V${so(y + h - r)}c0 ${e} ${-c} ${r} ${-r} ${r}H${so(x + r)}c${-e} 0 ${-r} ${-c} ${-r} ${-r}V${so(y + r)}c0 ${-e} ${c} ${-r} ${r} ${-r}Z`; };
export const tyLe = ([x, y, w, h], cheo = 1, doiCo = false) => {
  const x2 = x + w, y2 = y + h, r = BO, a = so(x + r), b = so(x2 - r), c = so(y + r), d = so(y2 - r), X = so(x), Y = so(y), X2 = so(x2), Y2 = so(y2);
  const VIEN = `M${a} ${Y}H${b}A${r} ${r} 0 0 1 ${X2} ${c}V${d}A${r} ${r} 0 0 1 ${b} ${Y2}H${a}A${r} ${r} 0 0 1 ${X} ${d}V${c}A${r} ${r} 0 0 1 ${a} ${Y}Z`, KHOI = hop(x - 1, y - 1, w + 2, h + 2, so(r + 1));
  // Góc ngắm: le là khoảng lùi vào so với đường giữa nét khung.
  const ngam = (le) => { const l = so(x + le), p = so(x2 - le), t = so(y + le), q = so(y2 - le); return cheo === 1 ? [`M${l} ${so(t + 4)}V${t}H${so(l + 4)}`, `M${so(p - 4)} ${q}H${p}V${so(q - 4)}`] : [`M${p} ${so(t + 4)}V${t}H${so(p - 4)}`, `M${so(l + 4)} ${q}H${l}V${so(q - 4)}`]; };
  const NET = ngam(4), TO = ngam(10 / 3), goc = (m, f) => f("ga", m[0]) + f("gb", m[1]);
  // Khối bo góc đổi cỡ: bốn góc và hai tấm bắt chéo. no: nở ra so với đường giữa nét (1 là mép ngoài, -1 là mép trong).
  const gocs = (no) => [["tt", a, c, -1, -1], ["tp", b, c, 1, -1], ["dp", b, d, 1, 1], ["dt", a, d, -1, 1]].map(([p, ...k]) => [p, gocBo(...k, so(r + no))]);
  const tam = (no) => [["n", `M${so(x - no)} ${c}H${so(x2 + no)}V${d}H${so(x - no)}Z`], ["d", `M${a} ${so(y - no)}H${b}V${so(y2 + no)}H${a}Z`]];
  const khoi = (m) => (doiCo ? [...gocs(1), ...tam(1)].map(([p, q]) => mang(`k${p}`, q, m, AN)).join("") : "");
  // Viền lúc đổi cỡ là khối ngoài trừ khối trong, trong một mặt nạ: không có chỗ nối giữa nét nên không hở sợi, nét luôn dày 2.
  const vienDong = doiCo ? `<mask id="IDv" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${[...gocs(1), ...tam(1)].map(([p, q]) => den(`m${p}`, q).replace("#000", "#fff")).join("")}${gocs(-1).map(([p, q]) => den(`m${p}`, q)).join("")}${tam(-1).map(([p, q]) => den(`s${p}`, q)).join("")}</mask><g data-lop="" mask="url(#IDv)">${mang("kv", "M-12-12h48v48h-48z", 1, AN)}</g>` : "";
  const ruot = doiCo ? mang("ru", `M${so(x + 0.4)} ${so(y + 0.4)}H${so(x2 - 0.4)}V${so(y2 - 0.4)}H${so(x + 0.4)}Z`, 2, AN) : "", vien = net("yen", VIEN) + vienDong;
  return {
    ve: {
      outline: vien + goc(NET, (p, q) => net(p, q, 2)),
      "outline-duo": mo(0.3, mang("yen", VIEN, 2), ruot) + vien + goc(NET, (p, q) => net(p, q)),
      fill: khoet(goc(TO, (p, q) => netDen(p, q)), mang("yen", KHOI) + khoi(1)),
      "fill-duo": mo(0.4, mang("yen", KHOI, 2), khoi(2)) + goc(TO, (p, q) => net(p, q)),
    },
    spec: (dur, { canh, ga, gb, ca, yen = {} }) => {
      const up = ca ? { up: "ca" } : {}, O = { o: "12 12", ...up }, bp = { ...(ca ? { ca: { o: "12 12", ...ca } } : {}), ga: { ...O, ...ga }, gb: { ...O, ...gb } };
      if (!doiCo) return spec(dur, { yen: { ...O, ...yen }, ...bp }, { tron: true });
      const { trai: l, phai: q, tren: t, duoi: u } = canh, op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, rong = (W) => ghep(dur, l, q, (m, n) => 1 + (n - m) / W), cao = (H) => ghep(dur, t, u, (m, n) => 1 + (n - m) / H);
      const g = (tx, ty) => ({ ...O, tx, ty }), hai = { mtt: g(l, t), mtp: g(q, t), mdp: g(q, u), mdt: g(l, u) };
      const ngang = (no) => ({ ...up, o: `${so(x - no)} ${c}`, tx: l, ty: t, sx: rong(w + 2 * no), sy: cao(d - c) }), dung = (no) => ({ ...up, o: `${a} ${so(y - no)}`, tx: l, ty: t, sx: rong(b - a), sy: cao(h + 2 * no) });
      Object.assign(hai, { mn: ngang(1), md: dung(1) });
      return spec(dur, {
        yen: { ...O, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, kv: { o: "12 12", op },
        ...hai, ...Object.fromEntries(Object.entries(hai).map(([p, k]) => [`k${p.slice(1)}`, { ...k, op }])), sn: ngang(-1), sd: dung(-1),
        ru: { ...up, o: `${so(x + 0.4)} ${so(y + 0.4)}`, tx: l, ty: t, sx: rong(w - 0.8), sy: cao(h - 0.8), op }, ...bp,
      }, { tron: true });
    },
  };
};
/** Kích thước khung của cả họ, đúng số trong <rect> của Outline. */
export const NGANG = [2.3333, 3.6667, 19.3333, 16.6667], VUONG = [3.6667, 3.6667, 16.6667, 16.6667], DOC = [3.6667, 2.3333, 16.6667, 19.3333];

// ---- aspect-ratio-horizontal ----
export const K = tyLe(NGANG, 1, true);
const doi = (m) => m.replace(/ (-?)(\d*\.?\d+)(?=,|$)/g, (_, s, v) => ` ${s || +v === 0 ? "" : "-"}${v}`);
const X = "190S 3.2, 240L 3.2, 455S -.95, 510L -.95, 705S .45, 840G 0", Y = "190S -1.8, 240L -1.8, 455S 2.6, 510L 2.6, 705S -.5, 840G 0";
const GX = "190S 3.2, 230L 3.2, 445S -1.85, 500L -1.85, 695S .6, 840G 0", GY = "190S -1.8, 230L -1.8, 445S 2.1, 500L 2.1, 695S -.5, 840G 0";
export default {
  y: "Khung bóp hẹp lại thành khung đứng, rồi hai góc ngắm níu hai đầu kéo giãn cả khung ra bề ngang cho dẹt như màn chiếu rạp, khung theo sau, giữ một nhịp rồi bật về tỉ lệ cũ",
  spec: K.spec(900, { canh: { trai: X, phai: doi(X), tren: Y, duoi: doi(Y) }, ga: { tx: GX, ty: GY }, gb: { tx: doi(GX), ty: doi(GY) } }),
  ve: K.ve,
};
