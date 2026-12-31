import { spec, net, mang, AN } from "./_dung.mjs";
import { khayVach } from "./archive-export.mjs";
import { vietNet } from "./pin-pen.mjs";
import { chia } from "./link-2-slash.mjs";
const BUT = "M18.3945 8.2723L22.6095 4.0573C23.1301 3.5367 23.1301 2.6924 22.6095 2.1717L21.8284 1.3907C21.3077.87 20.4635.87 19.9428 1.3907L15.7279 5.6056L14.6668 9.3335L18.3945 8.2723Z";
const BUTT = "M23.1536 1.3047L22.7064.8575C21.8261-.0246 20.2891-.0239 19.4063.8569L15.1913 5.0717C15.0839 5.1791 15.0025 5.3093 14.9531 5.4525L13.7252 9.0137C13.6001 9.3757 13.6927 9.7767 13.9635 10.0469C14.1543 10.2377 14.4095 10.3398 14.6705 10.3398C14.7799 10.3398 14.89 10.3222 14.9967 10.2851L18.5579 9.0573C18.7011 9.0078 18.8313 8.9265 18.9387 8.819L23.1535 4.6042C23.5943 4.1634 23.8371 3.5775 23.8371 2.9545C23.8371 2.3307 23.5944 1.7449 23.1536 1.3047Z";
/** Bút viết trong lòng khay: vietNet dời về ngòi 14.6667 9.3333, dòng viết thấp hơn ngòi lúc nghỉ `ha` đơn vị. Trả về but, muc và net (đường nét mực). */
export const vietKhay = (ha, o) => {
  const B = vietNet(o), ty = B.but.ty.replace(/([\d.]+)([A-Z]) (-?[\d.]+)/g, (_, t, e, v) => `${t}${e} ${+t >= o.T0 && +t <= o.T1 ? +(+v + ha).toFixed(3) : v}`);
  return { but: { ...B.but, o: "14.6667 9.3333", ty }, muc: B.muc, net: B.net.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => `${(+x + 1.3333).toFixed(2)} ${(+y - 13.3333 + ha).toFixed(2)}`) };
};
// Góc trên phải khuyết sẵn và bo tròn (lúc nghỉ nằm trọn trong khoảng hở của bút) để mảng nhạt không vuốt thành gai khi bút dựng đứng.
const GIAYV = "M6.3333 2.6667H16.6L17.6 6.9H20.0333A1.3 1.3 0 0 1 21.3333 8.2V30H2.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667Z";
/** Bốn style. Nét vách trên là bộ phận riêng "tren" (up: "khay"), rút bằng d âm để né bút. */
export const veViet = (muc) => khayVach({
  vach: [["khay", "M20.3333 27V11.7704"], ["tren", chia("M12.2295 3.6667H6.3333C4.86 3.6667 3.6667 4.8613 3.6667 6.3333V27")]], vachD: [["khay", GIAYV]],
  ho: `<path data-part="but" stroke="#000" stroke-width="4" stroke-linejoin="round" fill="#000" d="${BUTT}M19.4063.8569L22.4063-2.1431L26.1535 1.6042L23.1535 4.6042Z"/>`, // kéo dài 3 đơn vị phía đuôi bút để không sót mẩu nhạt ở góc
}, (c, s) => net("muc", muc, 1, AN) + (/fill/.test(s) ? mang("but", BUTT, c) : (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
const DUR = 940, B = vietKhay(1.1, { x: 5.9, rong: 5.8, cao: 0.95, song: 1.5, goc: [25, 17], T0: 170, T1: 565, dau: [[2, "L", -0.16, 0.1, 0], [85, "S", -2.6, -0.3, 10]], dat: "S", thu: [590, 690], ve: [[640, "S", -2, 0.9, 5], [790, "G", -0.16, 0.16, -0.8], [880, "G", -0.16, 0.1, 0], [DUR - 2, "L", -0.16, 0.1, 0], [DUR - 1, "L", 0, 0, 0]] });
export default {
  y: "Bút lướt vào lòng khay, đặt ngòi viết một nét gợn hai nhịp từ trái sang phải, khay bập bênh theo tay viết: nhịp đầu lún bên trái, nhịp sau lún bên phải; bút nhấc về góc, khay đứng thẳng lại",
  spec: spec(DUR, {
    khay: { o: "12 21.3333", r: "150L 0, 270S -4, 350S -1, 500S 3.2, 575S 1.6, 710G -.7, 840G 0", sy: "150L 1, 270S .92, 350S 1, 500S .92, 590S 1, 710G 1.015, 840G 1", ty: "150L 0, 270S .9, 350S .3, 500S .9, 640G 0" },
    mieng: { o: "12 15", up: "khay", ty: "150L 0, 295S .8, 380S -.4, 525S .8, 625S -.4, 760G 0" },
    tren: { o: "12 12", up: "khay", d: "20L 0, 115S -.14, 560L -.14, 730S 0" },
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veViet(B.net),
};
