import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Gốc của họ arrow-corner-*: hai mũi ở hai đầu một góc bo. Mũi `a` nằm trên nhánh ngang, mũi `b` trên nhánh dọc.
// Hướng [h, v]: h = 1 mũi ngang chỉ sang phải, -1 sang trái; v = 1 mũi dọc chỉ xuống, -1 chỉ lên.
// Mỗi nhánh (`goca`, `gocb`) là một nét liền từ giữa cung bo ra quá chỗ mũi nghỉ 4,4 đơn vị, bớt đầu ngoài bằng `d` theo đúng mốc của mũi,
// nên nhánh dài ngắn thật mà nét luôn dày 2 và mũi luôn dính nhánh. Xoay nhánh quanh tâm cung thì nó vẫn tiếp tuyến với góc bo.
// `yen` là cả góc lúc nghỉ; `khopa`, `khopb` chỉ là khớp xoay để mũi đi theo nhánh, không có hình.
const BO = 2.6667, DAI = 14.6667, VUON = 4.4, HUT = 0.3, so = (n) => +n.toFixed(4), P = (x, y) => `${so(x)} ${so(y)}`;
/** Nhân mọi giá trị trong dãy mốc với k. */
export const nhan = (moc, k) => moc.split(",").map((x) => { const [t, v] = x.trim().split(/\s+/); return `${t} ${so(v * k)}`; }).join(", ");
/** Nhân rồi cộng. */
const tuyen = (moc, k, c) => moc.split(",").map((x) => { const [t, v] = x.trim().split(/\s+/); return `${t} ${so(v * k + c)}`; }).join(", ");
/** Đỉnh góc (chỗ hai nhánh gặp nhau nếu không bo). */
export const dinh = ([h, v]) => [h < 0 ? 17 : 7, v > 0 ? 7 : 17];
/** Tâm cung bo, dạng "x y". */
export const tam = (H) => { const [x, y] = dinh(H); return P(x + H[0] * BO, y + H[1] * BO); };
/** Cả góc lúc nghỉ, vẽ từ mũi dọc sang mũi ngang; bot: thân ngắn lại ở hai đầu [ngang, dọc]. */
export const caGoc = ([h, v], [na, nb] = [0, 0]) => { const [x, y] = dinh([h, v]); return `M${P(x, y + v * (DAI - nb))}V${so(y + v * BO)}A${BO} ${BO} 0 0 ${h * v > 0 ? 1 : 0} ${P(x + h * BO, y)}H${so(x + h * (DAI - na))}`; };
/** Một nhánh: từ giữa cung (dư q độ sang phía kia) ra quá chỗ mũi nghỉ VUON đơn vị. */
const canhCo = ([h, v], ngang, q) => {
  const [x, y] = dinh([h, v]), g = ((45 + q) * Math.PI) / 180, cx = x + h * BO, cy = y + v * BO, s = BO * Math.sin(g), c = BO * Math.cos(g);
  return ngang ? `M${P(cx - h * s, cy - v * c)}A${BO} ${BO} 0 0 ${h * v > 0 ? 1 : 0} ${P(cx, y)}H${so(x + h * (DAI + VUON))}` : `M${P(cx - h * c, cy - v * s)}A${BO} ${BO} 0 0 ${h * v > 0 ? 0 : 1} ${P(x, cy)}V${so(y + v * (DAI + VUON))}`;
};
/** Bốn style. to: [mũi ngang, mũi dọc] bản tô. q: phần cung dư ở giữa góc, phải lớn hơn số độ khép của mỗi nhánh. */
export const veGoc = (H, to, { q = 4 } = {}) => {
  const [h, v] = H, [x, y] = dinh(H), mx = x + h * DAI, my = y + v * DAI, W = 4.6667;
  const than = (c, n) => net("yen", caGoc(H, [n, n]), c) + net("goca", canhCo(H, true, q), c, AN) + net("gocb", canhCo(H, false, q), c, AN);
  const dau = net("daua", `M${P(mx - h * W, y - W)}L${P(mx, y)}L${P(mx - h * W, y + W)}`) + net("daub", `M${P(x - W, my - v * W)}L${P(x, my)}L${P(x + W, my - v * W)}`);
  const kin = mang("daua", to[0]) + mang("daub", to[1]);
  return { outline: than(2, 0) + dau, "outline-duo": than(1, 0) + dau, fill: than(2, 0.3333) + kin, "fill-duo": mo(0.4, than(2, 0.3333)) + kin };
};
/** Hiện suốt lượt, ẩn lúc nghỉ. */
export const hien = (dur) => ({ op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` });
/** Bộ phận của góc. a, b: mũi ngang, mũi dọc đi ra (dương) hay rút vào (âm). ga, gb: nhánh ngang, dọc khép vào nhau (dương) hay mở ra (âm), độ. root: cả icon. q: như veGoc.
 * luoi: [từ, tới] ms, quãng chạy nhanh mà mọi bộ phận phải lấy mẫu cùng lưới 4 ms; thiếu nó hai nhánh nội suy lệch nhau giữa hai khung, góc bo có gờ. */
export const gocTheo = (dur, H, { a = "1L 0", b = "1L 0", ga = "1L 0", gb = "1L 0", root, q = 4, luoi, them = {} }) => {
  const [h, v] = H, o = tam(H), L = (BO * (45 + q) * Math.PI) / 180 + DAI - BO + VUON, rut = (m) => tuyen(`0L 0, ${m}`, -1 / L / 1.01, (VUON + HUT) / L / 1.01);
  const ra = nhan(ga, h * v), rb = nhan(gb, -h * v);
  const S = spec(dur, {
    ...(root ? { root: { o, ...root } } : {}), yen: { o, op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` },
    khopa: { o, r: ra }, khopb: { o, r: rb }, goca: { o, r: ra, d: rut(a), ...hien(dur) }, gocb: { o, r: rb, d: rut(b), ...hien(dur) },
    daua: { o, up: "khopa", tx: nhan(a, h) }, daub: { o, up: "khopb", ty: nhan(b, v) }, ...them,
  }, { tron: true });
  if (luoi) { const k = track("k", Array.from({ length: Math.floor((luoi[1] - luoi[0]) / 4) + 1 }, (_, i) => `${luoi[0] + 4 * i}L 0`).join(", "), dur); for (const x of Object.values(S.parts)) x.k = k; }
  return S;
};
export const HUONG = [-1, 1];
export default {
  y: "Sợi dây luồn qua góc: mũi trái kéo ra thì mũi dưới bị rút vào, rồi mũi dưới giật mạnh xuống lôi mũi trái chạy vào, dây trượt nhẹ rồi cân lại",
  spec: gocTheo(850, HUONG, {
    a: "160S 1.5, 185L 1.5, 420G -3.6, 470L -3.6, 665G .7, 830G 0",
    b: "170S -2.6, 195L -2.6, 405G 2.4, 470L 2.4, 660G -.8, 830G 0",
    root: { tx: "160S .3, 185L .3, 420G -.5, 470L -.5, 665G .2, 830G 0", ty: "160S .3, 405G -1.2, 470L -1.2, 660G .1, 830G 0" },
  }),
  ve: veGoc(HUONG, [
    "M7 12.6667c-.256 0-.512-.0973-.7067-.2933L1.6267 7.7067c-.3907-.3907-.3907-1.024 0-1.4147L6.2933 1.6267c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-3.96 3.96 3.96 3.96c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933Z",
    "M17 22.6667c-.256 0-.512-.0973-.7067-.2933l-4.6667-4.6667c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.96 3.96 3.96-3.96c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-4.6667 4.6667c-.1947.1947-.4507.2933-.7067.2933Z",
  ]),
};
