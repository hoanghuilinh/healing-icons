import { spec, net, mang } from "./_dung.mjs";
import { khungNo } from "./square-dashed-text-plus.mjs";
// Dùng chung cho họ square-dashed-* có đủ bốn góc: khung nét đứt nới ra, ôm lại, võng cạnh dưới hay cạnh trên.
const GOC = { tt: "M2.75 6.75V4.75C2.75 3.645 3.645 2.75 4.75 2.75H6.75", tp: "M11.25 2.75H13.25C14.355 2.75 15.25 3.645 15.25 4.75V6.75", dp: "M15.25 11.25V13.25C15.25 14.355 14.355 15.25 13.25 15.25H11.25", dt: "M6.75 15.25H4.75C3.645 15.25 2.75 14.355 2.75 13.25V11.25" };
const NEN = "M15 13.08V4.92C15 3.85961 14.1404 3 13.08 3L4.92 3C3.85961 3 3 3.85961 3 4.92V13.08C3 14.1404 3.85961 15 4.92 15H13.08C14.1404 15 15 14.1404 15 13.08Z";
export const ghi = (moc, f) => moc.map(([t, e, ...v]) => `${t}${e} ${f(...v).toFixed(4)}`).join(", ");
/** Mỗi mốc: [lúc, đường cong, cạnh trái dời, cạnh trên dời, cạnh phải dời, cạnh dưới dời, độ võng cạnh trên, độ võng cạnh dưới]. Độ võng dương là giữa cạnh phồng ra ngoài: hai góc nghiêng quanh đầu nét ở cạnh bên. */
export const khungBon = (moc) => {
  const k = khungNo(moc), tren = (h) => ghi(moc, (a, b, c, d, t = 0) => h * t), duoi = (h) => ghi(moc, (a, b, c, d, t, v = 0) => h * v);
  return { nen: k.nen, tt: { ...k.tt, o: "2.75 6.75", r: tren(-1) }, tp: { ...k.tp, o: "15.25 6.75", r: tren(1) }, dp: { tx: k.tp.tx, ty: k.dt.ty, o: "15.25 11.25", r: duoi(-1) }, dt: { ...k.dt, o: "2.75 11.25", r: duoi(1) } };
};
/** Bốn style: khung bốn góc, dau(màu) là dấu ở giữa. */
export const veBon = (dau) => {
  const goc = (c, them = "") => Object.entries(GOC).map(([n, d]) => net(n, d, c, them)).join("");
  return { outline: goc(1) + dau(2), "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + goc(1) + dau(1), fill: goc(1) + dau(2), "fill-duo": goc(2, 'opacity=".4"') + dau(1) };
};
/** Mũi tên thẳng đứng dài 7: đầu và đuôi có quãng đường riêng [lúc, đường cong, đầu dời, đuôi dời], thân đổi chiều dài thật nên nét không dày mỏng. h: 1 chỉ xuống, -1 chỉ lên. */
export const tenDung = (moc, h) => ({ ten: { o: "9 9", ty: ghi(moc, (a) => a) }, cuong: { o: "9 9", ty: ghi(moc, (a) => a), d: ghi(moc, (a, b) => (h * (b - a)) / 7) } });
export default {
  y: "Mũi tên co mình nhấc lên, bốn góc khung nét đứt nới ra chờ, mũi tên rơi xuống thì khung ôm lại, cạnh dưới võng xuống rồi bật về",
  spec: spec(900, {
    ...tenDung([[180, "O", -2.4, -0.6], [215, "L", -2.4, -0.6], [350, "F", 1.9, 1.9], [440, "O", 2.1, 2.5], [640, "G", -0.3, -0.3], [800, "G", 0, 0]], 1),
    ...khungBon([[50, "L", 0, 0, 0, 0, 0, 0], [230, "O", -0.95, -0.95, 0.95, 0.95, 0, 0], [350, "L", -0.95, -0.95, 0.95, 0.95, 0, 0], [450, "O", 0.4, 0.4, -0.4, 1.2, 0, 6], [480, "L", 0.4, 0.4, -0.4, 1.2, 0, 6], [660, "G", -0.12, -0.12, 0.12, -0.25, 0, -1.5], [810, "G", 0, 0, 0, 0, 0, 0]]),
  }),
  ve: veBon((c) => net("ten", "M11.75 9.5L9 12.25L6.25 9.5", c) + net("cuong", "M9 12.25V5.25", c)),
};
