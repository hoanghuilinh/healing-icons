import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Dùng chung cho cả họ archive-*: khay có khe (KHAY nét, KHAYT mảng, KHAYD mảng của Fill Duo), nắp còn lại hình chữ L có chân cắm ở mép trái khay.
export const KHAY = "M15 13.6667V15C15 15.736 14.4027 16.3333 13.6667 16.3333H10.3333C9.5973 16.3333 9 15.736 9 15V13.6667H3.6667V17.6667C3.6667 19.1387 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.1387 20.3333 17.6667V13.6667H15Z";
export const KHAYT = "M3.6667 12.6667H8.3333c.552 0 1 .448 1 1v2c0 .184.1493.3333.3333.3333h4.6667c.184 0 .3333-.1493.3333-.3333v-2c0-.552.448-1 1-1h4.6667a1 1 0 0 1 1 1V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V13.6667a1 1 0 0 1 1-1Z";
export const KHAYD = "M16 14.6667H21.3333V17.6667C21.3333 19.6893 19.6893 21.3333 17.6667 21.3333H6.3333C4.3107 21.3333 2.6667 19.6893 2.6667 17.6667V14.6667H8C8.552 14.6667 9 15.1147 9 15.6667V17.6667C9 17.8507 9.1493 18 9.3333 18H14.6667C14.8507 18 15 17.8507 15 17.6667V15.6667C15 15.1147 15.448 14.6667 16 14.6667Z";
export const NAPD = "M2.6667 6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667h11.3333A3.6667 3.6667 0 0 1 21.3333 6.3333V14.6667a1 1 0 0 1-1 1H3.6667A1 1 0 0 1 2.6667 14.6667z", KHED = "M7.3333 14.6667H16.6667V19.3333H7.3333z";
/** Nắp chữ L, x là chỗ đầu nét dừng: 8.75 (bookmark), 6.8756 (dấu tròn), 8.65302 (minus). */
export const nap = (x) => `M${x} 3.6667H6.3333C4.86 3.6667 3.6667 4.8613 3.6667 6.3333V13.6667`;
/** Hộp phản ứng: lúc T dấu chạm (dấu tới đích lúc T + dai, giữ `giu`, rồi về lúc T + dai + giu + 160), khay bị ấn sâu `lun` ở mép trên (nửa lún, nửa bẹp), nắp hé ra quanh chân `nghieng` độ, khay bật lại quá một chút rồi yên.
 * Chân nắp luôn đúng chỗ mép khay vì chung mốc và chung đường cong. nap: nét chữ L; napd: tấm nắp của Fill Duo, xiên theo nét chữ L chứ không xoay, để đáy không hở và không rời mảnh vụn quanh dấu; ria: mẩu vách phải (nếu có). */
export const hop = (T, { lun = 1.8667, nghieng = -9, dai = 90, giu = 45 } = {}) => {
  const a = T + dai, g = a + giu, b = g + 160, c = b + 130, sy = 1 - lun / 2 / 7.6667, sx = 1.03;
  const m = (nghi, x, y) => `${T}L ${nghi}, ${a}O ${x}, ${g}G ${x}, ${b}G ${y}, ${c}G ${nghi}`, chan = m(0, lun, -0.2267);
  const hoi = (r) => `${T}L 0, ${a + 20}O ${r}, ${g + 20}G ${r}, ${b + 30}G ${-r * 0.16}, ${c + 10}G 0`;
  return {
    khay: { o: "12 21.3333", ty: m(0, lun / 2, 0), sy: m(1, sy, 1.03), sx: m(1, sx, 1) },
    nap: { o: "3.6667 13.6667", ty: chan, tx: m(0, -8.3333 * (sx - 1), 0), r: hoi(nghieng) },
    napd: { o: "3.6667 14.6667", ty: m(0, lun / 2 + 6.6667 * (1 - sy), 0), tx: m(0, -8.3333 * (sx - 1), 0), k: hoi(-nghieng) },
    ria: { o: "20.3333 13.6667", ty: chan, tx: m(0, 8.3333 * (sx - 1), 0) },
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
const GOC = "M21.6667 9.6667L18.6667 6.6667L15.6667 9.6667V2.3333C15.6667 1.5969 16.2636 1 17 1H20.3333C21.0697 1 21.6667 1.5969 21.6667 2.3333V9.6667Z";
const GOCT = "M20.3333 0H17C15.7136 0 14.6667 1.0469 14.6667 2.3333V9.6667C14.6667 10.0709 14.9101 10.4356 15.2839 10.5905C15.6576 10.7461 16.0872 10.6596 16.3737 10.3737L18.6667 8.0808L20.9596 10.3737C21.1511 10.5652 21.4063 10.6667 21.6667 10.6667C21.7956 10.6667 21.9257 10.6419 22.0495 10.5905C22.4232 10.4356 22.6667 10.0711 22.6667 9.6667V2.3333C22.6667 1.0469 21.6197 0 20.3333 0Z";
const NUA = ["M18.6667 1H17C16.2636 1 15.6667 1.5969 15.6667 2.3333V14", "M18.6667 1H20.3333C21.0697 1 21.6667 1.5969 21.6667 2.3333V14"], DAIN = 15.428, NGHI = 11.0947;
const vien = (c) => NUA.map((d) => net("nua", d, c, AN)).join("") + net("duoi", "M15.6667 9.6667L18.6667 6.6667L21.6667 9.6667", c, AN);
const DUOI = '<path data-part="duoi2" fill="#000" d="M10.6667 9.6667H14.6667A1 1 0 0 0 16.3737 10.3737L18.6667 8.0808L20.9596 10.3737A1 1 0 0 0 22.6667 9.6667H26.6667V40H10.6667z"/>';
const khoi = (c) => khoet(DUOI, mang("dau", "M14.6667 17.3333V2.3333A2.3333 2.3333 0 0 1 17 0H20.3333A2.3333 2.3333 0 0 1 22.6667 2.3333V17.3333z", c, AN), "b");
const NEN = [["dau2", "M15.6667 5.6V2.3333C15.6667 1.5969 16.2636 1 17 1H20.3333C21.0697 1 21.6667 1.5969 21.6667 2.3333V5.6z"], ["giua2", "M15.6667 2.9333H21.6667V5.6H15.6667z"], ["duoi2", "M15.6667 3.4667V9.6667L18.6667 6.6667L21.6667 9.6667V3.4667z"]];
const HO = NEN.map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" d="${d}"/>`).join("");
// [lúc, đường cong, đầu dải, đuôi]. Đầu dải chạm mép trên khung nên lúc động giữ lùi vào 0,1.
const MOC = [[2, "L", 0.1333, 0], [160, "O", 0.1333, -1.6], [200, "G", 0.1333, -1.6], [345, "F", 0.1333, 1.1333], [435, "O", 0.6667, 3.3333], [480, "G", 0.6667, 3.3333], [640, "G", 0.1333, -0.8], [790, "G", 0.1333, 0], [876, "L", 0.1333, 0], [878, "L", 0, 0]];
const theo = (f) => MOC.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
const o = "18.6667 4", HIEN = { op: "0L 0, 1L 1, 878.8L 1, 879.4L 0" }, dau = { o, ty: theo((a) => a) }, duoi = { o, ty: theo((a, b) => b) };
export default {
  y: "Dải đánh dấu rụt đuôi lên rồi kéo tuột xuống dài ra, đuôi chữ V ấn vào khay làm khay lún, nắp hé, rồi dải co bật lên",
  spec: spec(880, {
    yen: { o, op: "0L 1, 1L 0, 878.8L 0, 879.4L 1" },
    dau: { ...dau, ...HIEN }, duoi: { ...duoi, ...HIEN }, nua: { ...dau, d: `0L ${(1 - NGHI / DAIN).toFixed(4)}, ` + theo((a, b) => 1 - (NGHI + b - a) / DAIN), ...HIEN },
    dau2: dau, duoi2: duoi, giua2: { o, ty: theo((a, b) => (a + b) / 2) },
    ...hop(345, { lun: 2.2 }),
  }, { tron: true }),
  ve: ghep(than(nap(11.6667), HO), (c, s) =>
    s === "fill" || s === "fill-duo" ? mang("yen", GOCT, c) + khoi(c)
    : (s === "outline-duo" ? mo(0.3, ...NEN.map(([p, d]) => mang(p, d, 2))) : "") + net("yen", GOC, c) + vien(c)),
};
