import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { tenManh, veManh } from "./arrow-down-to-line.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
export const HINH = { mui: [7, 3], huong: [0, -1], dai: 18, toi: 21, canh: 5.6569 };
/** Mũi tên, vạch xéo (quanh giữa) và hai chấm; moc: { ten, vach, c1, c2 }. */
export const phanTram = (dur, { ten, vach, c1, c2 }) => ({ ...tenManh(dur, HINH, ten), yen: yenNghi(dur), vx: { o: "16 16", ...vach }, c1: { o: "12.3333 12.3333", ...c1 }, c2: { o: "19.6667 19.6667", ...c2 } });
const tron = (x, y) => `M${x - 2.3333} ${y}a2.3333 2.3333 0 1 1 4.6667 0a2.3333 2.3333 0 1 1-4.6667 0z`;
const phu = (c) => mang("c1", tron(12.3333, 12.3333), c) + mang("c2", tron(19.6667, 19.6667), c) + net("vx", "M11 21L21 11", c);
const M = "M10.2929 7.7071C10.4882 7.9024 10.7434 8 10.9999 8 11.2565 8 11.5117 7.9024 11.707 7.7071 12.0977 7.3164 12.0977 6.6837 11.707 6.2932L7.707 2.2932C7.3163 1.9025 6.6835 1.9025 6.293 2.2932L2.293 6.2932C1.9023 6.6838 1.9023 7.3165 2.293 7.7071 2.6837 8.0976 3.3165 8.0977 3.707 7.7071L5.9999 5.4141V21.0001C5.9999 21.5523 6.4478 22.0001 6.9999 22.0001 7.5521 22.0001 7.9999 21.5523 7.9999 21.0001V5.4141L10.2929 7.7071Z";
const ten = veManh(HINH, [M, M]);
const DUR = 900;
export default {
  y: "Giá vọt: mũi tên nhún lùn xuống rồi phóng dựng lên, đuôi móc vạch xéo bật phẳng như cần bẩy, hất chấm trên bay vọt lên cao, vạch rơi lại quá đà nện chấm dưới lún xuống, rồi chấm trên rớt về chỗ trễ nửa nhịp",
  spec: spec(DUR, phanTram(DUR, {
    ten: { mui: "133.33S -3, 166.67L -3, 283.33O 1.4, 383.33L 1.4, 600G -.4, 783.33G 0", duoi: "133.33S -.9, 166.67L -.9, 300O 3.2, 383.33L 3.2, 600G -.4, 783.33G 0", cup: "133.33S -7, 166.67L -7, 266.67O 8, 400G 0" },
    vach: { r: "133.33S -7, 200L -7, 316.67O 14, 400L 14, 550F -9, 600L -9, 733.33G 2, 866.67G 0", ty: "133.33S .7, 200L .7, 316.67O -1.9, 400L -1.9, 550F 1.15, 600L 1.15, 733.33G -.2, 866.67G 0", tx: "133.33S 0, 200L 0, 316.67O .3, 400L .3, 550F 1, 600L 1, 733.33G 0" },
    c1: { tx: "133.33S .8, 216.67L .8, 400O 3, 550L 3, 650F .6, 766.67S 0", ty: "133.33S 1, 216.67L 1, 416.67O -6.5, 450L -6.5, 633.33F .7, 750G -.4, 866.67G 0" },
    c2: { tx: "533.33L 0, 616.67O 1.3, 750G -.2, 866.67G 0", ty: "133.33S .3, 233.33G 0, 533.33L 0, 616.67O 1.6, 750G -.5, 866.67G 0" },
  }), { tron: true }),
  ve: { outline: phu(2) + ten.outline, "outline-duo": phu(1) + ten["outline-duo"], fill: phu(2) + ten.fill, "fill-duo": mo(0.4, phu(2)) + ten["fill-duo"] },
};
