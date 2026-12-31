import { spec, net, mang } from "./_dung.mjs";
import { khungNo } from "./square-dashed-text-plus.mjs";
// Dùng chung cho họ square-dashed-* có đủ bốn góc: khung nét đứt nới ra, ôm lại, võng cạnh dưới hay cạnh trên.
const GOC = { tt: "M3.6667 9V6.3333C3.6667 4.86 4.86 3.6667 6.3333 3.6667H9", tp: "M15 3.6667H17.6667C19.14 3.6667 20.3333 4.86 20.3333 6.3333V9", dp: "M20.3333 15V17.6667C20.3333 19.14 19.14 20.3333 17.6667 20.3333H15", dt: "M9 20.3333H6.3333C4.86 20.3333 3.6667 19.14 3.6667 17.6667V15" };
const NEN = "M20 17.44V6.56C20 5.1461 18.8539 4 17.44 4L6.56 4C5.1461 4 4 5.1461 4 6.56V17.44C4 18.8539 5.1461 20 6.56 20H17.44C18.8539 20 20 18.8539 20 17.44Z";
export const ghi = (moc, f) => moc.map(([t, e, ...v]) => `${t}${e} ${f(...v).toFixed(4)}`).join(", ");
/** Mỗi mốc: [lúc, đường cong, cạnh trái dời, cạnh trên dời, cạnh phải dời, cạnh dưới dời, độ võng cạnh trên, độ võng cạnh dưới]. Độ võng dương là giữa cạnh phồng ra ngoài: hai góc nghiêng quanh đầu nét ở cạnh bên. */
export const khungBon = (moc) => {
  const k = khungNo(moc), tren = (h) => ghi(moc, (a, b, c, d, t = 0) => h * t), duoi = (h) => ghi(moc, (a, b, c, d, t, v = 0) => h * v);
  return { nen: k.nen, tt: { ...k.tt, o: "3.6667 9", r: tren(-1) }, tp: { ...k.tp, o: "20.3333 9", r: tren(1) }, dp: { tx: k.tp.tx, ty: k.dt.ty, o: "20.3333 15", r: duoi(-1) }, dt: { ...k.dt, o: "3.6667 15", r: duoi(1) } };
};
/** Bốn style: khung bốn góc, dau(màu) là dấu ở giữa. */
export const veBon = (dau) => {
  const goc = (c, them = "") => Object.entries(GOC).map(([n, d]) => net(n, d, c, them)).join("");
  return { outline: goc(1) + dau(2), "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + goc(1) + dau(1), fill: goc(1) + dau(2), "fill-duo": goc(2, 'opacity=".4"') + dau(1) };
};
/** Mũi tên thẳng đứng dài 7: đầu và đuôi có quãng đường riêng [lúc, đường cong, đầu dời, đuôi dời], thân đổi chiều dài thật nên nét không dày mỏng. h: 1 chỉ xuống, -1 chỉ lên. */
export const tenDung = (moc, h) => ({ ten: { o: "12 12", ty: ghi(moc, (a) => a) }, cuong: { o: "12 12", ty: ghi(moc, (a) => a), d: ghi(moc, (a, b) => (h * (b - a)) / 9.3333) } });
export default {
  y: "Mũi tên co mình nhấc lên, bốn góc khung nét đứt nới ra chờ, mũi tên rơi xuống thì khung ôm lại, cạnh dưới võng xuống rồi bật về",
  spec: spec(900, {
    ...tenDung([[180, "O", -3.2, -0.8], [215, "L", -3.2, -0.8], [350, "F", 2.5333, 2.5333], [440, "O", 2.8, 3.3333], [640, "G", -0.4, -0.4], [800, "G", 0, 0]], 1),
    ...khungBon([[50, "L", 0, 0, 0, 0, 0, 0], [230, "O", -1.2667, -1.2667, 1.2667, 1.2667, 0, 0], [350, "L", -1.2667, -1.2667, 1.2667, 1.2667, 0, 0], [450, "O", 0.5333, 0.5333, -0.5333, 1.6, 0, 6], [480, "L", 0.5333, 0.5333, -0.5333, 1.6, 0, 6], [660, "G", -0.16, -0.16, 0.16, -0.3333, 0, -1.5], [810, "G", 0, 0, 0, 0, 0, 0]]),
  }),
  ve: veBon((c) => net("ten", "M15.6667 12.6667L12 16.3333L8.3333 12.6667", c) + net("cuong", "M12 16.3333V7", c)),
};
