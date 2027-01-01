import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
// ===== Dùng chung: cuốn dáng như `dangDoi` ở import.mjs nhưng chỗ đổi dáng né thêm màn 75, 90, 100, 165 Hz =====
// 60, 120, 144 Hz không bao giờ thấy hai dáng chồng nhau, các màn kia né hết mức có thể. f(t): mảng số của dáng, buoc: nấc làm tròn; them: { o, up, tranh: dãy mốc của bộ phận mang nó }. Trả { bp, hinh } như dangDoi, vẽ bằng `lopDang`.
const HZ = [60, 120, 144, 75, 90, 100, 165], DOI = 1.6;
export const dangNe = (dur, ten, f, buoc, { o = "12 12", up, tranh = [] } = {}) => {
  const F = 1000 / 60, g = dur / Math.round(dur * 0.06), M = new Map(), moc = tranh.flatMap((m) => m.split(",").map(parseFloat));
  const dinh = (t, z) => Math.ceil((t - 0.12) / (1000 / z) - 1e-9) * (1000 / z) < t + DOI + 0.12, sat = (t) => [0, 0.6, 1, DOI].some((k) => { const d = t + k, e = d - Math.floor(d / g + 1e-6) * g; return e < 0.56 || moc.some((m) => d - m > 1e-6 && d - m < 0.56); });
  const cho = (i) => { let tot = null, it = 99; for (let j = 0; j < 320; j++) { const t = (i - 0.5) * F + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * 0.05; if (t < (i - 1) * F || t > i * F - DOI || sat(t) || HZ.slice(0, 3).some((z) => dinh(t, z))) continue; const n = HZ.filter((z) => dinh(t, z)).length; if (n < it) { it = n; tot = t; } } if (tot === null) throw Error(`không có chỗ đổi dáng ở ${i * F} ms`); return +tot.toFixed(2); };
  let cu = null;
  for (let i = 0; i * F < dur; i++) {
    const v = f(i * F).map((x, k) => +(Math.round(x / buoc[k]) * buoc[k]).toFixed(3) + 0), k = v.join(" ");
    if (k === cu) continue;
    const t = i ? cho(i) : 0;
    if (cu !== null) M.get(cu).luc.at(-1)[1] = t;
    if (!M.has(k)) M.set(k, { v, luc: [] });
    M.get(k).luc.push([t, dur]); cu = k;
  }
  const n2 = (x) => +x.toFixed(2), op = (luc) => (luc[0][0] ? "0L 0, " : "") + luc.map(([a, b]) => `${a ? `${n2(a)}L 0, ${n2(a + 0.6)}L 1` : "0L 1"}${b < dur ? `, ${n2(b)}L 1, ${n2(b + 0.6)}L 0` : ""}`).join(", ");
  const D = [...M.values()];
  return { bp: Object.fromEntries(D.map(({ luc }, i) => [ten + i, { o, ...(up ? { up } : {}), ...(D.length > 1 ? { op: op(luc) } : {}) }])), hinh: D.map(({ v }, i) => [ten + i, v]) };
};
// ===== Hai nhánh chập vào một thân như khoá kéo =====
// Hai nhánh là một đường liền qua chỗ gặp nhau (con khoá), mỗi độ kéo k một dáng vẽ sẵn, đổi dáng theo khung hình (`dangNe`). k 0 là hình nghỉ, âm là khoá tuột về phía mũi (răng toác, nhánh dài), dương là khoá kéo về phía gốc (hai nhánh khép sát, thân dài ra).
// Thân và đầu mũi tên là `tenKeo`, đuôi thân luôn bám chỗ gặp nhau nên không hở.
const J = 12.6667, V = 3.6667, H0 = 6.3333, T = { chop: [21.6667, 12], canh: [[18, 8.3333], [18, 15.6667]], duoi: [J, 12] }, s = (n) => +n.toFixed(2);
/** hinh: { mo: con khoá tuột tới bao nhiêu khi k = -1, toac: nhánh dang thêm; kep: con khoá lùi bao nhiêu khi k = 1, khep: nhánh khép vào; lui, vao: gốc nhánh lùi ra (k = -1), chạy vào (k = 1) }. */
const choKhoa = (h, k) => J + (k < 0 ? -k * h.mo : -k * h.kep);
const nhanh = (h, k) => {
  const x = choKhoa(h, k), a = H0 + (k < 0 ? -k * h.toac : -k * h.khep), w = V * (1 - 0.18 * k), l = Math.hypot(w, a), cx = x - w, c = Math.min(1.5377, 0.42 * l, Math.max(0.95, cx - V)), u = [w / l, a / l], g = Math.min(V + (k < 0 ? k * h.lui : k * h.vao), cx - c); // gốc nhánh không bao giờ vượt qua đầu cung, kẻo nét giật lùi
  const nua = (d) => [[g, 12 - d * a], [cx - c, 12 - d * a], [cx - c * 0.38, 12 - d * a], [cx + u[0] * c * 0.38, 12 - d * (a - u[1] * c * 0.38)], [cx + u[0] * c, 12 - d * (a - u[1] * c)]].map((p) => p.map(s).join(" "));
  const t = nua(1), b = nua(-1);
  return `M${t[0]}H${t[1].split(" ")[0]}C${t[2]} ${t[3]} ${t[4]}L${s(x)} 12L${b[4]}C${b[3]} ${b[2]} ${b[1]}H${s(g)}`;
};
/** k: mốc độ kéo; ten: mốc mũi tên (mui, cup...). */
export const khoaKeo = (dur, h, k, ten) => {
  const f = doc("tx", k, dur), P = dangNe(dur, "n", (t) => [f(t)], [0.07]), K = tenKeo(dur, T, { ...ten, duoi: Array.from({ length: Math.round(dur * 0.06) + 1 }, (_, i) => { const t = (i * dur) / Math.round(dur * 0.06); return `${t.toFixed(1)}L ${(choKhoa(h, f(t)) - J + (i && t < dur ? 0.2 : 0)).toFixed(3)}`; }).join(", ") });
  const than = (c) => lopDang(P, ([q]) => nhanh(h, q), "net", c);
  const ve = (c, d) => veTen(T, 1, (p, q, them) => (p.startsWith("canh") === d ? net(p, q, c, them) : "")), hai = than(2) + ve(2, false) + ve(1, true);
  return { spec: spec(dur, { ...P.bp, ...nhe(K) }, { tron: true }), ve: { outline: hai, "outline-duo": than(1) + ve(1, false) + ve(1, true), fill: hai, "fill-duo": mo(0.4, than(2), ve(2, false)) + ve(1, true) } };
};
export default {
  y: "Khoá kéo: con khoá ở chỗ hai nhánh gặp nhau tuột về phía mũi làm hai nhánh toác rộng, mũi tên bị hút thụt vào, rồi con khoá kéo phắt ngược lại, hai nhánh khép sát nhập thành thân dài, ép mũi tên vọt ra, rồi nới về",
  ...khoaKeo(900, { mo: 1.7, toac: 1.1, kep: 4, khep: 3, lui: 1, vao: 1.2 }, "185S -1, 215L -1, 385S 1, 470L 1, 680S -.14, 820S 0", { mui: "185S -1.1, 255L -1.1, 385F .9, 425O 1.3, 510L 1.3, 690G -.35, 830G 0" }),
};
