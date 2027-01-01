import { spec, track, net, mang, mo, khoet, AN } from "./_dung.mjs";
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
const so = (n) => +n.toFixed(4), BO = 2.6667, CU = "0.0667";
const tach = (moc) => `0L 0, ${moc}`.split(",").map((x) => { const [, t, v] = /^\s*([\d.]+[OGFPSL]?)\s+(\S+)/.exec(x); return [t, +v]; });
/** Ghép hai dãy mốc bằng công thức bậc nhất f(a, b): cùng mốc thì ghi thẳng, khác mốc thì lấy mẫu. */
const ghep = (dur, a, b, f) => {
  const A = tach(a), B = tach(b);
  if (A.length === B.length && A.every(([t], i) => t === B[i][0])) return A.map(([t, v], i) => `${t} ${so(f(v, B[i][1]))}`).join(", ");
  const [P, Q] = [a, b].map((m) => track("t", m, dur));
  return layMau(dur, "", "", (t) => ({ v: f(tai(P, t), tai(Q, t)) }), [...P, ...Q].map((m) => m[0])).v;
};
const dia = (x, y, r) => `M${so(x)} ${so(y - r)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const hop = (x, y, w, h, r) => { const c = so(r * 0.4477), e = so(r - c); return `M${so(x + r)} ${so(y)}H${so(x + w - r)}c${e} 0 ${r} ${c} ${r} ${r}V${so(y + h - r)}c0 ${e} ${-c} ${r} ${-r} ${r}H${so(x + r)}c${-e} 0 ${-r} ${-c} ${-r} ${-r}V${so(y + r)}c0 ${-e} ${c} ${-r} ${r} ${-r}Z`; };
export const tyLe = ([x, y, w, h], cheo = 1, doiCo = false) => {
  const x2 = x + w, y2 = y + h, r = BO, a = so(x + r), b = so(x2 - r), c = so(y + r), d = so(y2 - r), X = so(x), Y = so(y), X2 = so(x2), Y2 = so(y2), P = AN + ' style="stroke-linecap:butt"';
  const VIEN = `M${a} ${Y}H${b}A${r} ${r} 0 0 1 ${X2} ${c}V${d}A${r} ${r} 0 0 1 ${b} ${Y2}H${a}A${r} ${r} 0 0 1 ${X} ${d}V${c}A${r} ${r} 0 0 1 ${a} ${Y}Z`, KHOI = hop(x - 1, y - 1, w + 2, h + 2, so(r + 1));
  // Góc ngắm: le là khoảng lùi vào so với đường giữa nét khung.
  const ngam = (le) => { const l = so(x + le), p = so(x2 - le), t = so(y + le), q = so(y2 - le); return cheo === 1 ? [`M${l} ${so(t + 4)}V${t}H${so(l + 4)}`, `M${so(p - 4)} ${q}H${p}V${so(q - 4)}`] : [`M${p} ${so(t + 4)}V${t}H${so(p - 4)}`, `M${so(l + 4)} ${q}H${l}V${so(q - 4)}`]; };
  const NET = ngam(4), TO = ngam(10 / 3), goc = (m, f) => f("ga", m[0]) + f("gb", m[1]);
  // Bốn góc bo, bốn cạnh, mỗi cạnh thêm một lõi mảnh cắm sâu vào góc cho kín chỗ nối mà mép ngoài không đậm.
  const k = (n) => `c0 ${so(-(r - r * 0.4477))} ${n}`;
  const manh = !doiCo ? "" : [["tt", `M${X} ${so(c + +CU)}V${c}${k(`${so(r * 0.4477)} ${-r} ${r} ${-r}`)}h${CU}`], ["tp", `M${X2} ${so(c + +CU)}V${c}${k(`${so(-r * 0.4477)} ${-r} ${-r} ${-r}`)}h-${CU}`], ["dp", `M${X2} ${so(d - +CU)}V${d}c0 ${so(r - r * 0.4477)} ${so(-r * 0.4477)} ${r} ${-r} ${r}h-${CU}`], ["dt", `M${X} ${so(d - +CU)}V${d}c0 ${so(r - r * 0.4477)} ${so(r * 0.4477)} ${r} ${r} ${r}h${CU}`]].map(([p, q]) => net(p, q, 1, P)).join("")
    + [["ct", `M${a} ${Y}H${b}`, `M${so(a - 1)} ${Y}H${so(b + 1)}`], ["cd", `M${a} ${Y2}H${b}`, `M${so(a - 1)} ${Y2}H${so(b + 1)}`], ["cl", `M${X} ${c}V${d}`, `M${X} ${so(c - 1)}V${so(d + 1)}`], ["cr", `M${X2} ${c}V${d}`, `M${X2} ${so(c - 1)}V${so(d + 1)}`]].map(([p, q, loi]) => net(p, q, 1, P) + net(p, loi, 1, P).replace('stroke-width="2"', 'stroke-width="1"')).join("");
  const khoi = (m) => (!doiCo ? "" : [["tt", dia(a, c, 3.6667)], ["tp", dia(b, c, 3.6667)], ["dp", dia(b, d, 3.6667)], ["dt", dia(a, d, 3.6667)], ["tn", `M${so(x - 1)} ${c}H${so(x2 + 1)}V${d}H${so(x - 1)}Z`], ["td", `M${a} ${so(y - 1)}H${b}V${so(y2 + 1)}H${a}Z`]].map(([p, q]) => mang(p, q, m, AN)).join(""));
  const ruot = doiCo ? mang("ru", `M${so(x + 0.4)} ${so(y + 0.4)}H${so(x2 - 0.4)}V${so(y2 - 0.4)}H${so(x + 0.4)}Z`, 2, AN) : "", vien = net("yen", VIEN) + manh;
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
      const g = (tx, ty) => ({ ...O, tx, ty, op }), ngang = (ty) => ({ ...up, o: `${a} 12`, tx: l, ty, sx: rong(b - a), op }), dung = (tx) => ({ ...up, o: `12 ${c}`, tx, ty: t, sy: cao(d - c), op });
      return spec(dur, {
        yen: { ...O, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, tt: g(l, t), tp: g(q, t), dp: g(q, u), dt: g(l, u), ct: ngang(t), cd: ngang(u), cl: dung(l), cr: dung(q),
        tn: { ...up, o: `${so(x - 1)} ${c}`, tx: l, ty: t, sx: rong(w + 2), sy: cao(d - c), op }, td: { ...up, o: `${a} ${so(y - 1)}`, tx: l, ty: t, sx: rong(b - a), sy: cao(h + 2), op },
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
