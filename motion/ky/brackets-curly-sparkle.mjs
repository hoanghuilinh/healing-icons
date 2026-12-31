import { spec, net, mang, mo } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
const DOM = "M12 7.6667L12.8947 11.1054L16.3334 12.0001L12.8947 12.8948L12 16.3335L11.1053 12.8948L7.6666 12.0001L11.1053 11.1054Z", DOMT = "m17.3333 12c0-.4551-.3073-.8528-.7487-.9681l-2.8697-.7461-.7473-2.8711c-.1145-.4408-.5117-.748-.9675-.748s-.8528.3073-.9675.748l-.7473 2.8711-2.8697.7461c-.4415.1152-.7487.5131-.7487.9681s.3073.8528.7487.9681l2.8697.7461.7473 2.8711c.1145.4408.5117.748.9675.748s.8528-.3073.9675-.748l.7473-2.8711 2.8697-.7461c.4415-.1152.7487-.5131.7487-.9681Z";
// Mỗi ngoặc là hai cánh gặp nhau ở mũi nhọn, mũi là khớp gập. Soi gương bằng cách đổi x thành 24 - x, y thành 24 - y.
const guong = (P, gx, gy) => P.map(([c, ...n]) => c + n.map((v, i) => +(i % 2 ? (gy ? 24 - v : v) : gx ? 24 - v : v).toFixed(4)).join(" ")).join("");
const CANH = [["M", 8.3333, 3.6667], ["L", 7, 3.6667], ["C", 5.5267, 3.6667, 4.3333, 4.86, 4.3333, 6.3333], ["L", 4.3333, 9.8333], ["C", 4.3333, 11.0293, 3.3627, 12, 2.1667, 12]];
// Hai cánh dưới cắt phẳng ở mũi, đầu tròn của mũi do cánh trên lo: hai đầu tròn chồng khít thì mép mũi bị đậm lên.
// Lớp nhạt của một cánh: nằm trong lòng cánh, lấn qua giữa để hai cánh xoè vẫn không hở.
const LONG = [...CANH, ["L", 4.6, 13], ["L", 10, 13.2], ["L", 10, 5.2], ["L", 8.3333, 3.6667]];
const BON = [["tt", 0, 0], ["td", 0, 1], ["pt", 1, 0], ["pd", 1, 1]], canh = (c) => BON.map(([n, x, y]) => (y ? net(n, guong(CANH, x, y), c).replace('linecap="round"', 'linecap="butt"') + net(n, guong([["M", 8.3333, 3.6667], ["L", 8.33, 3.6667]], x, y), c) : net(n, guong(CANH, x, y), c))).join("");
const nen = () => mo(0.3, ...BON.map(([n, x, y]) => mang(n, guong(LONG, x, y), 2)), mang("giua", "M8.3333 3.6667H15.6667V20.3333H8.3333Z", 2), mang("bung", "M5.5 10H18.5V14H5.5Z", 2));
/** gap: góc cánh gập quanh mũi (dương là cụp vào, âm là xoè); vao: mũi dời vào giữa (âm là ra ngoài). Mảng nhạt ở giữa luôn nối đúng hai đầu cánh. */
export const xoeNgoac = (dur, { gap, vao }) => {
  const G = doc("r", gap, dur), V = doc("tx", vao, dur), am = (s) => s.replace(/(\d+[OGFPSL]) (-?)([\d.]+)/g, (_, t, d, v) => `${t} ${d || +v === 0 ? "" : "-"}${v}`);
  const dau = (t) => { const a = (G(t) * Math.PI) / 180; return [2.1667 + V(t) + 6.1666 * Math.cos(a) + 8.3333 * Math.sin(a), 12 + 6.1666 * Math.sin(a) - 8.3333 * Math.cos(a)]; };
  return {
    tt: { o: "2.1667 12", r: gap, tx: vao }, td: { o: "2.1667 12", r: am(gap), tx: vao }, pt: { o: "21.8333 12", r: am(gap), tx: am(vao) }, pd: { o: "21.8333 12", r: gap, tx: am(vao) },
    giua: { o: "12 12", sx: ghi((t) => (12 - dau(t)[0]) / 3.6667, dur), sy: ghi((t) => (12 - dau(t)[1]) / 8.3333, dur) }, bung: { o: "12 12", sx: "10L 1" },
  };
};
const dom = (c) => net("dom", DOM, c).replace('fill="none"', c === 2 ? "" : 'fill="currentColor"').replace('style="', 'style="fill:var(--hi-c2,currentColor);');
const DUR = 880;
export default {
  y: "Hai ngoặc nhọn cụp cánh khép vào ôm lấy đốm sáng đang vặn ngược thu mình, rồi đốm bùng to xoay một phần tư vòng, đẩy hai ngoặc bật mở, cánh xoè rộng quanh mũi nhọn, sáng dịu thì cánh khép lại quá một chút rồi yên",
  spec: spec(DUR, {
    ...xoeNgoac(DUR, { gap: "150S 6, 205L 6, 395S -13, 450L -13, 620G 2.5, 770G 0", vao: "150S 1.1, 205L 1.1, 395S -.9, 450L -.9, 620G .25, 770G 0" }),
    dom: { o: "12 12", deu: 90, r: "150O -22, 180L -22, 420S 97, 590G 88.5, 740G 90", s: "150O .64, 180L .64, 350S 1.2, 430L 1.2, 610G .94, 760G 1" },
  }, { tron: true }),
  ve: {
    outline: canh(1) + dom(2),
    "outline-duo": nen() + canh(1) + dom(1),
    fill: canh(1) + mang("dom", DOMT, 2),
    "fill-duo": mo(0.4, canh(2)) + mang("dom", DOMT),
  },
};
