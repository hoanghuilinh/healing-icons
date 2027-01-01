import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { tenManh, veManh, CHEO } from "./arrow-down-to-line.mjs";
// ===== Dùng chung cho arrow-from-corner-*: góc khung bo tròn (hai cạnh, một cung) và mũi tên chéo rời khỏi góc =====
// Hai cạnh xoay quanh TÂM cung bo nên lúc nào cũng tiếp xúc cung: khép, mở bao nhiêu cũng không hở, không gãy, nét không đổi dày. Cung đệm (gm) lấp phần cung dài thêm lúc khép.
// Lớp mờ của Outline Duo thuộc về góc: xiên theo hai cạnh, và co lại khi mũi tên lùi vào để không lòi quá hai cánh mũi.
const R = 8 / 3, DO = 180 / Math.PI, so = (n) => +n.toFixed(4);
/** h, v: hướng chỉ của mũi tên (1 là phải, xuống; -1 là trái, lên); góc nằm ở phía đối diện. toi: thân dài nhất khi động; khuc: số khúc khi thân có uốn. */
export const hinhGoc = (h, v, { toi = 17.5, khuc } = {}) => ({
  h, v, tam: [12 - (17 / 3) * h, 12 - (17 / 3) * v], dinh: [12 - (25 / 3) * h, 12 - (25 / 3) * v],
  ten: { mui: [so(12 + (25 / 3) * h), so(12 + (25 / 3) * v)], huong: [h * CHEO, v * CHEO], dai: 10 * Math.SQRT2, toi, canh: 7.3467, ...(khuc ? { khuc } : {}) },
});
const TEN_GOC = ["di", "x", "y", "xoay", "khep", "ngangKhep", "docKhep"];
const nhan = (moc, k) => moc.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(3));
const gon = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/**
 * Cả icon. ten: mốc như tenManh, tam: như tenManh. goc: di (cả góc đi theo hướng mũi tên), x, y, xoay (độ, quanh `truc`, mặc định đỉnh góc), khep (độ, hai cạnh cùng khép vào lòng, âm là mở),
 * ngangKhep, docKhep: phần khép thêm của riêng cạnh ngang, cạnh dọc.
 */
export const tenRoiGoc = (dur, H, { ten, goc, tam = 0, truc = H.dinh }) => {
  for (const k in goc) if (!TEN_GOC.includes(k)) throw Error(`không có mốc "${k}"`);
  const { h, v, tam: C } = H, hv = h * v, hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, o = C.map(so).join(" ");
  const ham = (m, ds) => Object.fromEntries(ds.map((k) => [k, m[k] ? doc("tx", m[k], dur) : () => 0])), G = ham(goc, TEN_GOC), T = ham(ten, ["mui", "ngang", "x", "y", "nghieng"]);
  const canh = (rieng, s) => gon({ o, up: "goc", r: goc.khep && nhan(goc.khep, s), r2: goc[rieng] && nhan(goc[rieng], s), op: hien });
  const xoay = ([x, y], [a, b], g) => { const c = Math.cos(g / DO), s = Math.sin(g / DO); return [a + (x - a) * c - (y - b) * s, b + (x - a) * s + (y - b) * c]; };
  const nen = (t) => {
    const [dx, dy] = H.ten.huong, [mx, my] = H.ten.mui, p = xoay([mx + T.mui(t) * dx - T.ngang(t) * dy, my + T.mui(t) * dy + T.ngang(t) * dx], [mx - tam * dx, my - tam * dy], T.nghieng(t));
    const q = xoay([p[0] + T.x(t) - G.x(t) - G.di(t) * dx, p[1] + T.y(t) - G.y(t) - G.di(t) * dy], truc, -G.xoay(t)), a = (hv * (G.khep(t) + G.ngangKhep(t))) / DO, b = (-hv * (G.khep(t) + G.docKhep(t))) / DO;
    // toạ độ đỉnh mũi theo hai trục đã xiên của tấm nền
    const X = q[0] - C[0], Y = q[1] - C[1], D = Math.cos(a) * Math.cos(b) + Math.sin(a) * Math.sin(b), gan = -(G.khep(t) + (G.ngangKhep(t) + G.docKhep(t)) / 2 > 0 ? Math.max(1.78, (7 / 3) * D) : 7 / 3) / D; // mép sát góc luôn nằm dưới nét hai cạnh, lúc khép nhọn thì lùi vào để chỏm không thò qua cung
    const xa = (n) => Math.min(41 / 3, n / D - 1 / 3), kx = (xa((X * Math.cos(b) + Y * Math.sin(b)) * h) - gan) / 16, ky = (xa((Y * Math.cos(a) - X * Math.sin(a)) * v) - gan) / 16, lx = h * (gan + (7 / 3) * kx), ly = v * (gan + (7 / 3) * ky);
    return { tx: lx * Math.cos(a) - ly * Math.sin(b), ty: lx * Math.sin(a) + ly * Math.cos(b), ...tach(Math.cos(a) * kx, Math.sin(a) * kx, -Math.sin(b) * ky, Math.cos(b) * ky) };
  };
  return {
    ...tenManh(dur, H.ten, ten, tam),
    goc: gon({ o: truc.map(so).join(" "), tx: goc.di && nhan(goc.di, h * CHEO), ty: goc.di && nhan(goc.di, v * CHEO), tx2: goc.x, ty2: goc.y, r: goc.xoay }),
    ga: canh("ngangKhep", hv), gb: canh("docKhep", -hv), gm: { o, up: "goc", op: hien }, nen: khung(dur, o, "goc", nen),
  };
};
const mau2 = (s) => s.replace(/<path /g, '<path data-color="color-2" ').replace(/(stroke|fill)="currentColor"/g, 'style="$1:var(--hi-c2,currentColor)"');
/** Bốn style. ten: đường gốc bản tô của mũi tên [fill, fill-duo]; nen: tấm nền Outline Duo; ngan: hai cạnh góc của Outline Duo ngắn hơn bao nhiêu. */
export const veRoiGoc = (H, { ten, nen, ngan = 0 }) => {
  const { h, v, tam: [x, y] } = H, d = (g) => { const a = g / DO; return `${so(x - h * R * Math.sin(a))} ${so(y - v * R * Math.cos(a))}`; }; // g: 0 ở đầu cạnh ngang, 90 ở đầu cạnh dọc
  const cung = (a, b) => `A${so(R)} ${so(R)} 0 0 ${(h * v > 0) === b > a ? 0 : 1} ${d(b)}`, A = (n) => so(12 + (7 - n) * h), B = (n) => so(12 + (7 - n) * v);
  const goc = (c, n = 0) => net("yen", `M${A(n)} ${so(y - v * R)}H${so(x)}${cung(0, 90)}V${B(n)}`, c) + net("ga", `M${d(45)}${cung(45, 0)}H${A(n)}`, c, AN) + net("gb", `M${d(45)}${cung(45, 90)}V${B(n)}`, c, AN) + net("gm", `M${d(20)}${cung(20, 70)}`, c, AN);
  const t = veManh(H.ten, ten);
  return { outline: goc(1) + mau2(t.outline), "outline-duo": mang("nen", nen, 2, 'opacity=".3"') + goc(1, ngan) + t.outline, fill: goc(1) + mau2(t.fill), "fill-duo": mo(0.4, goc(2)) + t["fill-duo"] };
};
export const NEN = "M20 17.44V6.56C20 5.1461 18.8539 4 17.44 4L6.56 4C5.1461 4 4 5.1461 4 6.56V17.44C4 18.8539 5.1461 20 6.56 20H17.44C18.8539 20 20 18.8539 20 17.44Z";
// ===== arrow-from-corner-bottom-left =====
export const HINH = hinhGoc(-1, 1, { toi: 20 });
export const VE = {
  nen: NEN, ngan: 2 / 3,
  ten: ["M12.96 9.6267 4.6667 17.9187v-4.9333c0-.552-.448-1-1-1s-1 .448-1 1v7.3467c0 .552.448 1 1 1h7.348c.552 0 1-.448 1-1s-.448-1-1-1h-4.9333l8.2933-8.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z", "M12.96 9.6266 4.6667 17.9187V12.9853C4.6667 12.4333 4.2187 11.9853 3.6667 11.9853 3.1147 11.9853 2.6667 12.4333 2.6667 12.9853V20.332C2.6667 20.884 3.1147 21.332 3.6667 21.332H11.0147C11.5667 21.332 12.0147 20.884 12.0147 20.332 12.0147 19.78 11.5667 19.332 11.0147 19.332H6.0813L14.3747 11.0386C14.7653 10.648 14.7653 10.0146 14.3747 9.624 13.984 9.2333 13.3507 9.2333 12.96 9.624V9.6266Z"],
};
const DUR = 900;
export default {
  y: "Góc khung khép hai cạnh lại, tiến vào bóp lấy đuôi mũi tên như bóp miếng xà phòng, mũi tên lùi sâu vào lòng góc dồn ngắn lại, rồi tuột bắn ra góc dưới trái, góc khung bật mở toang giật lùi",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    ten: { mui: "230S -2.8, 290L -3.1, 400O 3.3, 500L 3.3, 710S -.5, 860S 0", duoi: "230S -1.5, 290L -1.5, 440O 1.3, 510L 1.3, 720S -.4, 860S 0", cup: "230S 5, 290L 5, 350O 9, 480S 0" },
    goc: { di: "230S 3, 300L 3.5, 420O -.9, 560S .7, 720S -.3, 860S 0", khep: "230S 9, 300L 12, 400O -7, 540S 5, 690S -2, 860S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
