import { spec, mo, khoet, den as khoi } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { doi } from "./focus.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Dùng chung cho upload-2, upload-3: hộp hở miệng ở trên, mỗi dáng một đường liền (cung tròn nối liền hướng nên không gãy, nét luôn dày 2), cả hộp nhấc hạ bằng transform `hop` =====
// H: { x1, x2, y1, y2: đường giữa nét; mep: môi dài tới đâu tính từ x1; nghi: đường lúc nghỉ; nen: mép trên của nền Outline Duo }.
// Dáng q = [lun, ha, khep, phinh, vong]: miệng hạ xuống; môi mở ngược lên (độ); môi dài thêm; vách phồng; đáy võng.
const R = 2.6667, RAD = Math.PI / 180, s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), CUA = 2.8, SO = ["lun", "ha", "khep", "phinh", "vong"];
/** kin: khép miệng cho mảng tô, số là miệng hạ thấp hơn môi bao nhiêu (false: để hở). Môi mở (ha) thì miệng hạ thêm theo, hai cánh cửa nhô lên thành chữ U. */
export const duongHo = (H, kin = false) => (q) => {
  const [lun, ha, khep, phinh, vong] = q; if (kin === false && q.every((v) => !v)) return H.nghi;
  const g = (b, l) => (2 * Math.atan((2 * b) / l)) / RAD, c1 = [H.x1 + R, H.y1 + R + lun], c2 = [H.x1 + R, H.y2 - R], pv = g(phinh, c2[1] - c1[1]), pd = g(vong, H.x2 - H.x1 - 2 * R), P = (c, a) => [c[0] + R * Math.cos(a * RAD), c[1] + R * Math.sin(a * RAD)], soi = ([x, y]) => [24 - x, y], w = ([x, y]) => `${s(x)} ${s(y)}`;
  const cung = (p, d, b) => { const r = s(Math.hypot(d[0] - p[0], d[1] - p[1]) / 2 / Math.sin(Math.abs(b) * RAD)); return Math.abs(b) < 0.2 ? `L${w(d)}` : `A${r} ${r} 0 0 ${b > 0 ? 0 : 1} ${w(d)}`; }, bo = (d) => `A2.67 2.67 0 0 0 ${w(d)}`;
  const goc = P(c1, 270 - ha), l = H.mep - R + khep, moi = [goc[0] + l * Math.cos(ha * RAD), goc[1] - l * Math.sin(ha * RAD)], a = P(c1, 180 + pv), b = P(c2, 180 - pv), c = P(c2, 90 + pd);
  const d = `M${w(moi)}L${w(goc)}${bo(a)}${cung(a, b, pv)}${bo(c)}${cung(c, soi(c), pd)}${bo(soi(b))}${cung(soi(b), soi(a), pv)}${bo(soi(goc))}L${w(soi(moi))}`;
  const u = CUA * Math.max(0, Math.sin(ha * RAD));
  return kin === false ? d : `${d}L${w([24 - moi[0] - kin, moi[1] + kin + u])}H${s(moi[0] + kin)}Z`;
};
const H_DAY = 20.5;
/** moc: { lun, ha, khep, phinh, vong } (phinh là số thì phồng theo tỉ lệ của lun, các lượt dùng lại chung dáng nên nấc nhỏ mà nhẹ), nhay (cả hộp, dương là xuống) và r (cả hộp nghiêng quanh giữa đáy). */
export const hopHo = (dur, { nhay = "0L 0", r, ...moc }, nac = [0.25, 5, 0.4, 0.25, 0.25]) => { const theo = typeof moc.phinh === "number", f = SO.map((k) => (moc[k] && !(theo && k === "phinh") ? doc("tx", moc[k], dur) : () => 0)), q = theo ? (t) => { const l = Math.round(f[0](t) / nac[0]) * nac[0]; return [l, 0, 0, l * moc.phinh, 0]; } : giuNac(dur, (t) => f.map((g) => g(t)), nac), F = dangNe(dur, "h", q, SO.map(() => 0.001), { up: "hop", tranh: [nhay, ...(r ? [r] : [])] }); return { F, bp: { hop: { o: `12 ${H_DAY}`, ty: nhay, ...(r ? { r } : {}) }, ...(moc.ha ? {} : { mieng: { o: "12 12", up: "hop", ty: doi(moc.lun, (v) => (v ? v + 0.15 : 0)) } }), ...F.bp } }; };
/** Thân mũi tên thẳng đứng: nối thêm khúc ngang ở phần không vẽ để Chromium không cắt sát khung bao (như download-4). */
export const tenDung = (dur, T, ten) => { const K = nhe(tenKeo(dur, T, ten)), L = Math.abs(T.duoi[1] - T.chop[1]) + 14; K.can.d = K.can.d.split(", ").map((m) => { const [t, v] = m.split(" "); return `${t} ${((1 - (L * (1 - 1.01 * v)) / (L + 8)) / 1.01).toFixed(4)}`; }).join(", "); return K; };
export const veDung = (T, c, ve) => veTen(T, c, ve).replace(/(data-part="can"[^>]* d="[^"]+)"/g, '$1h2h-4h2"');
/** dac (chỉ khi môi nằm phẳng, không có `ha`): bản Fill là khối đặc, mũi tên nằm trong là lỗ khoét, thò ra ngoài là màu 2. */
export const veHo = (F, H, T, dac = false) => {
  const vien = lopDang(F, duongHo(H), "net"), to = (c) => lopDang(F, duongHo(H, 0), "dac", c), den = (p, d, a) => netDen(p, d, 2, a);
  return {
    outline: vien + veDung(T, 2), "outline-duo": mo(0.3, lopDang(F, duongHo(H, H.nen - H.y1), "mang", 2)) + vien + veDung(T, 1),
    fill: dac ? khoet(veDung(T, 1, den), to(1), "f") + khoet(khoi("mieng", `M-40 ${H.y1 - 1}H64V64H-40Z`), veDung(T, 2), "g") : vien + veDung(T, 2), "fill-duo": mo(0.4, to(2)) + veDung(T, 1),
  };
};
// ===== upload-2: chim cúc cu ở đồng hồ treo tường =====
const H = { x1: 3, x2: 21, y1: 4.3333, y2: 19.6667, mep: 3.3437, nen: 4, nghi: "M17.6563 4.3333H18.3333C19.8067 4.3333 21 5.52 21 7V17C21 18.48 19.8067 19.6667 18.3333 19.6667H5.6667C4.1933 19.6667 3 18.48 3 17V7C3 5.52 4.1933 4.3333 5.6667 4.3333H6.3437" }, T = { chop: [12, 4.3333], canh: [[8, 8.3333], [16, 8.3333]], duoi: [12, 15.6667] };
export const cucCu = (dur, hop, ten, nac) => { const K = hopHo(dur, hop, nac); return { spec: spec(dur, { ...K.bp, ...tenDung(dur, T, ten) }, { tron: true }), ve: veHo(K.F, H, T) }; };
export default {
  y: "Chim cúc cu ở đồng hồ treo tường: chim lùi vào một chút cho lò xo nén, rồi phóng vọt lên, hai cánh hích hai cánh cửa ở nóc bật tung ra hai bên, đồng hồ giật lún xuống, chim ló hẳn đầu ra ngoài kêu một tiếng, rồi thụt vào, hai cửa sập lại, hé ra một chút rồi khép",
  ...cucCu(920, {
    ha: "212L 0, 300O 75, 470L 75, 610F -6, 700O 9, 820S 0", khep: "212L 0, 300O .8, 470L .8, 610F 0", nhay: "150S .3, 200L .3, 300O 1.4, 400L 1.3, 540S 0, 612L 0, 670O .5, 820S 0",
  }, { mui: "150S -1.3, 180L -1.3, 315O 3.1, 440L 3, 590G -.5, 730S 0", duoi: "150S -1.2, 185L -1.2, 345O 5.6, 440L 5.4, 600G -.6, 740S 0", cup: "180L 0, 235S 9, 440L 7, 620S -3, 740S 0" }),
};
