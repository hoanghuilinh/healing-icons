import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { gopHinh } from "./square-dots.mjs";
// ===== Đoạn nét bò quanh ô vuông bo góc, không nấc, không dasharray =====
// Mỗi con là một thanh thẳng trượt dọc cạnh và một cung xoay quanh tâm góc bo, cả hai dài bằng nhau và chạy cùng một quãng.
// Thanh bị che ở bốn góc, cung bị che ở bốn cạnh, nên chỗ giao là một nét liền uốn qua góc, đúng ở mọi tần số màn hình.
const R = 2.6667, B = 8.3333, CANH = 2 * (B - R), CUNG = (R * Math.PI) / 2, DO = 180 / Math.PI, F = 50 / 3, so = (v) => +v.toFixed(3);
/** Một chu kỳ: từ góc này sang góc kế. */
export const CHU = CANH + CUNG;
// Con chẵn 2k ngồi ở góc k (0 trên trái, rồi theo chiều kim đồng hồ), con lẻ 2k+1 ngồi giữa cạnh k.
const CON = Array.from({ length: 8 }, (_, i) => ({ c: (i >> 1) * CHU + (i % 2 ? CHU / 2 : 0), dai: i % 2 ? 3.3333 : CUNG, canh: i % 2 ? [0, 1] : [-1, 0, 1], goc: i % 2 ? [1] : [0, 1] }));
const xoay = (k, x, y) => [[x, y], [-y, x], [-x, -y], [y, -x]][((k % 4) + 4) % 4], diem = (k, x, y) => xoay(k, x, y).map((v) => so(v + 12)).join(" ");
/** di: dãy mốc quãng bò (đơn vị dọc đường, đếm bằng khung 60 Hz, bắt đầu bằng đường cong, không mốc ở 0); tre(i): con thứ i trễ mấy khung; them: bộ phận khác, root. */
export const kienBo = (dur, di, tre, them = {}) => {
  const D = doc("tx", k60(di), dur), bp = {}, M = [...di.matchAll(/([\d.]+)([A-Z]) (-?[\d.]+)/g)];
  CON.forEach(({ c, canh, goc }, i) => {
    const k0 = i >> 1, day = (k, le = 2) => `${tre(i) ? `${+(tre(i) * F).toFixed(1)}L 0, ` : ""}${M.map(([, t, e, v]) => `${+((+t + tre(i)) * F).toFixed(1)}${e} ${+(v * k).toFixed(le)}`).join(", ")}`;
    // Mảnh nằm trọn trong phần bị che thì tắt hẳn: cung quay gần trọn vòng sẽ lộ lại ở góc của nó, thanh ở xa làm trình duyệt vẽ sót sợi mảnh ở mép mặt nạ.
    const tat = (lo) => { const op = [[0, lo(0)]]; for (let n = 1; n < dur / F; n++) { const h = lo(n * F) || lo((n + 1) * F) || lo((n - 1) * F); if (h !== op.at(-1)[1]) op.push([n * F, h]); } return op.length > 1 || !op[0][1] ? { op: op.flatMap(([t, v], q) => (q ? [`${+(t - 1).toFixed(1)}L ${+!v}`, `${+t.toFixed(1)}L ${+v}`] : [`0L ${+v}`])).join(", ") } : {}; };
    const q = (t) => D(Math.max(0, t - tre(i) * F)), h = CON[i].dai / 2;
    canh.forEach((j) => { const [x, y] = xoay(k0 + j, 1, 0), u = c - (k0 + j) * CHU - (CUNG + CANH) / 2; bp[`t${i}${j + 1}`] = { o: "12 12", up: "dan", [x ? "tx" : "ty"]: day(x + y), ...tat((t) => Math.abs(u + q(t)) < CANH / 2 + h + 1.6) }; });
    goc.forEach((j) => { const g = c - (k0 + j) * CHU; bp[`c${i}${j}`] = { o: diem(k0 + j, -B + R, -B + R), up: "dan", r: day(DO / R, 1), ...tat((t) => Math.abs(g + q(t)) < CUNG / 2 + h + 1.3) }; });
  });
  return spec(dur, { yen: { o: "12 12", op: `0L 1, 3L 1, 4L 0, ${dur - 7}L 0, ${dur - 6}L 1` }, dan: { o: "12 12", op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, ...them, ...bp }, { tron: true });
};
const bot = (a, b) => `${so(b[0] - a[0])} ${so(b[1] - a[1])}`, diem2 = (k, x, y) => xoay(k, x, y).map((v) => +(v + 12).toFixed(2));
const thanh = (i) => CON[i].canh.map((j) => { const k = (i >> 1) + j, p = CON[i].c - k * CHU - CUNG / 2 - CANH / 2, h = CON[i].dai / 2, a = diem2(k, p - h, -B); return [`t${i}${j + 1}`, `M${a.join(" ")}l${bot(a, diem2(k, p + h, -B))}`, 1]; });
const cung = (i) => CON[i].goc.map((j) => {
  const k = (i >> 1) + j, g = (CON[i].c - k * CHU) / R, h = CON[i].dai / 2 / R, P = (a) => diem2(k, -B + R + R * Math.sin(a - Math.PI / 4), -B + R - R * Math.cos(a - Math.PI / 4)), a = P(g - h);
  return [`c${i}${j}`, `M${a.join(" ")}a${so(R)} ${so(R)} 0 0 1 ${bot(a, P(g + h))}`, 1];
});
const che = (d) => `<path fill="#000" d="${d}"/>`, LAN = 0.5, a = so(12 - B + R - LAN), b = so(24 - a), m = so(a + LAN), n = so(24 - m);
const CHE_GOC = che(`M-12-12H${a}V${a}H-12ZM36-12H${b}V${a}H36ZM36 36H${b}V${b}H36ZM-12 36H${a}V${b}H-12Z`), CHE_CANH = che(`M${m}-12H${n}V36H${m}Z`) + che(`M-12 ${m}H36V${n}H-12Z`);
const GOC = ["M3.6667 6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667", "M17.6667 3.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333", "M20.3333 17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333", "M6.3333 20.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667"];
const GIUA = ["M10.3333 3.6667H13.6667", "M20.3333 10.3333V13.6667", "M13.6667 20.3333H10.3333", "M3.6667 13.6667V10.3333"];
const NEN = "M17.6667 4H6.3333C5.0447 4 4 5.0447 4 6.3333V17.6667C4 18.9553 5.0447 20 6.3333 20H17.6667C18.9553 20 20 18.9553 20 17.6667V6.3333C20 5.0447 18.9553 4 17.6667 4Z";
const CHAN = [0, 2, 4, 6], LE = [1, 3, 5, 7];
/** lop: [[các con, màu], ...] vẽ chung một cặp mặt nạ. */
const ve = (ten, ...lop) => lop.map(([I, c]) => gopHinh(net, c, (I[0] ? GIUA : GOC).map((d) => ["yen", d]))).join("") + khoet(CHE_GOC, lop.map(([I, c]) => gopHinh(net, c, I.flatMap(thanh))).join(""), `t${ten}`) + khoet(CHE_CANH, lop.map(([I, c]) => gopHinh(net, c, I.flatMap(cung))).join(""), `c${ten}`);
const HAI = ve(0, [CHAN, 1], [LE, 2]);
export const VE = { outline: HAI, "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + ve(0, [[...CHAN], 1], [LE, 1]), fill: HAI, "fill-duo": mo(0.4, ve(0, [CHAN, 2])) + ve(1, [LE, 1]) };
export default {
  y: "Đàn kiến bò quanh bàn: cả đàn lùi lại nép vào nhau, con đầu đàn ở góc trên trái lao đi rồi khựng nhìn, lũ sau dồn tới, cả đàn chạy một mạch uốn qua góc tới chỗ của con trước rồi phanh, cái bàn bị đà chạy lôi xoay theo rồi lắc về",
  spec: kienBo(950, "5S -1.1, 16S 5, 18L 5.2, 36S 16.1, 44S 15.5221", (i) => [0, 1.1, 2.2, 3.2, 4.2, 3.9, 2.7, 1.4][i], { root: { o: "12 12", r: k60("2L 0, 8S -4, 18S 3, 22S 1, 37S 8, 46S -2, 53S 0") } }),
  ve: VE,
};
