import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung: hộp hai khoang, khoang phụ là một viên bo tròn áp vào vỏ hở (layout-footer, -header, -sidebar, -main-content) =====
// Bộ phận: "vo" là vỏ; "khoang" là khoang phụ (một dáng, chỉ dời, xoay) hoặc các dáng của `dangNe` khi khoang đổi cỡ, cong. Khoang chạy ra xa thì vỏ đổi dáng cho hai vách dài theo (`keoKhoang`), mỗi dáng một đường liền nên không có chỗ nối.
const so = (n) => +n.toFixed(2);
/** Viên bo góc [x1, x2, y1, y2] theo đường giữa nét. no: nở ra (bản tô 1); cong: lưng vồng (ngang: dương là lên trên; dung: dương là sang trái); dung: viên đứng. Hai cạnh dài, bốn góc và ruột cùng cong một hàm nên khoang luôn dày đều. */
export const vienKhoang = ([x1, x2, y1, y2], { no = 0, cong = 0, dung = false, bo = 2.6667 } = {}) => {
  const [a, b, c, d] = (dung ? [y1, y2, x1, x2] : [x1, x2, y1, y2]).map((v, i) => v + (i % 2 ? no : -no)), r = Math.min(bo + no, (b - a) / 2, (d - c) / 2), m = (a + b) / 2, h = (b - a) / 2 - no;
  const f = (x) => -cong * (1 - ((x - m) / h) ** 2), g = (x) => (2 * cong * (x - m)) / h ** 2, P = (x, y) => (dung ? `${so(y)} ${so(x)}` : `${so(x)} ${so(y)}`);
  const rt = r + Math.max(0, cong) * 0.7, rd = r + Math.max(0, -cong) * 0.7, A = a + rt, B = b - rt, A2 = a + rd, B2 = b - rd, canh = (p, q, y) => (cong ? `Q${P((p + q) / 2, y + f(p) + (g(p) * (q - p)) / 2)} ${P(q, y + f(q))}` : `L${P(q, y)}`);
  // Bên lồi góc bo trải dài thêm theo độ vồng. Góc bo theo tiếp tuyến: hai tay cầm cùng hướng về giao điểm hai tiếp tuyến nên vai không gãy.
  const goc = (x, X, y, Y, xuoi) => { const yA = y + f(x), yG = yA + g(x) * (X - x), yB = Y + f(X), w = 0.5523 * (X - x), o = [[x + w, yA + g(x) * w], [X, yB + (yG - yB) * 0.5523]]; return xuoi ? `C${P(...o[0])} ${P(...o[1])} ${P(X, yB)}` : `C${P(...o[1])} ${P(...o[0])} ${P(x, yA)}`; };
  return `M${P(A, c + f(A))}${canh(A, B, c)}${goc(B, b, c, c + r, true)}L${P(b, d - r + f(b))}${goc(B2, b, d, d - r, false)}${canh(B2, A2, d)}${goc(A2, a, d, d - r, true)}L${P(a, c + r + f(a))}${goc(A, a, c, c + r, false)}Z`;
};
// Bốn vỏ: o là khoang [x1, x2, y1, y2]; vo(a, b) là vỏ hở (nét), nen(a, b) là nền vỏ của Fill Duo, hai đầu vách dài thêm a (trái hay trên) và b (phải hay dưới).
const n4 = (v) => +v.toFixed(4);
export const PHIA = {
  duoi: { o: [2.3333, 21.6667, 14.3333, 20.3333], vo: (a, b) => `M2.3333 ${n4(17.3333 + a)}V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H19C20.4733 3.6667 21.6667 4.86 21.6667 6.3333V${n4(17.3333 + b)}`, nen: (a, b) => `M19 2.6667H5C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V${n4(17.3333 + a)}L2.3333 ${n4(18.3333 + a)}L21.6667 ${n4(18.3333 + b)}L22.6667 ${n4(17.3333 + b)}V6.3333C22.6667 4.3112 21.0223 2.6667 19 2.6667Z` },
  tren: { o: [2.3333, 21.6667, 3.6667, 9.6667], vo: (a, b) => `M21.6667 ${n4(7.1947 - b)}V17.6667C21.6667 19.14 20.4733 20.3333 19 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V${n4(7.1947 - a)}`, nen: (a, b) => `M5 21.3333H19C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V${n4(6.6667 - b)}C22.6667 ${n4(6.1145 - b)} 22.2189 ${n4(5.6667 - b)} 21.6667 ${n4(5.6667 - b)}L2.3333 ${n4(5.6667 - a)}C1.7814 ${n4(5.6667 - a)} 1.3333 ${n4(6.1145 - a)} 1.3333 ${n4(6.6667 - a)}V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333Z` },
  trai: { dung: true, o: [2.3333, 8.3333, 3.6667, 20.3333], vo: (a, b) => `M${n4(5.3333 - a)} 3.6667H19C20.4733 3.6667 21.6667 4.86 21.6667 6.3333V17.6667C21.6667 19.14 20.4733 20.3333 19 20.3333H${n4(5.3333 - b)}`, nen: (a, b) => `M19 2.6667H${n4(5.6667 - a)}L${n4(5.6667 - b)} 21.3333H19C21.0223 21.3333 22.6667 19.6888 22.6667 17.6667V6.3333C22.6667 4.3112 21.0223 2.6667 19 2.6667Z` },
  phai: { dung: true, o: [8.3333, 21.6667, 3.6667, 20.3333], vo: (a, b) => `M${n4(10.6667 + b)} 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H${n4(10.6667 + a)}`, nen: (a, b) => `M5 2.6667C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333H${n4(11.6667 + b)}L${n4(11.6667 + a)} 2.6667H5Z` },
};
const MOT = { hinh: [["khoang", []]] }, VO = { hinh: [["vo", [0, 0]]] };
/** H: một mục của PHIA. P: kết quả `dangNe` của khoang (bỏ trống: khoang có một dáng, bộ phận "khoang"); dang(v): đổi bộ số của dáng thành { o: [x1, x2, y1, y2], cong }. V: kết quả `dangNe` của vỏ, mỗi dáng [a, b] (bỏ trống: vỏ một dáng, bộ phận "vo"; có V thì vỏ là các dáng v0, v1... do "vo" mang). */
export const veHaiKhoang = (H, { P = MOT, dang = () => ({}), V = VO } = {}) => {
  const d = (no) => (v) => { const x = dang(v); return vienKhoang(x.o ?? H.o, { no, cong: x.cong, dung: H.dung }); };
  const vo = (c) => lopDang(V, (e) => H.vo(...e), "net", c), nv = (c) => lopDang(P, d(0), "net", c), to = (c, no) => lopDang(P, d(no), "mang", c);
  return { outline: vo(1) + nv(2), "outline-duo": mo(0.3, to(2, 0)) + vo(1) + nv(1), fill: vo(2) + to(1, 1), "fill-duo": mo(0.4, lopDang(V, (e) => H.nen(...e), "mang", 2)) + to(1, 1) };
};
/** Khoang chạy thẳng và lệch, vách vỏ tự dài ngắn theo đúng đầu khoang. di, vo: mốc dời khoang, dời vỏ theo trục chạy (dương: xuống, sang phải); r: mốc xoay khoang quanh tâm nó. Trả { spec, ve }. */
export const keoKhoang = (dur, H, { di, vo, r = "1L 0" }) => {
  const [x1, x2, y1, y2] = H.o, tam = `${so((x1 + x2) / 2)} ${so((y1 + y2) / 2)}`, k = H.dung ? "tx" : "ty", [D, W, R] = [di, vo, r].map((m) => doc("tx", m, dur)), nua = (H.dung ? y2 - y1 : x2 - x1) / 2, xa = H === PHIA.duoi || H === PHIA.phai ? 1 : -1;
  const dai = (t, d) => xa * (D(t) - W(t) + d * (H.dung ? -1 : 1) * nua * Math.sin((R(t) * Math.PI) / 180));
  // Đầu vách nằm khuất trong góc khoang nên đổi dáng theo nấc 0,4 không thấy được.
  const V = dangNe(dur, "v", (t) => [dai(t, -1), dai(t, 1)], [0.4, 0.4], { o: tam, up: "vo", tranh: [vo] });
  return { spec: spec(dur, { khoang: { o: tam, [k]: di, r }, vo: { o: tam, [k]: vo }, ...V.bp }, { tron: true }), ve: veHaiKhoang(H, { V }) };
};
// ===== layout-footer: ngăn kéo =====
const H = PHIA.duoi;
export default {
  y: "Ngăn kéo kẹt ray: khoang đáy bị ấn vào một chút, giật tuột ra bên phải trước bên trái theo sau, mở hết cỡ xuống dưới, rồi bị đẩy sập lên, cả tủ nẩy theo cú sập rồi yên",
  ...keoKhoang(900, H, {
    di: "125S -.5, 320O 2.15, 400S 2.5, 420L 2.5, 535F -2.7, 590L -2.7, 740S .25, 850S 0",
    vo: "125S .35, 300O -2, 535L -2, 575O -2.5, 740S .25, 850S 0",
    r: "125L 0, 215O 4, 330S -1.8, 405S 0",
  }),
};
