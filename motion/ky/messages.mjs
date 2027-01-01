import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, mauDuong, netNe, theo, yenDong } from "./chats.mjs";
const YEN = "M15.6339 4.3333C15.1721 3.5391 14.3185 3 13.3333 3H5C3.5267 3 2.3333 4.1933 2.3333 5.6667V12.3347C2.3333 13.8067 3.528 15.0013 5 15V19L6.4437 17.4255";
// Hai nửa viền bong bóng sau, cùng đi từ mũi đuôi, đầu kia luôn né bong bóng trước.
const TREN = "M5 19V15C3.528 15.0013 2.3333 13.8067 2.3333 12.3347V5.6667C2.3333 4.1933 3.5267 3 5 3H13.3333C14.8067 3 16 4.1933 16 5.6667V12.3333", DUOI = "M5 19L8.6677 15H13.3333C14.8067 15 16 13.8067 16 12.3333V7";
const TRUOC = "M12.3333 8.3333H19.6667C20.7707 8.3333 21.6667 9.2293 21.6667 10.3333V16.3333C21.6667 17.4373 20.7707 18.3333 19.6667 18.3333H19V21.6667L15.3333 18.3333H12.3333C11.2293 18.3333 10.3333 17.4373 10.3333 16.3333V10.3333C10.3333 9.2293 11.2293 8.3333 12.3333 8.3333Z";
const TRUOCF = "M19.6667 7.3333H12.3333C10.68 7.3333 9.3333 8.6787 9.3333 10.3333V16.3333C9.3333 17.988 10.68 19.3333 12.3333 19.3333H14.9467L18.3267 22.4067C18.516 22.5773 18.756 22.6667 19 22.6667C19.1373 22.6667 19.2747 22.6387 19.4053 22.5813C19.7667 22.4213 20 22.0627 20 21.6667V19.3147C21.4973 19.148 22.6667 17.8747 22.6667 16.3333V10.3333C22.6667 8.6787 21.32 7.3333 19.6667 7.3333Z";
const TRUOCD = "M9.3333 11C9.3333 9.3437 10.6771 8 12.3333 8H19.6667C21.3229 8 22.6667 9.3437 22.6667 11V16.3333C22.6667 17.8769 21.4996 19.1491 20 19.3151V21.6667C20 22.0625 19.7665 22.4211 19.4045 22.5812C19.0425 22.7413 18.6203 22.6728 18.3273 22.4067L14.9467 19.3333H12.3333C10.6771 19.3333 9.3333 17.9896 9.3333 16.3333V11Z";
const SAUD = "M5 2H13.6664C15.6915 2 17.3331 3.6416 17.3331 5.6667V12.3333C17.3331 14.3584 15.6915 16 13.6664 16H9.1072L5.7371 19.6759C5.4584 19.9797 5.0217 20.0815 4.6374 19.932C4.2531 19.7824 4 19.4124 4 19V15.8624C2.4611 15.4276 1.3333 14.012 1.3333 12.3347V5.6667C1.3333 3.6411 2.9744 2 5 2Z";
/** Hai bong bóng cụng nhau (nghiêng đầu vào nhau thì mới sát lại được mà không che mất lưng và đuôi bong bóng sau; trước so với sau tối đa khoảng -3, -1.4 khi nghiêng 9 và -11 độ): sau, truoc là chuyển động của từng cái quanh giữa thân nó. */
export const cung = (dur, sau, truoc, khe = 1.05, v = 1.7) => {
  const s = { o: "9 9", ...sau }, t = { o: "16 13.3333", ...truoc }, S = theo(dur, s), T = theo(dur, t), F = mauDuong(TRUOC, 0.6), op = yenDong(dur);
  const nua = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: S, vat: (x) => F.map(T(x)), khe, v }); return { ...khung(dur, s.o, "sau", (x) => ({ d: kenh(x) })), op: op.dong }; };
  return { sau: s, truoc: t, yen: { o: s.o, up: "sau", op: op.yen }, tren: nua(TREN, [15.6339, 4.3333]), duoi: nua(DUOI, [6.4437, 17.4255]) };
};
const DUR = 900, veSau = (c) => net("yen", YEN, c) + net("tren", chia(TREN) + DU, c, AN) + net("duoi", chia(DUOI) + DU, c, AN);
export default {
  y: "Hai bong bóng ngả ra hai góc lấy đà, lao vào nhau cụng đầu đánh cốp, rồi cùng bật văng ra ngả ngửa về hai phía và lảo đảo về chỗ",
  spec: spec(DUR, cung(DUR,
    { tx: "170S -.6, 200L -.6, 345F .9, 375L .9, 530O -.65, 570L -.65, 730G .3, 860G 0", ty: "170S -.7, 200L -.7, 345F .4, 375L .4, 530O -.75, 570L -.75, 730G .1, 860G 0", r: "170S -4, 200L -4, 345F 9, 375L 9, 540O -9, 580L -9, 740G 2, 870G 0" },
    { tx: "170S .5, 200L .5, 345F -2.1, 375L -2.1, 530O .5, 570L .5, 730G -.3, 860G 0", ty: "170S .7, 200L .7, 345F -1, 375L -1, 530O .6, 570L .6, 730G -.1, 860G 0", r: "170S 4, 200L 4, 345F -11, 375L -11, 540O 9, 580L 9, 740G -2, 870G 0" },
  ), { tron: true }),
  ve: {
    outline: veSau(1) + net("truoc", TRUOC, 2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + veSau(1) + net("truoc", TRUOC),
    fill: veSau(2) + mang("truoc", TRUOCF),
    "fill-duo": khoet(`<path data-part="truoc" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${TRUOCD}"/>`, mang("sau", SAUD, 2, 'opacity=".4"')) + mang("truoc", TRUOCD),
  },
};
