import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { tuyen } from "./arrows-opposite-direction-x.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
// ===== sliders-4: ba máng, ba viên bi. Máng nghiêng quanh giữa, bi lăn dọc máng, hai đoạn máng hai bên bi dài ngắn theo bi bằng kênh d. =====
const so = (n) => +n.toFixed(4), dia = (x, y, r) => `M${so(x - r)} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`, R = 2.3333, D = 20; // đầu đoạn máng lùi 0,3 vào dưới nét vòng cho khỏi ló vào lòng bi lúc lăn nhanh
// c: tâm bi ở bản nét, f: ở bản tô (bi tô đặc to hơn nên đi dài hơn một chút).
const MANG = [{ k: "t", y: 5, c: 5.3333, f: 5 }, { k: "g", y: 12, c: 12, f: 12 }, { k: "d", y: 19, c: 18.6667, f: 19 }];
/** M: { t, g, d: { bi: bi lăn bao nhiêu (dương là sang phải), sx, sy, tx2: bi bẹp, mang: kênh r, ty của máng } }, root. Mốc theo khung 60 Hz. */
export const lanBi = (dur, M, root) => {
  const op = hienDong(dur), bp = { yen: yenNghi(dur) }, K = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, n === "o" || n === "deu" ? m : k60(m)]));
  for (const { k, y, c, f } of MANG) {
    const { bi, mang: m, ...bep } = M[k], up = "r" + k, di = k60(bi), b = K(bep), d = (dau) => tuyen(di, (dau ? -1 : 1) / D / 1.01, so((D - (dau ? c - R - 3 : 21 - c - R) + 0.3) / D / 1.01));
    bp[up] = { o: `12 ${y}`, ...K(m) };
    bp[k + "a"] = { o: "12 12", up, d: d(true), op }; bp[k + "b"] = { o: "12 12", up, d: d(false), op };
    bp[k + "n"] = { o: `${c} ${y}`, up, tx: di, ...b }; bp[k + "f"] = { o: `${f} ${y}`, up, tx: tuyen(di, 1.05), ...b };
  }
  return spec(dur, { ...bp, ...(root ? { root: K(root) } : {}) }, { tron: true });
};
/** Máng ngoài: chieu 1 là máng trên (chúc phải trước), -1 là máng dưới. */
const BEN = (chieu) => {
  const q = (m) => tuyen(m, chieu);
  return { bi: q("6L 0, 21F 13.36, 31L 13.36, 45F -.03, 47L -.03, 48S 0"), tx2: q("21L 0, 23O .55, 27S 0, 45L 0, 47O -.45, 52S 0"), sx: "21L 1, 23O .83, 27S 1, 45L 1, 47O .86, 52S 1", sy: "45L 1, 47O 1.06, 52S 1", mang: { r: q("4S -3, 6L -3, 14S 8.5, 27L 8.5, 36S -9, 44L -9, 56S 0"), ty: q("9L 0, 15S -.8, 17L -.8, 21S -.45, 36L -.45, 40S -.95, 42L -.95, 46S -.3, 54S 0") } };
};
const moi = (f) => MANG.map(f).join("");
const doan = (c) => net("yen", "M14.3333 12H21M3 12H9.6667M21 5H7.6667M16.3333 19H3", c) + moi(({ k, y }) => net(k + "a", `M3 ${y}H${3 + D}`, c, AN) + net(k + "b", `M21 ${y}H${21 - D}`, c, AN));
// Máng tô là một thanh liền; điểm phụ diện tích 0 nới khung bao để thanh nghiêng không răng cưa.
const lien = moi(({ k, y }) => mang("r" + k, `M3 ${y - 1}H21a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2ZM0 ${y - 4}h0ZM24 ${y + 4}h0Z`, 2)), bi = (k2, r, c, them) => moi((m) => mang(m.k + k2, dia(m[k2 === "n" ? "c" : "f"], m.y, r), c, them)), vong = moi(({ k, y, c }) => net(k + "n", dia(c, y, R)));
export const VE = { outline: doan(2) + vong, "outline-duo": bi("n", R, 2, 'opacity=".3"') + doan(1) + vong, fill: lien + bi("f", 3), "fill-duo": mo(0.4, lien) + bi("f", 3) };
export default {
  y: "Bi lăn máng: máng trên chúc đầu phải, máng dưới chúc đầu trái, hai viên bi lăn vù qua nhau sang hai đầu kia đập bẹp vào vách, viên giữa chòng chành trên máng bập bênh, rồi máng lật nghiêng ngược lại thì cả ba lăn về đường chéo cũ",
  spec: lanBi(1000, {
    t: BEN(1), d: BEN(-1),
    g: { bi: "9L 0, 15S -2.4, 25S 2.3, 35S -2, 45S .8, 54S 0", mang: { r: "6L 0, 11S -7, 20S 8, 30S -8, 40S 4, 51S 0" } },
  }),
  ve: VE,
};
