import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Dùng chung cho cả họ archive-*: khay có khe (KHAY nét, KHAYT mảng, KHAYD mảng của Fill Duo), nắp còn lại hình chữ L có chân cắm ở mép trái khay.
export const KHAY = "M11.25 10.25V11.25C11.25 11.802 10.802 12.25 10.25 12.25H7.75C7.198 12.25 6.75 11.802 6.75 11.25V10.25H2.75V13.25C2.75 14.354 3.645 15.25 4.75 15.25H13.25C14.355 15.25 15.25 14.354 15.25 13.25V10.25H11.25Z";
export const KHAYT = "M2.75 9.5H6.25c.414 0 .75.336.75.75v1.5c0 .138.112.25.25.25h3.5c.138 0 .25-.112.25-.25v-1.5c0-.414.336-.75.75-.75h3.5a.75.75 0 0 1 .75.75V13.25A2.75 2.75 0 0 1 13.25 16H4.75A2.75 2.75 0 0 1 2 13.25V10.25a.75.75 0 0 1 .75-.75Z";
export const KHAYD = "M12 11H16V13.25C16 14.767 14.767 16 13.25 16H4.75C3.233 16 2 14.767 2 13.25V11H6C6.414 11 6.75 11.336 6.75 11.75V13.25C6.75 13.388 6.862 13.5 7 13.5H11C11.138 13.5 11.25 13.388 11.25 13.25V11.75C11.25 11.336 11.586 11 12 11Z";
export const NAPD = "M2 4.75A2.75 2.75 0 0 1 4.75 2h8.5A2.75 2.75 0 0 1 16 4.75V11a.75.75 0 0 1-.75.75H2.75A.75.75 0 0 1 2 11z", KHED = "M5.5 11H12.5V14.5H5.5z";
/** Nắp chữ L, x là chỗ đầu nét dừng: 8.75 (bookmark), 6.8756 (dấu tròn), 8.65302 (minus). */
export const nap = (x) => `M${x} 2.75H4.75C3.645 2.75 2.75 3.646 2.75 4.75V10.25`;
/** Hộp phản ứng: lúc T dấu chạm (dấu tới đích lúc T + dai, giữ `giu`, rồi về lúc T + dai + giu + 160), khay bị ấn sâu `lun` ở mép trên (nửa lún, nửa bẹp), nắp hé ra quanh chân `nghieng` độ, khay bật lại quá một chút rồi yên.
 * Chân nắp luôn đúng chỗ mép khay vì chung mốc và chung đường cong. nap: nét chữ L; napd: tấm nắp của Fill Duo, xiên theo nét chữ L chứ không xoay, để đáy không hở và không rời mảnh vụn quanh dấu; ria: mẩu vách phải (nếu có). */
export const hop = (T, { lun = 1.4, nghieng = -9, dai = 90, giu = 45 } = {}) => {
  const a = T + dai, g = a + giu, b = g + 160, c = b + 130, sy = 1 - lun / 2 / 5.75, sx = 1.03;
  const m = (nghi, x, y) => `${T}L ${nghi}, ${a}O ${x}, ${g}G ${x}, ${b}G ${y}, ${c}G ${nghi}`, chan = m(0, lun, -0.17);
  const hoi = (r) => `${T}L 0, ${a + 20}O ${r}, ${g + 20}G ${r}, ${b + 30}G ${-r * 0.16}, ${c + 10}G 0`;
  return {
    khay: { o: "9 16", ty: m(0, lun / 2, 0), sy: m(1, sy, 1.03), sx: m(1, sx, 1) },
    nap: { o: "2.75 10.25", ty: chan, tx: m(0, -6.25 * (sx - 1), 0), r: hoi(nghieng) },
    napd: { o: "2.75 11", ty: m(0, lun / 2 + 5 * (1 - sy), 0), tx: m(0, -6.25 * (sx - 1), 0), k: hoi(-nghieng) },
    ria: { o: "15.25 10.25", ty: chan, tx: m(0, 6.25 * (sx - 1), 0) },
  };
};
/** Đổi dấu mọi giá trị của một track: cho vách đối xứng, hay cho tấm nắp xiên (k dương là ngả trái). */
export const nguoc = (s) => s.replace(/([OGFLPS]) (-?)([\d.]+)/g, (_, e, a, n) => `${e} ${a || +n === 0 ? "" : "-"}${n}`);
/** Thân hộp ở bốn style. n: đường nắp chữ L; ho: khoảng hở quanh dấu (đi theo dấu) khoét trong tấm nắp Fill Duo; them: { ria } vẽ thêm mẩu vách phải. */
export const than = (n, ho, ria = "") => {
  const r = ria && net("ria", ria);
  return {
    outline: net("nap", n) + r + net("khay", KHAY),
    "outline-duo": mang("khay", KHAY, 2, 'opacity=".3"') + net("nap", n) + r + net("khay", KHAY),
    fill: net("nap", n) + r + mang("khay", KHAYT),
    "fill-duo": mo(0.4, khoet(ho, mang("napd", NAPD, 2), "n"), mang("khay", KHED, 2)) + mang("khay", KHAYD),
  };
};
/** Ghép dấu vào thân: dau(màu, style). */
export const ghep = (t, dau) => Object.fromEntries(Object.entries(t).map(([s, h]) => [s, h + dau(s === "outline" || s === "fill" ? 2 : 1, s)]));

// Dải đánh dấu kéo dài mà nét không mỏng đi và không có chỗ nối. Lúc nghỉ là hình gốc (yen).
// Bản nét: hai nửa vòm vẽ từ giữa đỉnh dải xuống bao nhiêu thì dài bấy nhiêu, đầu nét luôn trùng hai đầu chữ V. Bản tô: một dải dài, phần dưới chữ V bị che bằng mặt nạ đi theo đuôi.
const GOC = "M16.25 7.25L14 5L11.75 7.25V1.75C11.75 1.1977 12.1977.75 12.75.75H15.25C15.8023.75 16.25 1.1977 16.25 1.75V7.25Z";
const GOCT = "M15.25 0H12.75C11.7852 0 11 .7852 11 1.75V7.25C11 7.5532 11.1826 7.8267 11.4629 7.9429C11.7432 8.0596 12.0654 7.9947 12.2803 7.7803L14 6.0606L15.7197 7.7803C15.8633 7.9239 16.0547 8 16.25 8C16.3467 8 16.4443 7.9814 16.5371 7.9429C16.8174 7.8267 17 7.5533 17 7.25V1.75C17 .7852 16.2148 0 15.25 0Z";
const NUA = ["M14 .75H12.75C12.1977.75 11.75 1.1977 11.75 1.75V10.5", "M14 .75H15.25C15.8023.75 16.25 1.1977 16.25 1.75V10.5"], DAIN = 11.571, NGHI = 8.321;
const vien = (c) => NUA.map((d) => net("nua", d, c, AN)).join("") + net("duoi", "M11.75 7.25L14 5L16.25 7.25", c, AN);
const DUOI = '<path data-part="duoi2" fill="#000" d="M8 7.25H11A.75.75 0 0 0 12.2803 7.7803L14 6.0606L15.7197 7.7803A.75.75 0 0 0 17 7.25H20V30H8z"/>';
const khoi = (c) => khoet(DUOI, mang("dau", "M11 13V1.75A1.75 1.75 0 0 1 12.75 0H15.25A1.75 1.75 0 0 1 17 1.75V13z", c, AN), "b");
const NEN = [["dau2", "M11.75 4.2V1.75C11.75 1.1977 12.1977.75 12.75.75H15.25C15.8023.75 16.25 1.1977 16.25 1.75V4.2z"], ["giua2", "M11.75 2.2H16.25V4.2H11.75z"], ["duoi2", "M11.75 2.6V7.25L14 5L16.25 7.25V2.6z"]];
const HO = NEN.map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" d="${d}"/>`).join("");
// [lúc, đường cong, đầu dải, đuôi]. Đầu dải chạm mép trên khung nên lúc động giữ lùi vào 0,1.
const MOC = [[2, "L", 0.1, 0], [160, "O", 0.1, -1.2], [200, "G", 0.1, -1.2], [345, "F", 0.1, 0.85], [435, "O", 0.5, 2.5], [480, "G", 0.5, 2.5], [640, "G", 0.1, -0.6], [790, "G", 0.1, 0], [876, "L", 0.1, 0], [878, "L", 0, 0]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const o = "14 3", HIEN = { op: "0L 0, 1L 1, 878.8L 1, 879.4L 0" }, dau = { o, ty: theo((a) => a) }, duoi = { o, ty: theo((a, b) => b) };
export default {
  y: "Dải đánh dấu rụt đuôi lên rồi kéo tuột xuống dài ra, đuôi chữ V ấn vào khay làm khay lún, nắp hé, rồi dải co bật lên",
  spec: spec(880, {
    yen: { o, op: "0L 1, 1L 0, 878.8L 0, 879.4L 1" },
    dau: { ...dau, ...HIEN }, duoi: { ...duoi, ...HIEN }, nua: { ...dau, d: `0L ${(1 - NGHI / DAIN).toFixed(4)}, ` + theo((a, b) => 1 - (NGHI + b - a) / DAIN), ...HIEN },
    dau2: dau, duoi2: duoi, giua2: { o, ty: theo((a, b) => (a + b) / 2) },
    ...hop(345, { lun: 1.65 }),
  }, { tron: true }),
  ve: ghep(than(nap(8.75), HO), (c, s) =>
    s === "fill" || s === "fill-duo" ? mang("yen", GOCT, c) + khoi(c)
    : (s === "outline-duo" ? mo(0.3, ...NEN.map(([p, d]) => mang(p, d, 2))) : "") + net("yen", GOC, c) + vien(c)),
};
