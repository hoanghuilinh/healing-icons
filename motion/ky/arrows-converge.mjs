import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { yenNghi, gonMoc, gon, nutCua, hienDong } from "./arrow-trend-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// Khung là hai nửa soi gương (a trái, b phải), mỗi nửa một nét liền chạy từ giữa cạnh trên vòng qua cạnh bên tới đầu mũi; nét ngắn lại bằng kênh d, đầu mũi chạy dọc đúng đường ấy.
// Mỗi nửa vẽ dư DU đơn vị qua khỏi giữa cạnh trên và bị mặt nạ đứng yên cắt đúng x = 12: hai nửa dạt vào, dạt ra mà khung không hở, không chồng lên nhau nên không lộ mối nối.
const X0 = 2.3333, Y0 = 5.6667, Y1 = 18.3333, R = 2.6667, CUNG = (Math.PI / 2) * R, DO = 180 / Math.PI, so = (v) => +v.toFixed(4);
const A = 12 - X0 - R, B = A + CUNG, C = B + Y1 - Y0 - 2 * R, D = C + CUNG, MUI = [10.0107, 18.3277], NGHI = D + MUI[0] - X0 - R, TOI = NGHI + 2, DU = 2;
/** Điểm trên nửa trái, cách giữa cạnh trên s đơn vị. */
const tai = (s) => {
  if (s < A) return [12 - s, Y0];
  if (s < B) { const g = (s - A) / R; return [X0 + R - R * Math.sin(g), Y0 + R - R * Math.cos(g)]; }
  if (s < C) return [X0, Y0 + R + s - B];
  if (s < D) { const g = (s - C) / R; return [X0 + R - R * Math.cos(g), Y1 - R + R * Math.sin(g)]; }
  return [X0 + R + s - D, Y1];
};
/** Hướng đầu mũi: trung bình hướng của đường trong TRE đơn vị ngay sau mũi, nên vào cua đầu quay dần chứ không gập. */
const TRE = 5, huong = (s) => { let g = 0; for (let i = 0; i < 24; i++) { const u = s - ((i + 0.5) / 24) * TRE; g += u < A ? 180 : u < B ? 180 - ((u - A) / R) * DO : u < C ? 90 : u < D ? 90 - ((u - C) / R) * DO : 0; } return g / 24; };
const nhan = (m, k, b = 0) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (v) => so(v * k + b));
/** Một nửa. p: "a" trái, "b" phải. Mốc: mui: đầu mũi đi dọc khung (âm là lùi); vao: cả nửa dạt vào giữa; cup: hai cánh cụp về thân. */
export const nuaKhung = (dur, p, { mui, vao, cup }) => {
  const h = p === "a" ? 1 : -1, M = doc("tx", mui, dur), nut = nutCua(mui), op = hienDong(dur), T0 = tai(NGHI), o = `${h > 0 ? MUI[0] : so(24 - MUI[0])} ${MUI[1]}`;
  const k = (f, sai, le = 3) => gonMoc((t) => f(NGHI + M(t)), dur, sai, nut, 0, le), chay = { tx: k((s) => h * (tai(s)[0] - T0[0]), 0.02), ty: k((s) => tai(s)[1] - T0[1], 0.02), tx2: nhan(vao, h), r: k((s) => h * huong(s), 0.25, 2), op };
  return Object.fromEntries(Object.entries({
    k: gon({ o, tx: nhan(vao, h), d: gonMoc((t) => (1 - (NGHI + M(t) + DU) / (TOI + DU)) / 1.01, dur, 0.0012, nut, 0, 4), op }),
    t: gon({ o, ...chay, r2: nhan(cup, -h) }), d: gon({ o, ...chay, r2: nhan(cup, h) }),
  }).map(([ten, v]) => [p + ten, v]));
};
const guong = (d) => d.replace(/([MLHVA])([^MLHVA]*)/g, (_, c, n) => { const v = n.trim().split(/\s+/).map(Number); if (c === "V") return c + v[0]; if (c === "A") { v[4] = 1 - v[4]; v[5] = so(24 - v[5]); } else v[0] = so(24 - v[0]); return c + v.join(" "); });
// Cung chẻ khúc 10 độ cho Chromium đo đúng độ dài nét.
const cung = (s0) => Array.from({ length: 9 }, (_, i) => `A${R} ${R} 0 0 0 ${tai(s0 + ((i + 1) * CUNG) / 9).map(so).join(" ")}`).join("");
const NUA = `M${12 + DU} ${Y0}H${so(X0 + R)}${cung(A)}V${so(Y1 - R)}${cung(C - 1e-9)}H${so(X0 + R + TOI - D)}`, CANH = 4.2295 * Math.SQRT1_2;
const nuaDen = (x) => `<path fill="#000" d="M${x} -12H${x + 24.07}V36H${x}Z"/>`;
const ve = (c) => (khoet(nuaDen(12.07), net("ak", NUA, c, AN), "a") + khoet(nuaDen(-12.07), net("bk", guong(NUA), c, AN), "b")).replaceAll('linecap="round"', 'linecap="butt"');
const mui = () => [["a", 1], ["b", -1]].map(([p, h]) => { const x = h > 0 ? MUI[0] : 24 - MUI[0]; return [["t", -1], ["d", 1]].map(([k, v]) => net(p + k, `M${so(x)} ${MUI[1]}L${so(x - h * CANH)} ${so(MUI[1] + v * CANH)}`, 1, AN)).join(""); }).join("");
const KHUNG = "M10.0107 18.3333H5C3.5267 18.3333 2.3333 17.14 2.3333 15.6667V8.3333C2.3333 6.86 3.5267 5.6667 5 5.6667H19C20.4733 5.6667 21.6667 6.86 21.6667 8.3333V15.6667C21.6667 17.14 20.4733 18.3333 19 18.3333H14.0107";
const DAU = net("yen", "M17 15.3333 14.0107 18.3227 17 21.3133M7.02 15.3333 10.0107 18.3227 7.02 21.3133"), vien = (c) => net("yen", KHUNG, c) + ve(c) + DAU + mui();
/** Lòng mờ của Outline Duo: khung hở thì cạn, hai đầu gặp nhau thì đầy lại. */
export const longKhung = (vao, op) => ({ nen: { o: "12 12", sx: nhan(vao, -1 / 9.6667, 1), op } });
const DUR = 950, VAO = "110S 1.95, 465L 1.95, 555O -.6, 725S .15, 870S 0";
export default {
  y: "Hai đầu mũi tên lùi men theo cạnh dưới ra tới hai góc khung, khung thót lại, rồi cả hai phóng vòng qua góc dưới lao vào nhau, đụng đánh cộp ở giữa, ép sát một thoáng rồi dội ra làm khung phình hai bên rồi nằm yên",
  spec: spec(DUR, {
    yen: yenNghi(DUR), ...longKhung(VAO, "0L 1, 30L 1, 130S 0, 465L 0, 550O 1"),
    ...nuaKhung(DUR, "a", { mui: "215S -4.5, 250L -4.5, 350F -4.1, 403L -1.9, 422L -1.45, 465L -1.45, 565O -.35, 725S .1, 870S 0", vao: VAO, cup: "220L 0, 425S 7, 465L 7, 520O -12, 715S 0" }),
    ...nuaKhung(DUR, "b", { mui: "228S -4.5, 258L -4.5, 350F -4.1, 403L -1.9, 422L -1.45, 465L -1.45, 565O -.35, 725S .1, 870S 0", vao: VAO, cup: "245L 0, 425S 7, 465L 7, 520O -12, 715S 0" }),
  }, { tron: true }),
  ve: {
    outline: vien(2),
    "outline-duo": mang("nen", "M2.3333 8.3333C2.3333 6.8606 3.5272 5.6667 5 5.6667H19C20.4728 5.6667 21.6667 6.8606 21.6667 8.3333V16C21.6667 17.4728 20.4728 18.6667 19 18.6667H5C3.5272 18.6667 2.3333 17.4728 2.3333 16V8.3333Z", 2, 'fill-opacity=".3"') + vien(1),
    fill: mang("yen", "M19 19.3333h-4.656c-.552 0-1-.448-1-1s.448-1 1-1h4.656c.9187 0 1.6667-.748 1.6667-1.6667V8.3333c0-.9187-.748-1.6667-1.6667-1.6667H5c-.9187 0-1.6667.748-1.6667 1.6667v7.3333c0 .9187.748 1.6667 1.6667 1.6667h4.6773c.552 0 1 .448 1 1s-.448 1-1 1H5c-2.0227 0-3.6667-1.644-3.6667-3.6667V8.3333c0-2.0227 1.644-3.6667 3.6667-3.6667H19c2.0227 0 3.6667 1.644 3.6667 3.6667v7.3333c0 2.0227-1.644 3.6667-3.6667 3.6667Z", 2) + ve(2)
      + mang("yen", "M17 22.3133c-.256 0-.512-.0973-.7067-.2933l-2.9893-2.9907c-.3907-.3907-.3907-1.024 0-1.4147l2.9893-2.9893c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-2.2827 2.2827 2.2827 2.2827c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.452.2933-.7067.2933ZM7.0213 22.3133c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l2.2827-2.2827-2.2827-2.2827c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l2.9893 2.9893c.3907.3907.3907 1.024 0 1.4147l-2.9893 2.9907c-.1947.1947-.4507.2933-.7067.2933Z") + mui(),
    "fill-duo": mo(0.4, mang("yen", "M19 19.3333H14.344C13.792 19.3333 13.344 18.8853 13.344 18.3333 13.344 17.7813 13.792 17.3333 14.344 17.3333H19C19.9187 17.3333 20.6667 16.5853 20.6667 15.6667V8.3333C20.6667 7.4147 19.9187 6.6667 19 6.6667H5C4.0813 6.6667 3.3333 7.4147 3.3333 8.3333V15.6667C3.3333 16.5853 4.0813 17.3333 5 17.3333H9.6773C10.2293 17.3333 10.6773 17.7813 10.6773 18.3333 10.6773 18.8853 10.2293 19.3333 9.6773 19.3333H5C2.9773 19.3333 1.3333 17.6893 1.3333 15.6667V8.3333C1.3333 6.3107 2.9773 4.6667 5 4.6667H19C21.0227 4.6667 22.6667 6.3107 22.6667 8.3333V15.6667C22.6667 17.6893 21.0227 19.3333 19 19.3333Z", 2), ve(2))
      + mang("yen", "M17 22.3133C16.744 22.3133 16.488 22.216 16.2933 22.02L13.304 19.0293C12.9133 18.6387 12.9133 18.0053 13.304 17.6147L16.2933 14.6253C16.684 14.2347 17.3173 14.2347 17.708 14.6253 18.0987 15.016 18.0987 15.6493 17.708 16.04L15.4253 18.3227 17.708 20.6053C18.0987 20.996 18.0987 21.6293 17.708 22.02 17.5133 22.2147 17.2547 22.3133 17 22.3133ZM7.0213 22.3133C6.7653 22.3133 6.5093 22.216 6.3147 22.02 5.924 21.6293 5.924 20.996 6.3147 20.6053L8.5973 18.3227 6.3147 16.04C5.924 15.6493 5.924 15.016 6.3147 14.6253 6.7053 14.2347 7.3387 14.2347 7.7293 14.6253L10.7187 17.6147C11.1093 18.0053 11.1093 18.6387 10.7187 19.0293L7.7293 22.02C7.5347 22.2147 7.2773 22.3133 7.0213 22.3133Z") + mui(),
  },
};
