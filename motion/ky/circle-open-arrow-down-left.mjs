import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc, ghi, tach } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
// ===== Dùng chung cho họ circle-open-arrow-* (tám hướng): vòng hở, đuôi tên nối vào đầu vòng, khe nằm một bên đuôi =====
// Vòng lúc động là hai nửa cung mọc từ điểm đối diện đuôi, mỗi nửa một đầu khe rút dài tuỳ ý nên nét luôn dày 2. Lúc nghỉ là nét gốc `vy`.
// Bản tô: mép đĩa chính là vòng; đuôi tên là lỗ khoét, đuôi chui vào trong thì mép tự liền lại sau đuôi; `khe` là rãnh ở mép đĩa, chỉ cần khi vòng xoay.
const R = 9.6667, RAD = Math.PI / 180, O = "12 12", DAI_F = 1.6, so = (n) => +n.toFixed(4);
/** Góc khe lúc nghỉ, độ. */
export const KHE = 24.44;
/** Hình của một hướng. goc: hướng chỉ trên màn hình, độ, 0 là sang phải, 90 là xuống. h: từ đuôi vòng đi theo kim đồng hồ (1) hay ngược (-1). */
export const hinhVong = (goc, h = 1) => {
  const c = Math.cos(goc * RAD), s = Math.sin(goc * RAD), cheo = goc % 90 !== 0, mui = cheo ? 4.2426 : 4.3333, canh = cheo ? 6 : 6.1282;
  const p = (r, a) => [so(12 + r * Math.cos(a * RAD)), so(12 + r * Math.sin(a * RAD))], chop = p(mui, goc);
  const T = { chop, canh: [-135, 135].map((a) => [so(chop[0] + canh * Math.cos((goc + a) * RAD)), so(chop[1] + canh * Math.sin((goc + a) * RAD))]), duoi: p(R, goc + 180) };
  /** Cung từ a tới b, tính từ chỗ đuôi theo chiều của vòng, chẻ khúc 10 độ. */
  const cung = (a, b) => { const n = Math.ceil(Math.abs(b - a) / 10), q = b > a === h > 0 ? 1 : 0; return `M${p(R, goc + 180 + h * a).join(" ")}` + Array.from({ length: n }, (_, i) => `A${R} ${R} 0 0 ${q} ${p(R, goc + 180 + h * (a + ((b - a) * (i + 1)) / n)).join(" ")}`).join(""); };
  // Bản Fill Duo của hướng chéo vẽ to hơn các style khác một chút: đúng cỡ của hướng thẳng.
  const chopD = p(4.3333, goc), TD = { ...T, chop: chopD, canh: [-135, 135].map((a) => [so(chopD[0] + 6.1282 * Math.cos((goc + a) * RAD)), so(chopD[1] + 6.1282 * Math.sin((goc + a) * RAD))]) };
  return { goc, h, c, s, T, TD, TF: { ...T, duoi: p(R + DAI_F, goc + 180) }, p, cung };
};
// Bỏ kênh đứng yên và các mốc thẳng hàng (sai số nhỏ hơn mắt thấy) cho nhẹ dữ liệu.
const SAI = { t: 0.01, r: 0.05, k: 0.05, s: 0.001, d: 0.0005 };
export const gon = (bp) => Object.fromEntries(Object.entries(bp).map(([n, b]) => [n, Object.fromEntries(Object.entries(b).flatMap(([k, v]) => {
  if (["o", "up", "op", "deu"].includes(k) || v === undefined) return v === undefined ? [] : [[k, v]];
  const P = v.split(", ").map((m) => m.split("L ").map(Number)), e = SAI[k[0]], nghi = k[0] === "s" ? 1 : 0;
  if (P.every((x) => !(Math.abs(x[1] - nghi) > e / 4))) return [];
  const giu = (a, b) => { let w = e, j = -1; for (let i = a + 1; i < b; i++) { const d = Math.abs(P[i][1] - P[a][1] - ((P[b][1] - P[a][1]) * (P[i][0] - P[a][0])) / (P[b][0] - P[a][0])); if (d > w) { w = d; j = i; } } return j < 0 ? [b] : [...giu(a, j), ...giu(j, b)]; };
  return [[k, [0, ...giu(0, P.length - 1)].map((i) => `${P[i][0]}L ${P[i][1]}`).join(", ")]];
}))]));
/**
 * Mọi bộ phận của một lượt. moc là các dãy mốc, thiếu thì đứng yên:
 *   vòng: di (dời dọc hướng chỉ), ngang (dời sang bên phải hướng chỉ), tx, ty (dời theo màn hình), xoay (độ), doc (co giãn dọc hướng chỉ), be (co giãn ngang);
 *   khe: g1 (đầu vòng phía đuôi rút lại, độ, nghỉ 0), g2 (đầu kia, nghỉ KHE, ghi sẵn), ranh (rãnh ở bản tô ăn sâu vào, 3,2 là vừa);
 *   tên, tính theo vòng đã dời: mui, duoi (quãng đi tới; đuôi tính từ chỗ nối với vòng kể cả khi vòng co giãn), lech, cup, nghieng; nga (cả tên ngả quanh tâm vòng, độ).
 */
export const vongTen = (dur, H, moc) => {
  const { c, s, T, TF, goc } = H, f = (k, n = 0) => (moc[k] ? doc(n === 1 ? "s" : "tx", k === "g2" ? `0L ${KHE}, ${moc[k]}` : moc[k], dur) : () => n);
  const di = f("di"), ngang = f("ngang"), tx = f("tx"), ty = f("ty"), xoay = f("xoay"), a = f("doc", 1), b = f("be", 1), g1 = f("g1"), g2 = f("g2", KHE), ranh = f("ranh"), nga = f("nga");
  const X = (t) => di(t) * c - ngang(t) * s + tx(t), Y = (t) => di(t) * s + ngang(t) * c + ty(t), tren = (t) => X(t) * c + Y(t) * s, ben = (t) => -X(t) * s + Y(t) * c;
  const op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2];
  const vi = (t) => { const p = a(t), q = b(t), x = Math.cos(xoay(t) * RAD), y = Math.sin(xoay(t) * RAD), A = p * c * c + q * s * s, B = (p - q) * c * s, D = p * s * s + q * c * c; return { tx: X(t), ty: Y(t), ...tach(A * x + B * y, B * x + D * y, -A * y + B * x, -B * y + D * x) }; };
  const V = (them) => khung(dur, O, undefined, (t) => ({ ...vi(t), ...them?.(t) }), DOI);
  const lien = (q) => { let truoc = 0; q.r = q.r.split(", ").map((m) => { const [t, v] = m.split(" "); const x = +v - 360 * Math.round((+v - truoc) / 360); truoc = x; return `${t} ${x.toFixed(4)}`; }).join(", "); return q; };
  const duoi = f("duoi"), mui = f("mui"), D = (t) => duoi(t) + tren(t) + R * (1 - a(t)), du = (t) => DAI_F * Math.min(1, Math.max(0, 1 - duoi(t) / 2.5)), lech = f("lech");
  const k = { mui: ghi((t) => mui(t) + tren(t), dur), lech: ghi((t) => lech(t) + ben(t), dur), cup: moc.cup, nghieng: moc.nghieng };
  const ten = tenKeo(dur, T, { ...k, duoi: ghi(D, dur) }), to = tenKeo(dur, TF, { ...k, duoi: ghi((t) => D(t) - du(t) + DAI_F, dur) });
  const cho = moc.nga ? { up: "nga" } : {}, mang_ = (q) => ({ ...q, ...cho });
  return gon({
    ...(moc.nga ? { nga: khung(dur, O, undefined, (t) => { const q = nga(t), x = Math.cos(q * RAD), y = Math.sin(q * RAD); return { tx: X(t) * (1 - x) + Y(t) * y, ty: Y(t) * (1 - x) - X(t) * y, r: q }; }, DOI) } : {}),
    canhA: mang_(ten.canhA), canhB: mang_(ten.canhB), cany: ten.cany, can: mang_(ten.can), canyf: to.cany, canf: mang_(to.can),
    vy: { o: O, op: op.yen }, dia: lien(V()), to: { o: O, op: op.yen }, diat: { ...lien(V()), op: op.dong },
    v1: { ...lien(V((t) => ({ d: g1(t) / 180 / 1.01 }))), op: op.dong }, v2: { ...lien(V((t) => ({ d: g2(t) / 180 / 1.01 }))), op: op.dong },
    ...(moc.ranh ? { khe: { ...lien(V((t) => ({ d: (1 - (4 + ranh(t)) / 8) / 1.01 }))), op: op.dong } } : {}),
  });
};
/** Bốn style. vy, to: nét vòng Outline và khối Fill, lấy `d` từ `public/svg/` để hình nghỉ trùng từng điểm ảnh; ranh: true khi moc có `ranh`. */
export const veVongTen = (H, vy, to, ranh = false) => {
  const { T, TD, TF, p, goc, cung } = H, den2 = (q, d, them = "") => netDen(q, d, 2, them);
  const vong = net("vy", vy) + net("v1", cung(180, 0), 1, AN) + net("v2", cung(180, 360), 1, AN);
  const khe = ranh ? den2("khe", `M${p(16, goc + 180).join(" ")}L${p(8, goc + 180).join(" ")}`, AN) : "";
  const lo = veTen(TF, 1, (q, d, them) => den2({ cany: "canyf", can: "canf" }[q] ?? q, d, them));
  const dia = (r, c, them) => mang("dia", `M${12 - r} 12A${r} ${r} 0 0 1 ${12 + r} 12A${r} ${r} 0 0 1 ${12 - r} 12Z`, c, them), R2 = 10.6667;
  return {
    outline: veTen(T, 2) + vong, // như SVG gốc: vòng đè lên đuôi
    "outline-duo": dia(R, 2, 'opacity=".3"') + vong + veTen(T, 1),
    fill: mang("to", to) + khoet(lo + khe, dia(R2, 1, AN).replace('"dia"', '"diat"'), "f"),
    "fill-duo": (khe ? khoet(khe, dia(R2, 2, 'opacity=".4"'), "d") : dia(R2, 2, 'opacity=".4"')) + veTen(TD, 1),
  };
};
// ===== circle-open-arrow-down-left =====
export const H = hinhVong(135, -1);
const DUR = 900;
export default {
  y: "Mũi tên lùi ra ngoài miệng vòng, hai mép khe há rộng, tên lao tọt vào trong, khe táp lại sau đuôi, vòng phình bụng nuốt ực một cái, rồi hé miệng cho đuôi tên thò ra lại",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "170S -3, 205L -3, 335F 2.1, 420O 1.8, 500L 1.8, 660G -.6, 800G 0", duoi: "170S -3, 215L -3, 340F 4, 390O 5.2, 500L 5.2, 655G -.7, 790G 0",
    g1: "110S 18, 318L 18, 378G 0", g2: "150S 33, 318L 33, 385G 0, 530L 0, 625S 31, 790G 24.44",
    di: "170S .5, 215L .5, 345G -.7, 440O .8, 600G -.2, 760G 0", doc: "330L 1, 420O .91, 540S 1.05, 680G .985, 820G 1", be: "330L 1, 420O 1.07, 540S .96, 680G 1.01, 820G 1",
  }), { tron: true }),
  ve: veVongTen(H, "M18.836 5.164c-3.775-3.775-9.896-3.775-13.67 0-3.775 3.775-3.775 9.896 0 13.67 3.774 3.775 9.895 3.775 13.67 0a9.67 9.67 0 0 0 2.217-10.231", "M11.4147 14H15c.552 0 1 .448 1 1s-.448 1-1 1H9c-.552 0-1-.448-1-1V9c0-.552.448-1 1-1s1 .448 1 1v3.5853l8.7987-8.7973C16.952 2.256 14.5814 1.3333 12 1.3333 6.1187 1.3333 1.3333 6.1187 1.3333 12S6.1186 22.6667 12 22.6667 22.6667 17.8814 22.6667 12c0-2.5813-.9227-4.9507-2.4547-6.7973L11.4133 14Z"),
};
