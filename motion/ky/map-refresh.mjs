import { spec, track, net, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
import { giay, veBanDo } from "./map-check.mjs";
export const PHAI = 10.3923, DAY = 11.0016;
/** Mỗi cạnh dọc của tờ giấy một nhịp riêng, thay cho một nhịp chung chạy trễ dần của `giay`. f(i, t): bao nhiêu phần của `keo` (và gap, sup) ở cạnh i (0 mép trái, 1 và 2 hai nếp, 3 mép phải) lúc t.
 * Dùng: giay(DUR, { ...tungCanh(DUR, f), keo: [0, -2] }). `giay` đọc nhịp lần lượt cho cạnh 0, 1, 2, 3; vì vậy không dùng kèm `nghieng` (muốn nghiêng thì ghi đè bộ phận `giay`). */
export const tungCanh = (dur, f) => {
  const n = Math.round(dur * 0.06), T = Array.from({ length: n }, (_, k) => +((dur * (k + 1)) / n).toFixed(2));
  let c = 0;
  return { cham: 0, tre: 0, nhip: { map: (g) => { const i = c++ % 4; return T.map((t) => g([t, "L", f(i, t)])); } } };
};
/** Một gợn: dâng lên rồi trũng nhẹ `sau` phần, u từ 0 tới 1. */
export const gon = (u, sau = 0.22, cat = 0.64) => (u <= 0 || u >= 1 ? 0 : u < cat ? Math.sin((Math.PI * u) / cat) ** 2 : -sau * Math.sin((Math.PI * (u - cat)) / (1 - cat)) ** 2);
/** Nửa cung ở nếp gấp (bl, br) chỉ hợp khi nếp còn gần độ bẻ lúc nghỉ. Nếp phẳng ra, lật ngược hay gập quá sâu thì thay bằng một chấm tròn đúng đỉnh nếp (bn1, bn2 do veHoYen vẽ), như góc nối tròn của nét thật, nên không nổi cục. g: kết quả của giay. */
export const tatNep = (g, dur) => {
  const X = [2.3333, 8.3333, 15.6667, 21.6667], Y = [5, 3.7227, 6.2773, 5], so = (b, k) => g[b][k].split(", ").map((m) => m.split("L ").map(Number)), T = so("bc0", "ty").map((m) => m[0]);
  const C = ["bc0", "bl1", "bl2", "bc3"].map((b, i) => { const x = so(b, "tx"), y = so(b, "ty"); return T.map((_, k) => [X[i] + x[k][1], Y[i] + y[k][1]]); });
  const be = (i, k) => { const doc = (a, b) => (b[1] - a[1]) / (b[0] - a[0]); return doc(C[i][k], C[i + 1][k]) - doc(C[i - 1][k], C[i][k]); };
  const hop = (i) => T.map((_, k) => { const v = be(i, k) / be(i, 0); return v > 0.6 && v < 1.5 ? 1 : 0; });
  const kenh = (h, dau) => `0L ${dau}, ${T.flatMap((t, k) => (k && h[k] !== h[k - 1] && t < dur - 5 ? [`${t - 1}L ${h[k - 1]}`, `${t}L ${h[k]}`] : [])).concat(`${dur - 1.2}L ${h.at(-1)}`, `${dur - 0.6}L 0`).join(", ")}`;
  return { ...g, ...Object.fromEntries([1, 2].flatMap((i) => { const h = hop(i), op = kenh(h, 1), { r, k, sx, sy, ...doi } = g[`bl${i}`]; return [[`bl${i}`, { ...g[`bl${i}`], op }], [`br${i}`, { ...g[`br${i}`], op }], [`bn${i}`, { ...doi, op: kenh(h.map((v) => 1 - v), 0) }]]; })) };
};
const CHAM = ["M8.3333 3.7227h.01M8.3333 17.722h.01", "M15.6667 6.2781h.01"];
// Lưỡi chui dưới tấm kế bên vát nhọn hơn mặc định: nếp gấp xê dịch nhiều thì lưỡi không thò mẩu ra ở mép trên hay mép khuyết.
const VAT = [["V17.55L9.9 17.6V5L", "V17.55L9.9 14V7L"], ["V18.6L9.9 18.65V4L", "V18.6L9.9 15V6.3L"], ["V6.4L17.2 7.4V", "V6.4L17.2 9V"], ["V5.4L17.2 6.4V", "V5.4L17.2 8V"]];
/** Như veBanDo, nhưng góc khuyết (khuyet ở Outline Duo, khuyetT ở hai bản tô) đứng yên tại chỗ, không theo tấm giấy, nên giấy gợn cao hay trượt đi thì khoảng hở quanh dấu vẫn đều.
 * cho: tên bộ phận nếu góc khuyết cần dời theo dấu (map-star); bỏ khuyet, khuyetT nếu khoảng hở của dấu đã đủ (map-search); vat: [] để giữ lưỡi mặc định (map-xmark: tờ giấy vặn nghiêng, lưỡi vát nhọn thì hở sọc ở chỗ nối). Các tham số khác như veBanDo. Dùng kèm tatNep. */
export const veHoYen = ({ khuyet, khuyetT, cho, ho, hoT, vat = VAT, ...k }, dau) => {
  const lo = (d) => (d ? (cho ? den(cho, d) : `<path fill="#000" d="${d}"/>`) : ""), cua = (nep) => veBanDo({ choTrai: true, ...k, nep, khuyet: "M40 40h1v1Z", ho: ho + lo(khuyet), hoT: hoT + lo(khuyetT) }, (c, s) => (/fill/.test(s) ? "" : CHAM.map((d, i) => net(`bn${i + 1}`, d, 1, AN)).join("")) + dau(c, s)), ve = { ...cua(21.4), "outline-duo": cua(19.8)["outline-duo"] };
  return Object.fromEntries(Object.entries(ve).map(([s, h]) => [s, vat.reduce((a, [cu, moi]) => a.replaceAll(cu, moi), h)]));
};
/** Dời thêm một bộ phận của giay (bk, bj: chỗ nền Outline Duo rút theo đầu nét hở) một quãng f(t) = [ngang, dọc]. */
export const doiThem = (g, dur, b, f) => { const x = track("tx", g[b].tx, dur), y = track("ty", g[b].ty, dur); return { [b]: khung(dur, "12 12", "giay", (t) => { const [a, c] = f(t); return { tx: tai(x, t) + a, ty: tai(y, t) + c }; }) }; };
const X = 18.6667, DUR = 900, T = 540;
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng cuốn theo gió, gợn sóng đuổi nhau từ mép trái qua hai nếp gấp tới mép phải theo chiều quay, mũi tên khớp lại thì tờ bản đồ phẳng ra",
  spec: spec(DUR, {
    ...tatNep(giay(DUR, { ...tungCanh(DUR, (i, t) => [0.8, 1, 1.15, 0.8][i] * gon((t - 150 - i * 68) / 370)), keo: [0, -2.1], phai: PHAI, day: DAY }), DUR),
    lai: quayLai(DUR, X, X, T),
  }, { tron: true }),
  ve: veHoYen({
    phai: PHAI, day: DAY, ho: hoLai(X, X, "lai", 0.55), hoT: hoLai(X, X, "lai", 0.4),
    khuyet: "M30 11.3764H21.6667C21.1183 11.5008 20.6268 11.8068 20.2381 12.1862C19.7345 12.0645 19.2084 12 18.6667 12C14.9845 12 12 14.9845 12 18.6667V30H30Z",
    khuyetT: "M30 11.3667H22.6667C22.556 11.3546 22.448 11.3333 22.3333 11.3333C21.52 11.3333 20.7813 11.6586 20.2413 12.1853C19.7306 12.0627 19.2013 12 18.6667 12C14.9907 12 12 14.9907 12 18.6667C12 19.1694 12.0653 19.6547 12.172 20.1267V30H30Z",
  }, (c) => veLai(X, X, c)),
};
