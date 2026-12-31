import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
import { tach } from "../ky-td/_td.mjs";
const DAU = "M10.6667 11C13.0599 11 15 9.0587 15 6.6667C15 4.2747 13.0599 2.3333 10.6667 2.3333C8.2735 2.3333 6.3333 4.2747 6.3333 6.6667C6.3333 9.0587 8.2735 11 10.6667 11Z", DAUT = "M10.6667 11.3333C13.2439 11.3333 15.3333 9.2425 15.3333 6.6667C15.3333 4.0908 13.2439 2 10.6667 2C8.0894 2 6 4.0908 6 6.6667C6 9.2425 8.0894 11.3333 10.6667 11.3333Z", VAI = "M2.604 19.3333C4.2099 16.9084 6.8789 15.2527 9.9452 15.0265";
const VAIT = "M1.9722 17.8127C4.0617 14.9169 7.2678 13.3302 10.6804 13.3333C14.0864 13.3364 17.4903 14.6827 19.5631 17.8127C19.7664 18.1196 19.7845 18.5136 19.6103 18.838C19.436 19.1624 19.0976 19.3648 18.7293 19.3648L2.806 19.3648C2.4377 19.3648 2.0993 19.1624 1.925 18.838C1.7508 18.5136 1.7689 18.1196 1.9722 17.8127Z";
// Màn hình ngả quanh bản lề ở đáy: mép trên chỉ trượt, hai cạnh bên quay và chỉ dài ra dọc theo chính nó, nên nét luôn dày 2.
const TREN = "M14.1573 15.4C14.264 15.1599 14.5027 15 14.7667 15H21.9747C22.4573 15 22.78 15.4933 22.584 15.9333", TRAI = "M11.6667 21L14.1573 15.4", PHAI = "M20.5093 20.6L22.584 15.9333", DAY = "M7.6667 21H19.9C20.164 21 20.4027 20.8401 20.5093 20.6";
const RUOT = "M19.9 21H11.6667L14.1573 15.4C14.264 15.1599 14.5027 15 14.7667 15H21.9747C22.4573 15 22.78 15.4933 22.584 15.9333L20.5093 20.6C20.4027 20.8401 20.164 21 19.9 21Z";
const DINH = [18.3333, 15.3];
/** Máy tính: ng = mép trên trượt ngang so với bản lề (dương là ngả ra xa), cao = chiều cao nhìn thấy, tx = cả máy dời, r = cả máy bập bênh quanh truc. */
export const mayNga = (dur, { ng, cao, tx = "0L 0", r = "0L 0", truc = [19.9, 22] }) => {
  const N = track("tx", ng, dur), H = track("sy", cao, dur), X = track("tx", tx, dur), R = track("r", r, dur);
  const goc = (t) => (tai(R, t) * Math.PI) / 180;
  const diem = (t, [x, y]) => { const u = (21 - y) / 6, a = x + tai(N, t) * u - truc[0], b = 21 - (21 - y) * tai(H, t) - truc[1], g = goc(t), c = Math.cos(g), s = Math.sin(g); return [truc[0] + a * c - b * s + tai(X, t), truc[1] + a * s + b * c]; };
  const bo = (p, f) => khung(dur, p.join(" "), undefined, (t) => { const q = diem(t, p); return { tx: q[0] - p[0], ty: q[1] - p[1], ...f(t) }; });
  // Hai đầu của cạnh bên bám cứng vào mép trên và đáy, nên góc màn hình không lòi mấu.
  const theo = (t, q, neo) => { const m = diem(t, neo), g = goc(t), x = q[0] - neo[0], y = q[1] - neo[1]; return [m[0] + x * Math.cos(g) - y * Math.sin(g), m[1] + x * Math.sin(g) + y * Math.cos(g)]; };
  const canh = (p, q) => khung(dur, p.join(" "), undefined, (t) => {
    const a = theo(t, p, [14, 21]), b = theo(t, q, DINH), L0 = Math.hypot(q[0] - p[0], q[1] - p[1]), ex = (q[0] - p[0]) / L0, ey = (q[1] - p[1]) / L0;
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), fx = (b[0] - a[0]) / L, fy = (b[1] - a[1]) / L, l = L / L0;
    return { tx: a[0] - p[0], ty: a[1] - p[1], ...tach(l * fx * ex + fy * ey, l * fy * ex - fx * ey, l * fx * ey - fy * ex, l * fy * ey + fx * ex) };
  });
  const xoay = (t) => ({ r: tai(R, t) });
  return {
    tren: bo(DINH, xoay), day: bo([14, 21], xoay), trai: canh([11.6667, 21], [14.1573, 15.4]), phai: canh([20.5093, 20.6], [22.584, 15.9333]),
    ruot: bo([11.6667, 21], (t) => { const g = goc(t), c = Math.cos(g), s = Math.sin(g), n = -tai(N, t) / 6, h = tai(H, t); return tach(c, s, c * n - s * h, s * n + c * h); }),
  };
};
const may = (f) => f("day", DAY) + f("trai", TRAI) + f("phai", PHAI) + f("tren", TREN);
const HO = may((p, d) => netDen(p, d, 6)) + den("ruot", RUOT) + `<path data-part="than" fill="#000" stroke="#000" stroke-width="5.7333" stroke-linejoin="round" d="${RUOT}"/>`;
const mayDac = (c) => mang("ruot", RUOT, c) + may((p, d) => net(p, d, c));
export default {
  y: "Người ngả lưng ra sau, dựng màn hình thẳng lên, rồi kéo máy lại gần, chúi hẳn tới ghé sát mắt vào đọc, màn hình bị đẩy ngả ra, đọc xong người ngồi thẳng, màn hình bật về",
  spec: spec(900, {
    ...mayNga(900, { ng: "170O -1.9, 200L -1.9, 440G 1.7, 530L 1.7, 730G -.35, 860G 0", cao: "170O 1.06, 200L 1.06, 440G .84, 530L .84, 730G 1.02, 860G 1", tx: "170O .3, 200L .3, 440G -1.7, 530L -1.7, 740G .1, 860G 0" }),
    than: { o: "8 22.6667", r: "160O -4, 190L -4, 410G 4, 520L 4, 710G -1, 850G 0", tx: "160O -.2, 190L -.2, 410G .5, 520L .5, 710G 0" },
    mat: { o: "10.6667 6.6667", tx: "150O -2, 180L -2, 425G 3, 525L 3, 720G -.4, 860G 0", ty: "150O .1, 180L .1, 425G .9, 525L .9, 720G -.1, 860G 0" },
  }, { tron: true }),
  ve: {
    outline: net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d, 2)),
    "outline-duo": mang("ruot", RUOT, 2, 'opacity=".3"') + net("mat", DAU) + net("than", VAI) + may((p, d) => net(p, d)),
    fill: khoet(HO, mang("than", VAIT)) + mang("mat", DAUT) + mayDac(2),
    "fill-duo": mang("than", VAIT, 2, 'opacity=".4"') + mang("mat", DAUT, 2, 'opacity=".4"') + mayDac(1),
  },
};
