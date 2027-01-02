import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== sort-bottom-to-top-2: dòng dưới cùng là dây leo bám vách phải. Mũi chạy theo quãng s trên vách (0 ở chân vách), góc trên gập được: gap 1 là gập ngang như lúc nghỉ, 0 là dựng thẳng đứng. Mỗi khung hình một nấc vẽ sẵn, ngạnh vẽ liền trong nấc. =====
const R = 2.6667, Q = (Math.PI / 2) * R, CHAN = 16.3333, VACH = CHAN - 7.6667, NGHI = [VACH + Q + 6, 1, 21, 1], so = (x) => `${+x.toFixed(2)}`, NHIN = 5.8;
/** Điểm và hướng (rad, 0 là thẳng lên, pi/2 là sang trái) của mũi. */
const diem = (s, gap, w) => {
  const u = s - VACH, g = (gap * Math.PI) / 2, r = Q / Math.max(g, 1e-4);
  if (u <= 0) return [w, CHAN - s, 0];
  const a = Math.min(u, Q) / r, l = Math.max(0, u - Q);
  return [w - r * (1 - Math.cos(a)) - l * Math.sin(a), 7.6667 - r * Math.sin(a) - l * Math.cos(a), a];
};
/** Mũi quay theo dây cung dài NHIN đơn vị phía sau, nên qua góc không bị giật. */
const huong = ([s, gap, w]) => { let g = 0; for (let i = 0; i < 12; i++) g += diem(Math.max(0, s - (NHIN * (i + 0.5)) / 12), gap, w)[2]; return g / 12; };
const than = ([s, gap, w]) => {
  const [x, y] = diem(s, gap, w), u = s - VACH, g = (gap * Math.PI) / 2, r = Q / Math.max(g, 1e-4); let d = `M3 19H${so(w - R)}a2.67 2.67 0 0 0 2.67-2.67V${so(Math.max(y, 7.6667))}`;
  if (u > 0) { const [a, b] = diem(Math.min(s, VACH + Q), gap, w); d += gap > 0.02 ? `A${so(r)} ${so(r)} 0 0 0 ${so(a)} ${so(b)}L${so(x)} ${so(y)}` : `V${so(y)}`; }
  return d;
};
const ve = (k) => { const [x, y] = diem(...k), h = huong(k), c = (b) => `${so(x - 4.2426 * k[3] * Math.sin(h + b))} ${so(y - 4.2426 * k[3] * Math.cos(h + b))}`; return `${than(k)}M${c(2.3562)}L${so(x)} ${so(y)} ${c(-2.3562)}`; };
/** Nền Outline Duo dâng theo mũi như mực nước: phần cao còn lại. */
const muc = (s) => (18.6667 - Math.max(CHAN - s, 7.6667) + 2.3333 * Math.min(1, Math.max(0, (s - VACH) / Q))) / 13.3333;
const DAI = 15.3333;
/** s: mũi lùi (âm) hay vươn dọc dây; gap: góc trên duỗi ra bao nhiêu (âm); vach: vách nép vào trong (âm); canh: cánh nhỏ đi (âm); giua: đầu phải dòng giữa dời; gach: kênh của mẩu gạch. Mọi mốc viết bằng số khung 60 Hz. */
export const leoVach = (dur, { s, gap, vach, canh, giua, gach }, sai = 0.46, yen = 0.16) => {
  const F = [s, gap, vach, canh].map((m) => (m ? doc("tx", k60(m), dur) : () => 0)), G = k60(giua), g = doc("tx", G, dur), op = hienDong(dur);
  const Z = gomNac(dur, (t) => F.map((f, i) => NGHI[i] + f(t)), NGHI, (p, q) => { const a = diem(...p), b = diem(...q); return Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), 6 * Math.abs(huong(p) - huong(q)), Math.abs(p[2] - q[2]), 4 * Math.abs(p[3] - q[3])); }, "n", sai, yen);
  return { nac: Z.nac, spec: spec(dur, { ...Z.parts, nen: gon({ o: "2.6667 18.6667", sy: gonMoc((t) => muc(NGHI[0] + F[0](t)), dur, 0.005, nutCua(k60(s)), 1), sx: gonMoc((t) => 1 + F[2](t) / 18.3333, dur, 0.004, [], 1) }), yen: yenNghi(dur), giua: gon({ o: "12 12", op, d: gonMoc((t) => (1 - (13.3333 + g(t)) / DAI) / 1.01, dur, 0.003, nutCua(G), 0, 4) }), gach: { o: "8.3333 5", ...Object.fromEntries(Object.entries(gach).map(([k, v]) => [k, k === "o" ? v : k60(v)])) } }, { tron: true }) };
};
const MUI = "M15.3333 8 12.3333 5 15.3333 2", DAY = "M3 19H18.3333c1.4733 0 2.6667-1.1933 2.6667-2.6667V7.6667c0-1.4733-1.1933-2.6667-2.6667-2.6667h-6", NEN = "M2.6667 5.3333H18.3333C19.8061 5.3333 21 6.5272 21 8V16C21 17.4728 19.8061 18.6667 18.3333 18.6667H2.6667V5.3333Z";
const TO = "M18.3333 4h-3.5853l1.2933-1.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.2933-1.2933h3.5853c.9187 0 1.6667.748 1.6667 1.6667v8.6667c0 .9187-.748 1.6667-1.6667 1.6667H3c-.552 0-1 .448-1 1s.448 1 1 1H18.3333c2.0227 0 3.6667-1.644 3.6667-3.6667V7.6667c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
export const veLeo = (nac) => {
  const gach = net("gach", "M3 5H8.3333"), giua = (c) => net("yen", "M3 12H16.3333", c) + net("giua", `M3 12H${3 + DAI}`, c, AN), leo = (c) => netNac(nac, "n", ve, c), nghi = (c) => net("ny", DAY, c) + net("ny", MUI, c);
  return {
    outline: gach + giua(1) + nghi(2) + leo(2), "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + gach + giua(1) + nghi(1) + leo(1),
    fill: gach + giua(1) + mang("ny", TO, 2) + leo(2), "fill-duo": mo(0.4, giua(2)) + gach + mang("ny", TO) + leo(1),
  };
};
const B = leoVach(1000, {
  s: "16S -14.6, 17L -14.6, 20S -10.8, 22L -10.8, 38S 1.5, 42L 1.5, 54S 0", vach: "3L 0, 9S -1.2, 26L -1.2, 36S 0", canh: "3L 0, 9S -.12, 26L -.12, 36S 0",
  giua: "1L 0, 9S -5.4, 25L -5.4, 36S 1.4, 48S 0", gach: { tx: "36L 0, 40O -1.1, 43L -1.1, 55S 0" },
});
export default {
  y: "Dây leo tường: mũi tuột tay trôi khỏi nóc xuống chân vách làm dòng giữa rụt đầu lại, bấu lên một nấc, khựng, rồi trườn vọt lên vách, vòng qua góc chạm mẩu gạch trên cùng, vừa qua thì dòng giữa duỗi bật ra",
  spec: B.spec, ve: veLeo(B.nac),
};
