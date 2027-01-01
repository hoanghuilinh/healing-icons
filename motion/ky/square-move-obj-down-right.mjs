import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { roi } from "./square-caret-down.mjs";
import { KHUNG, KHUNG1, tenO } from "./square-move-obj-down-left.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Cánh cửa nhìn từ trên xuống: ô vuông treo ở bản lề sát vách trên, quay ngược chiều kim đồng hồ thì mặt trước quất trúng đuôi mũi tên =====
// Bản lề là tâm cung bo góc trên phải của ô (9 5), nên góc ô xoay mà vẫn áp sát mép khung, không lồi bướu. Mỗi bản tô có bản lề riêng theo góc bo của nó.
const s = (n) => +n.toFixed(4), T = { chop: [16.3333, 16.3333], canh: [[12, 16.3333], [16.3333, 12]], duoi: [12.3333, 12.3333] };
const O = "M3.6667 9V6.3333A2.6667 2.6667 0 0 1 6.3333 3.6667H9A1.3333 1.3333 0 0 1 10.3333 5V9A1.3333 1.3333 0 0 1 9 10.3333H5A1.3333 1.3333 0 0 1 3.6667 9Z", MO = "M9 3.6667A1.3333 1.3333 0 0 1 10.3333 5V9A1.3333 1.3333 0 0 1 9 10.3333H5A1.3333 1.3333 0 0 1 3.6667 9";
const LO = "M6.6667 5.3333H10.6667A1.3333 1.3333 0 0 1 12 6.6667V10.6667A1.3333 1.3333 0 0 1 10.6667 12H6.6667A1.3333 1.3333 0 0 1 5.3333 10.6667V6.6667A1.3333 1.3333 0 0 1 6.6667 5.3333Z";
/** Cửa của Fill Duo: lúc đóng hai góc liền mép khung là góc nhọn, hé tới đâu bo tròn tới đó (r), để không lồi ra ngoài khung. */
const dacCua = ([r]) => (r ? `M${s(2.6667 + r)} 12A${s(r)} ${s(r)} 0 0 1 2.6667 ${s(12 - r)}V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667H${s(12 - r)}A${s(r)} ${s(r)} 0 0 1 12 ${s(2.6667 + r)}V9.6667A2.3333 2.3333 0 0 1 9.6667 12Z` : "M9.6667 12H2.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667H12V9.6667A2.3333 2.3333 0 0 1 9.6667 12Z");
// Ba cỡ cửa: bản lề, nửa bề dày từ bản lề tới tâm hai góc kia, bán kính góc, đầu đuôi tên lúc nghỉ.
const CUA = [[[9, 5], 4, 2.3333, 12.3333], [[10.6667, 6.6667], 4, 1.3333, 13.6667], [[9.6667, 5], 4.6667, 2.3333, 13.3333]];
/** Khe giữa cửa mở g độ và đuôi tên đã đi tới m dọc đường chéo, lấy chỗ hẹp nhất trong ba cỡ. */
const khe = (g, m) => Math.min(...CUA.map(([[x, y], n, r, d]) => { const c = Math.cos((g * Math.PI) / 180), u = Math.sin((g * Math.PI) / 180), a = d + m * Math.SQRT1_2 - x, b = d + m * Math.SQRT1_2 - y, p = a * c - b * u, q = a * u + b * c; return Math.hypot(Math.max(0, p, -n - p), Math.max(0, -q, q - n)) - r - 1; }));
/** mo: cửa mở bao nhiêu độ; ten: mốc mũi tên (mui, duoi, cup); cửa quất tới đâu đuôi tên bị đẩy tới đó; h: cả khối. */
export const cuaQuat = (dur, { mo: goc, ten, h, cach = 0.6 }) => {
  const G = doc("tx", goc, dur), D = doc("tx", ten.duoi, dur), op = yenDong(dur), M = tenO(T, [1, 1]), r = goc.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", ");
  const day = (t) => { let d = D(t); if (t <= 0 || t >= dur) return d; for (let i = 0; i < 90 && khe(G(t), d) < cach; i++) d += 0.05; return d; }, n = Math.round(dur * 0.12), duoi = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${+day(t).toFixed(3)}`).join(", ");
  const F = dangNe(dur, "v", (t) => [2.3333 * Math.min(1, G(t) / 8)], [0.58333], { o: "9.6667 5", up: "dac", tranh: [goc] });
  return {
    spec: spec(dur, { root: { o: "12 12", ...h }, cua: { o: "9 5", r }, cuay: { o: "9 5", op: op.yen }, cuad: { o: "9 5", r, op: op.dong }, lo: { o: "10.6667 6.6667", r }, dac: { o: "9.6667 5", r }, ...F.bp, ...nhe(tenKeo(dur, T, { ...ten, duoi })) }, { tron: true }),
    ve: {
      outline: net("khung", KHUNG) + net("cuay", MO) + net("cuad", O, 1, AN) + veTen(T, 2), "outline-duo": mo(0.3, khoet(den("cua", O), mang("khung", KHUNG, 2))) + net("khung", KHUNG) + net("cuay", MO) + net("cuad", O, 1, AN) + veTen(T, 1),
      fill: khoet(den("lo", LO) + M.fill, mang("khung", KHUNG1)), "fill-duo": mo(0.4, mang("khung", KHUNG1, 2)) + lopDang(F, dacCua, "mang") + M.duo,
    },
  };
};
export default {
  y: "Cánh cửa nặng treo bản lề ở vách trên: mũi tên lùi đuôi tựa vào cửa, cửa quất bật mở, mặt cửa đập đúng vào đuôi tên hất mũi tên văng vào góc dưới phải, căn phòng giật theo rồi mũi tên dội lại, cửa sập về khung cửa làm phòng giật thêm cái nữa, cửa nẩy hé ra một chút rồi khép",
  ...cuaQuat(940, {
    mo: `160L 0, ${roi(160, 0, 262, 42)}, 345O 60, 425L 60, ${roi(425, 60, 600, 0)}, 675O 10, 780S 0`,
    ten: { mui: "145S -.75, 228L -.75, 322O 1.8, 385L 1.8, 540S -.5, 690S .25, 830S 0", duoi: "145S -.75, 228L -.75, 335O 2.7, 385L 2.7, 560S -.3, 700S .25, 830S 0", cup: "238L 0, 330O 4, 400L 4, 560S 0" },
    h: { tx: "282L 0, 365O 1.5, 400L 1.5, 530S 0, 600L 0, 665O -.9, 820S 0", ty: "282L 0, 365O 1.5, 400L 1.5, 530S 0, 600L 0, 665O -.5, 820S 0", r: "282L 0, 365O 3.5, 400L 3.5, 530S 0, 600L 0, 665O -3, 760S .8, 860S 0" },
  }),
};
