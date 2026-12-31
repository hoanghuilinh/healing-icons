import { spec, net, mang, khoet } from "./_dung.mjs";
const DOM = "m20.7853,16.5407l-2.02-.6795-.6733-2.0344c-.2187-.658-1.3-.658-1.5187,0l-.6733,2.0344-2.02.6795c-.3267.1088-.5467.4176-.5467.7641s.22.6553.5467.7641l2.02.6795.6733,2.0344c.1093.3289.416.5505.76.5505s.6493-.2216.76-.5505l.6733-2.0344,2.02-.6795c.3267-.1088.5467-.4176.5467-.7641s-.2213-.654-.548-.7641Z";
const H = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
const TREN = H(3.6667, 3.6667, 16.6667, 6, 2), TRENF = H(2.6667, 2.6667, 18.6667, 8, 3), DUOI = "M11.828 20.3333H5.6667C4.5622 20.3333 3.6667 19.4378 3.6667 18.3333V16.3333C3.6667 15.2288 4.5622 14.3333 5.6667 14.3333H11.7579";
// Hàng dưới vẽ đủ tới sau khoảng hở, chỉ một lỗ quanh đốm cắt ra chỗ khuyết, nên đốm đi đâu mép hàng ôm theo tới đó.
const NEN = "M5.6667 14.3333H11.5138L12.4367 15.0588L12.5063 19.6063L11.3568 20.3333H5.6667C4.5622 20.3333 3.6667 19.4378 3.6667 18.3333V16.3333C3.6667 15.2288 4.5622 14.3333 5.6667 14.3333Z";
const KHOI = "M5.6667 13.3333H14.6298L14.5 15.5V19.5L14.6482 21.3333H5.6667C4.0131 21.3333 2.6667 19.9876 2.6667 18.3333V16.3333C2.6667 14.679 4.0131 13.3333 5.6667 13.3333Z";
const HO = `<path data-part="dom" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${DOM}"/><path data-part="quang" fill="#000" d="M17.3333 13.5047a3.8 3.8 0 1 0 0 7.6a3.8 3.8 0 1 0 0-7.6"/>`;
/** Đốm và khoảng hở tròn đi cùng nó (lúc nghỉ nằm lọt trong khoảng hở của đốm): tròn nở hơn đốm để lúc đốm xoay chéo mép hàng dưới không bị hai cánh gặm thành răng. no: dãy mốc cỡ của khoảng hở. */
export const domLoe = (k, no) => ({ dom: { o: "17.3333 17.3047", deu: 90, ...k }, quang: { o: "17.3333 17.3047", tx: k.tx, ty: k.ty, s: no } });
export default {
  y: "Đốm ở góc thu nhỏ xoay ngược rồi bùng to xoay một phần tư vòng, xô hàng dưới trượt sang trái, hàng trên bị hất nhấc nghiêng lên trễ hơn, rồi hai hàng rơi về thẳng lối",
  spec: spec(880, {
    ...domLoe({ r: "150O -24, 180L -24, 400S 96, 570G 88, 720G 90", s: "150O .62, 180L .62, 390O 1.34, 445L 1.34, 610G .94, 750G 1", tx: "180L 0, 400O -.35, 445L -.35, 610G 0", ty: "180L 0, 400O .3, 445L .3, 610G 0" }, "150O .5, 200L .5, 330O 1.62, 445L 1.62, 610G .94, 750G 1"),
    duoi: { o: "8 17.3333", tx: "215L 0, 395O -2.45, 455L -2.45, 640G .4, 790G 0" },
    tren: { o: "3.6667 9.6667", r: "265L 0, 445O -5, 490L -5, 660F .8, 800G 0", ty: "265L 0, 445O -.35, 490L -.35, 660F .2, 800G 0" },
  }, { tron: true }),
  ve: {
    outline: net("tren", TREN) + net("duoi", DUOI) + mang("dom", DOM, 2),
    "outline-duo": mang("tren", TREN, 2, 'opacity=".3"') + khoet(HO, mang("duoi", NEN, 2, 'opacity=".3"')) + net("tren", TREN) + net("duoi", DUOI) + mang("dom", DOM),
    fill: mang("tren", TRENF) + khoet(HO, mang("duoi", KHOI)) + mang("dom", DOM, 2),
    "fill-duo": mang("tren", TRENF, 2, 'opacity=".4"') + khoet(HO, mang("duoi", KHOI, 2, 'opacity=".4"')) + mang("dom", DOM),
  },
};
