import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DU, netNe, yenDong } from "./chats.mjs";
import { tron } from "./connected-dots-2.mjs";
import { chia } from "./link-2-slash.mjs";
import { chamBao } from "./content-notification.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
const C = [19.3333, 4.6667], GOC = [3, 21], ch = chamBao(C), s2 = (p) => p.join(" ");
const TO = "M19.6667 11.658V18.3333C19.6667 19.8067 18.4733 21 17 21H5.6667C4.1933 21 3 19.8067 3 18.3333V7C3 5.5267 4.1933 4.3333 5.6667 4.3333H12.342";
// Hai nét viền cùng đi từ giữa góc bo dưới trái, chỗ nối nằm trên cung nên không lộ mấu.
const TREN = "M3.7808 20.2192C3.2983 19.7367 3 19.07 3 18.3333V7C3 5.5267 4.1933 4.3333 5.6667 4.3333H17C18.4733 4.3333 19.6667 5.5267 19.6667 7V11", DUOI = "M3.7808 20.2192C4.2633 20.7017 4.93 21 5.6667 21H17C18.4733 21 19.6667 19.8067 19.6667 18.3333V7C19.6667 5.5267 18.4733 4.3333 17 4.3333H12";
// Ô dẹp theo đường chéo thì góc dưới trái mảnh đi: miếng đệm nấp dưới nét, trồi vào trong góc theo độ dẹp để nét luôn từ 1,75.
const DEM = "M4 16.9Q4 20 7.1 20L5.6667 21L3 18.3333Z";
const TOD = "M17 3.3333H5.6667A3.6667 3.6667 0 0 0 2 7V18.3333A3.6667 3.6667 0 0 0 5.6667 22H17A3.6667 3.6667 0 0 0 20.6667 18.3333V7A3.6667 3.6667 0 0 0 17 3.3333Z";
/** Chấm phồng đẩy méo ô. vao: chấm đi vào theo đường chéo mấy đơn vị (âm là ra góc trên phải); R: bán kính chấm (3 là nghỉ, vòng luôn dày 2); ep, phinh: ô co theo đường chéo tới chấm và phình theo đường chéo kia; doi: cả ô dời theo đường chéo về góc dưới trái. */
export const phongDay = (dur, { vao, R, ep, phinh, doi, khe = 1.5, hep = [3, 4] }) => {
  const f = Object.fromEntries(Object.entries({ vao, R, ep, phinh, doi }).map(([k, m]) => [k, doc(k === "ep" || k === "phinh" ? "s" : k, m, dur)])), V = Math.SQRT1_2, op = yenDong(dur);
  const tam = (t) => ({ tx: -f.vao(t) * V, ty: f.vao(t) * V }), cham = (g) => khung(dur, s2(C), undefined, (t) => ({ ...tam(t), s: g(f.R(t)) }));
  const to = khung(dur, s2(GOC), undefined, (t) => { const p = f.ep(t), q = f.phinh(t), a = (p + q) / 2, b = (q - p) / 2; return { tx: -f.doi(t) * V, ty: f.doi(t) * V, ...tach(a, b, b, a) }; });
  delete to.up;
  const M = theoXien(dur, to), vat = (t) => { const { tx, ty } = tam(t), r = f.R(t); return Array.from({ length: 41 }, (_, i) => { const g = (i * Math.PI) / 20; return [C[0] + tx + r * Math.cos(g), C[1] + ty + r * Math.sin(g)]; }); };
  const canh = (d, dau, xa) => { const { kenh } = netNe(dur, { d, dau, M, vat, khe, xa: () => xa }); return { ...khung(dur, s2(GOC), "to", (t) => ({ d: kenh(t) })), op: op.dong }; };
  const dem = { ...khung(dur, s2(GOC), "to", (t) => { const an = 0.45 * (1 - Math.min(1, Math.max(0, (1 - f.ep(t)) / 0.16))); return { tx: -an, ty: an }; }), op: op.dong };
  const bp = { to, dem, yen: { o: s2(GOC), up: "to", op: op.yen }, tren: canh(TREN, [12.342, 4.3333], hep[0]), duoi: canh(DUOI, [19.6667, 11.658], hep[1]),
    bao: { ...cham((r) => r / 3), op: op.yen }, ngoai: { ...cham((r) => (r + 1) / 4), op: op.dong }, trong: cham((r) => (r - 1) / 2), dac: { ...cham((r) => (r + 0.3333) / 3.3333), op: op.dong }, dacd: { ...cham((r) => r / 3), op: op.dong }, ho: cham((r) => (r + 2) / 5) };
  for (const k in bp) if (!bp[k].up) delete bp[k].up;
  return bp;
};
const vien = net("yen", TO) + net("tren", chia(TREN) + DU, 1, AN) + net("duoi", chia(DUOI) + DU, 1, AN) + mang("dem", DEM, 1, AN);
const vong = (c) => khoet(den("trong", tron(C, 2)), mang("ngoai", tron(C, 4), c, AN), "v");
const DUR = 900;
export default {
  y: "Chấm báo co lại lấy hơi rồi nhảy chồm vào góc và phồng to căng, ép ô vuông dẹp méo thành hình thoi về góc dưới trái, ô vuông bật trở lại đẩy chấm xẹp về góc",
  spec: spec(DUR, phongDay(DUR, {
    vao: "140S -.35, 160L -.35, 340O 2.9, 450L 2.9, 600G -.15, 780G 0", R: "0L 3, 140S 2.4, 160L 2.4, 360O 4.7, 450L 4.7, 610G 2.7, 780G 3",
    ep: "175L 1, 360O .82, 450L .82, 600G 1.05, 780G 1", phinh: "175L 1, 360O 1.05, 450L 1.05, 600G .97, 780G 1", doi: "175L 0, 360O -.4, 450L -.4, 600G 0",
  }), { tron: true }),
  ve: {
    outline: vien + ch.outline + vong(2),
    "outline-duo": vien + mo(0.3, mang("bao", tron(C, 3), 2), mang("dacd", tron(C, 3), 2, AN)) + net("bao", tron(C, 3)) + vong(1),
    fill: vien + ch.fill + mang("dac", tron(C, 3.3333), 2, AN),
    "fill-duo": khoet(den("ho", tron(C, 5)), mang("to", TOD, 2, 'opacity=".4"')) + mang("bao", tron(C, 3)) + mang("dacd", tron(C, 3), 1, AN),
  },
};
