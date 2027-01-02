import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { quayVot } from "./subscription.mjs";
// ===== Băng chuyền trượt đúng một trang: tấm giữa thu về thành tấm trái, tấm phải mở ra thành tấm giữa, khớp lại hình nghỉ =====
// Mỗi khung hình lúc trượt là một dáng vẽ liền cho cả băng (toạ độ thật, nét luôn dày 2, khe giữa hai tấm luôn 2), nên không tấm nào đè tấm nào.
const n = (x) => `${+x.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), KHE = 3.9432, H = 8.3333;
const GIUA = "M9.6667 20.3333H14.3333C15.8067 20.3333 17 19.14 17 17.6667V6.3333C17 4.86 15.8067 3.6667 14.3333 3.6667H9.6667C8.1933 3.6667 7 4.86 7 6.3333V17.6667C7 19.14 8.1933 20.3333 9.6667 20.3333Z";
const TRAI = "M3.0568 5.7715C2.2528 6.0309 1.6667 6.7767 1.6667 7.6667V16.3333C1.6667 17.2233 2.2528 17.9691 3.0568 18.2285", PHAI = "M20.9432 5.7715C21.7472 6.0309 22.3333 6.7767 22.3333 7.6667V16.3333C22.3333 17.2233 21.7472 17.9691 20.9432 18.2285";
const DAY_T = "M4.0002 17.6667V6.3333C4.0002 5.7493 4.1143 5.1972 4.2791 4.6667H3.6668C2.0126 4.6667.6668 6.0124.6668 7.6667V16.3333C.6668 17.9876 2.0126 19.3333 3.6668 19.3333H4.2791C4.1143 18.8028 4.0002 18.2507 4.0002 17.6667Z", DAY_P = "M20.0001 17.6667V6.3333C20.0001 5.7493 19.886 5.1972 19.7212 4.6667H20.3335C21.9877 4.6667 23.3335 6.0124 23.3335 7.6667V16.3333C23.3335 17.9876 21.9877 19.3333 20.3335 19.3333H19.7212C19.886 18.8028 20.0001 18.2507 20.0001 17.6667Z";
const tron1 = (x) => Math.round(x * 10) / 10, kep = (x) => Math.min(1, Math.max(0, x));
/** Một tấm, cạnh ngoài ở x = a, cạnh trong ở b, nửa cao h, góc bo r; mo: cạnh trong hé từ giữa ra (0 kín, 1 chỉ còn hai đầu râu). dao: vẽ ảnh qua trục giữa (tấm phía phải). kin: cạnh trong luôn kín (Fill Duo). Góc vẽ bằng `q` cho nhẹ. */
const tam = (...so) => {
  // Làm tròn trước khi tính, để cạnh đứng không bị xiên vì cộng dồn sai số.
  const [a, b, h, r] = so.slice(0, 4).map(tron1), [mo, dao, kin] = so.slice(4);
  const S = (...v) => v.map(n).join(" ").replace(/ -/g, "-").replace(/(\.\d) \./g, "$1."), X = (x) => n(dao ? 24 - x : x), e = (x) => (dao ? -x : x), hut = a + r - b, [T, D] = [12 - h, 12 + h];
  if (b - a < 0.15) return `M${X(a)} ${n(T + r)}V${n(D - r)}`;
  // Râu ngắn hơn góc bo: chỉ vẽ phần đầu của góc.
  if (hut > 0.01) { const k = 1 - Math.sqrt((b - a) / r), y = tron1(r * k * k), c = tron1(r * k) - y, x = b - a; return `M${X(b)} ${n(T + y)}q${S(e(-x), c, e(-x), r - y)}V${n(D - r)}q${S(0, r - y - c, e(x), r - y)}${kin ? "Z" : ""}`; }
  const g = tron1(Math.min(r, -hut) * (kin ? 1 : kep((1 - mo) * 2))), s = kin ? h : g + (h - g) * kep(1 - 2 * mo), z = kin || h - s < 1.5; // khe giữa hai đầu râu dưới 1 thì vẽ kín luôn
  const H = (x, tu) => (n(x) === n(tu) ? "" : `H${X(x)}`), ngoai = (tu) => `${H(a + r, tu)}q${S(e(-r), 0, e(-r), r)}V${n(D - r)}q${S(0, r, e(r), r)}`;
  return g < 0.6 ? `M${X(b)} ${n(T)}${ngoai(b)}${H(b, a + r)}${z ? "Z" : ""}` : `M${X(b)} ${n(z ? T + g : T + s)}${z || n(s) === n(g) ? "" : `V${n(T + g)}`}q${S(0, -g, e(-g), -g)}${ngoai(b - g)}${H(b - g, a + r)}q${S(e(g), 0, e(g), -g)}${z ? "Z" : n(s) === n(g) ? "" : `V${n(D - s)}`}`;
};
/** u: mốc trượt (0 tới 1 là một trang, âm là kéo ngược, quá 1 là trôi quá); giuaChung: cạnh ngoài của hai tấm lúc đứng ngang nhau; ben: tấm bên xê dịch bằng mấy phần tấm giữa; ra: tấm khuất lùi ra ngoài thêm bao nhiêu. */
export const truotTrang = (dur, u, { chung = 3, ben = 0.3, ra = 0 } = {}) => {
  const U = doc("tx", u, dur), c = 2 * (8.6667 - 2 * chung), ngoai = (v) => 7 - (5.3333 + c) * v + c * v * v;
  let giu = 0; // lúc chạy nhanh mỗi khung hình một dáng, lúc gần khớp thì nửa đơn vị mới đổi
  const P = dangNe(dur, "v", (t) => { const v = U(t); if (v < 0.03 || v > 0.95 || t > dur * 0.62) giu = 0; else if (!giu || Math.abs(v - giu) > 0.06) giu = v; return [giu]; }, [0.001]);
  // Vị trí hai tấm ở độ trượt v; tấm phải là ảnh qua trục của tấm trái lúc 1 - v.
  const cho = (v) => { const a = ngoai(v), b = 17 - 14 * v; return v <= 0.5 ? { a, b, s: v } : { a, b: b + (4 - KHE) * (2 * v - 1), s: v }; };
  const moRa = (v) => kep((v - 0.68) / 0.26), cao = (v) => H - 2 * v * v * (3 - 2 * v), bo = (v) => 2.6667 - 0.6667 * v;
  const mot = (v, dao, kin) => { const { a, b } = cho(v); return tam(a, b, cao(v), bo(v), moRa(v), dao, kin); };
  // Tấm sắp khuất: râu rụt vào rồi cả cạnh thu ngắn.
  const khuat = (v, dao, kin) => { const a = Math.min(1.6667 - ra * kep(v / 0.3), ngoai(v) - KHE), b = ngoai(v) - KHE - ra * kep(v / 0.3) * 0.6, d = kep((v - 0.1) / 0.12); return d > 0.85 ? "" : tam(a, Math.max(a, b), 6.3333 - 5 * d, 2 - 0.8 * d, 1, dao, kin === 1); };
  const bo3 = [["giua", "12 12", 1], ["trai", "1.6667 12", ben], ["phai", "22.3333 12", ben]], nghi = P.bp.v0.op, dx = (k) => u.split(", ").map((m) => { const [a, v] = m.split(" "); const w = +v; return `${a} ${+(Math.max(-3, Math.min(3, (w < 0.5 ? -w : 1 - w) * 12)) * k).toFixed(2) + 0}`; }).filter((m, i, M) => !(/ 0$/.test(m) && / 0$/.test(M[i - 1] ?? "") && / 0$/.test(M[i + 1] ?? ""))).join(", ");
  const bp = { ...P.bp, ...Object.fromEntries(bo3.map(([k, o, m]) => [k, { o, tx: dx(m), op: nghi }])) };
  delete bp.v0;
  const D = P.hinh.slice(1).map(([p, [v]]) => [p, v]);
  // Hai tấm đổi vai dần: tấm đi có phần "giữa" vai(v), tấm tới có vai(1 - v); lớp vai giữa nằm trên lớp vai bên và mờ dần theo nấc 0,2 (khoảng 4 khung hình). dac: ruột tấm bên của Fill còn đặc bao nhiêu.
  const nac = (x, k) => +(Math.round(kep(x) * k) / k).toFixed(2), vai = (v) => nac((0.7 - v) / 0.4, 5), ruot = (v) => nac((0.98 - v) / 0.28, 3), hai = (v) => [[v, false], [1 - v, true]];
  // f(v) trả [độ mờ, đường][]; gom các dáng cùng độ mờ vào một nhóm.
  const lop = (f, kieu, mau, op = 1) => {
    const m = mau === 2 ? "var(--hi-c2,currentColor)" : "currentColor", M = new Map();
    for (const [p, v] of D) { const G = {}; for (const [k, d] of f(v)) if (k && d) G[k] = (G[k] ?? "") + d; for (const [k, d] of Object.entries(G)) M.set(k, (M.get(k) ?? "") + `<path ${mau === 2 ? 'data-color="color-2" ' : ""}data-part="${p}" d="${d}" ${AN}/>`); }
    return `<g data-lop="" style="fill:${kieu === "net" ? "none" : m};stroke:${kieu === "mang" ? "none" : m}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${[...M].map(([k, d]) => (k * op < 1 ? mo(+(k * op).toFixed(2), d) : d)).join("")}</g>`;
  };
  const giua = (kin) => (v) => hai(v).map(([s, dao]) => [vai(s), mot(s, dao, kin)]), rau = (kin) => (v) => [[1, khuat(v, false, kin) + khuat(1 - v, true, kin)]];
  const sau = (kin) => (v) => [...hai(v).map(([s, dao]) => [+(vai(s) < 1), mot(s, dao, kin)]), ...rau(kin)(v)];
  const sauFill = (v) => [...hai(v).map(([s, dao]) => [+(vai(s) < 1 && ruot(s) < 1), mot(s, dao)]), ...rau()(v)], ruotFill = (v) => hai(v).map(([s, dao]) => [vai(s) < 1 ? ruot(s) : 0, mot(s, dao, 1)]), net1 = (v) => [[1, hai(v).map(([s, dao]) => mot(s, dao)).join("")], ...rau()(v)];
  const ben2 = (c) => net("trai", TRAI, c) + net("phai", PHAI, c), dac = '<path data-part="giua" fill="currentColor" d="M14.3333 2.6667H9.6667C7.6413 2.6667 6 4.308 6 6.3333V17.6667C6 19.692 7.6413 21.3333 9.6667 21.3333H14.3333C16.3587 21.3333 18 19.692 18 17.6667V6.3333C18 4.308 16.3587 2.6667 14.3333 2.6667Z"/>';
  return {
    spec: spec(dur, bp, { tron: true }),
    ve: {
      outline: ben2(2) + net("giua", GIUA) + lop(sau(), "net", 2) + lop(giua(), "net", 1),
      "outline-duo": mo(0.3, mang("giua", GIUA, 2)) + lop(giua(1), "mang", 2, 0.3) + ben2(1) + net("giua", GIUA) + lop(net1, "net", 1),
      fill: ben2(2) + dac + lop(sauFill, "net", 2) + lop(ruotFill, "dac", 2) + lop(giua(1), "dac", 1),
      "fill-duo": mo(0.4, mang("trai", DAY_T, 2) + mang("phai", DAY_P, 2) + lop(sau(1), "dac", 2)) + dac + lop(giua(1), "dac", 1),
    },
  };
};
export default {
  y: "Trượt đúng một trang: cả băng bị kéo nhẹ ngược sang phải, rồi vuốt sang trái, tấm giữa thu nhỏ lùi về làm tấm bên trái, tấm bên phải nở ra chạy vào giữa, tấm trái cũ khuất đi và một tấm mới ló ra ở mép phải, trôi quá tay một chút rồi khớp lại",
  ...truotTrang(880, `120S -.085, 145L -.085, ${quayVot(145, -0.085, 510, 1.085, 0.2, 0.4)}, 690S .985, 810S 1`),
};
