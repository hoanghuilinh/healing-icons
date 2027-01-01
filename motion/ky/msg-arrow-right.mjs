import { spec, track, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, daiDu, netNe, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
const DAU = "M19.6667 16.3333L23 19.6667L19.6667 23", O = "19.6667 19.6667", KHUC = [[16.3333, 19.6667], [23, 19.6667], [19.6667, 16.3333], [23, 19.6667], [19.6667, 23]];
// Cán lúc động là một nét dài gắn vào đầu mũi tên, vẽ bao nhiêu dài bấy nhiêu: lúc phụt đuôi cán tới sau nên mũi tên dài ra mà nét vẫn dày 2.
const CANY = "M23 19.6667H16.3333", CAN = `M23 19.6667H8${DU}`, LC = 15 + daiDu([8, 19.6667]);
const ten = (f) => f("ten", DAU, "") + f("cany", CANY, "") + f("can", CAN, AN);
// Lỗ quanh mũi tên, kèm mảng `gam` phía dưới cán: mũi tên bị cuốn vào thì mảng này lấn sang trái, không để sót mẩu vụn dưới mũi tên.
const HO = ten((p, d, a) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${d}" ${a}/>`) + den("gam", "M14.95 19.6667V40H40V19.6667Z");
const VIEN = "M21.6201 12.8623C21.6484 12.5784 21.6667 12.292 21.6667 12C21.6667 6.6615 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.2889 21.6667 12.5732 21.6484 12.8549 21.6208";
const NEN = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.5148 21.6667 12.8502 21.6431 13.267 21.5729C13.512 21.5317 13.8289 21.3373 13.7083 21.1201C13.4695 20.6895 13.3333 20.194 13.3333 19.6667C13.3333 18.0099 14.6765 16.6667 16.3333 16.6667H16.6851C16.5879 15.792 16.8747 14.8827 17.5453 14.212C18.5192 13.2382 19.9957 13.0738 21.1393 13.7188C21.3719 13.8499 21.5801 13.4884 21.6157 13.224C21.6695 12.8253 21.6667 12.5018 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333Z";
/* Thân tròn msg-* hở góc dưới phải vì dấu. Hai nét cùng đi từ chóp đuôi: `tren` lên lưng, qua đỉnh rồi xuống bên phải; `duoi` qua đáy rồi lên bên phải; đầu mỗi nét luôn né dấu. */
const TREN = "M2.3333 21.6667C3.56 20.4388 4.204 17.8971 3.6307 16.8225C2.8107 15.4027 2.3333 13.7584 2.3333 12C2.3333 6.6613 6.6613 2.3333 12 2.3333C17.3387 2.3333 21.6667 6.6613 21.6667 12C21.6667 17.3387 17.3387 21.6667 12 21.6667";
const DUOI = "M2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12";
const TRON = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333Z";
const KHOI = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12c0 1.8627.4947 3.704 1.416 5.2947.3173.5947-.1267 2.6693-1.1227 3.6653-.2787.2787-.368.696-.2267 1.064.14.368.4853.62.8787.6413.1053.0053.2133.008.3227.008 1.5267 0 3.3787-.5427 4.5867-1.1613.9.4573 1.8533.7827 2.8413.9693.6453.1227 1.308.184 1.9707.184C17.8813 22.6667 22.6667 17.8813 22.6667 12S17.8813 1.3333 12 1.3333Z";
const KHOID = "M12 1.3333C6.1091 1.3333 1.3334 6.1091 1.3334 12C1.3334 13.9341 1.8566 15.7424 2.7532 17.3027C2.7906 17.3791 2.8415 17.5563 2.8424 17.8629C2.8432 18.1691 2.7936 18.5385 2.6899 18.9329C2.4777 19.7403 2.0791 20.5063 1.6259 20.96C1.3471 21.2391 1.2584 21.656 1.3995 22.0244C1.5406 22.3928 1.8851 22.6437 2.279 22.6652C3.2655 22.7188 4.3509 22.5243 5.292 22.2501C5.9829 22.0488 6.648 21.7895 7.1891 21.5127C7.8931 21.8701 8.8513 22.2596 10.03 22.4825C10.6684 22.6035 11.328 22.6667 12 22.6667C17.8909 22.6667 22.6667 17.8909 22.6667 12C22.6667 6.1091 17.8909 1.3333 12 1.3333Z";
const so = (x) => (typeof x === "number" ? () => x : x);
/** Bộ phận của thân tròn hở. than: chuyển động quanh tâm; vat(t): đường gấp khúc của dấu lúc t; tren, duoi: [x, y] chỗ dứt của hai nét lúc nghỉ; hep: hai nét mọc thêm tối đa mấy đơn vị (số hoặc hàm theo thời gian); khe: mép tới mép giữa lượt. */
export const tronNe = (dur, { than, vat, day = 1, tren, duoi, khe = 1.7, hep = [4, 4], v = 1.7 }) => {
  const M = theoXien(dur, than), op = yenDong(dur);
  const N = [netNe(dur, { d: TREN, dau: tren, M, vat, day, khe, xa: so(hep[0]), v }), netNe(dur, { d: DUOI, dau: duoi, M, vat, day, khe, xa: so(hep[1]), v })];
  // Mảng nhạt Outline Duo không phình quá đường nối hai đầu nét; hai đầu nét khép lại thì thôi cắt.
  const cat = khung(dur, "0 0", undefined, (t) => { const [cx, cy] = M(t)([12, 12]), [a, b] = N.map((n) => { const [x, y] = n.ngon(t); return Math.atan2(y - cy, x - cx); }), g = b - a, D = 9.6667 * Math.cos(Math.max(0, g) / 2) + Math.max(0, 0.35 - g) * 12, m = (a + b) / 2; return { tx: cx + D * Math.cos(m), ty: cy + D * Math.sin(m), r: (m * 180) / Math.PI }; });
  const mot = (n) => ({ ...khung(dur, than.o, "than", (t) => ({ d: n.kenh(t) })), op: op.dong });
  return { than, yen: { o: than.o, up: "than", op: op.yen }, dong: { o: than.o, up: "than", op: op.dong }, cat, tren: mot(N[0]), duoi: mot(N[1]) };
};
/** Bốn style của thân tròn hở. khungNet, nen: nét và mảng nhạt gốc; ho: lỗ quanh dấu (đi theo dấu, mỗi phía 2 đơn vị); phu, phut, phutD(c): dấu bản nét, Fill, Fill Duo. */
export const veTronNe = ({ khungNet, nen, ho, phu, phut = phu, phutD = phut }) => {
  const vien = net("yen", khungNet) + net("tren", chia(TREN) + DU, 1, AN) + net("duoi", chia(DUOI) + DU, 1, AN);
  return {
    outline: vien + phu(2),
    "outline-duo": mo(0.3, mang("yen", nen, 2), khoet(ho + den("cat", "M0-40H60V40H0Z"), mang("dong", TRON, 2, AN), "n")) + vien + phu(1),
    fill: khoet(ho, mang("than", KHOI)) + phut(2),
    "fill-duo": khoet(ho, mang("than", KHOID, 2, 'opacity=".4"')) + phutD(1),
  };
};
/** Mũi tên bị bánh xe cuốn vào rồi bắn ra. dt: đuôi cán tới sau mấy đơn vị (âm). ten: quanh tâm nó; than: bong bóng lăn quanh tâm. */
export const banTen = (dur, { ten, than, dt = "0L 0", hep, v }) => { const op = yenDong(dur), X = track("tx", ten.tx, dur); const T = { o: O, ...ten }, M = theoXien(dur, T), D = track("tx", dt, dur); return { ten: T, cany: { o: O, up: "ten", op: op.yen }, can: { ...khung(dur, O, "ten", (t) => ({ d: (1 - (6.6667 - tai(D, t)) / LC) / 1.01 })), op: op.dong }, gam: khung(dur, O, "ten", (t) => ({ tx: tai(D, t) - 1.6 * Math.min(1, Math.max(0, -tai(X, t) / 1.5)) })), ...tronNe(dur, { than: { o: "12 12", ...than }, vat: (t) => KHUC.map(([x, y], i) => [x + (i ? 0 : tai(D, t)), y]).map(M(t)), tren: [21.6201, 12.8623], duoi: [12.8549, 21.6208], hep, v }) }; };
const DUR = 920;
export default {
  y: "Bong bóng lăn vặn mình cuốn mũi tên vào gầm như lên dây cót, căng hết cỡ thì buông, quay ngược thật nhanh bắn mũi tên vọt ra, đuôi quất xuống, cả bong bóng giật lùi rồi lăn về yên",
  spec: spec(DUR, banTen(DUR, {
    // Mũi tên chạm mép phải và đáy 24: lúc động giữ lùi .16.
    ten: { tx: "200S -4.6, 260L -4.6, 365F -.16, 520L -.16, 650G -.9, 800G -.16, 917L -.16, 918L 0", ty: "200S -1.4, 260L -1.4, 365F -.16, 917L -.16, 918L 0", r: "200S 9, 260L 9, 365F 0, 440O -7, 510L -7, 680G 4, 830G 0" },
    than: { r: "215S 11, 270L 11, 420O -14, 510L -14, 700G 4, 870G 0", tx: "215S .95, 270L .95, 420O -1.2, 510L -1.2, 700G .2, 870G 0", ty: "215S 0, 270L 0, 420O -1.15, 510L -1.15, 700G 0" },
    dt: "262L 0, 350S -3, 400L -3, 510S 0",
  }), { tron: true }),
  ve: veTronNe({ khungNet: VIEN, nen: NEN, ho: HO, phu: (c) => ten((p, d, a) => net(p, d, c, a)) }),
};
