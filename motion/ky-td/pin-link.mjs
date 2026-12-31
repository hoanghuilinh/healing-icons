import { spec } from "./_td.mjs";
import goc from "../ky/pin-link.mjs";
import { ghim } from "../ky/pin-clock.mjs";
const T = 340;
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật phắt ra xa, lôi cây ghim ngả rạp về phía dây, dây thả lỏng thì ghim bật ngược lại, lắc quanh mũi nhọn rồi đứng yên",
  spec: spec(960, {
    ...ghim(960, { cham: T - 15, nghieng: 16, giu: 70, lac: 0.55, tre: 1.6 }),
    xich: { o: "18 19.3333", r: `175O -10, 205L -10, ${T}F 8, 480L 7, 660G -3, 830G 0`, tx: `175O -.9, 205L -.9, ${T}F 2.4, 480L 2.3, 660G -.4, 830G 0`, ty: `175O -.2, 205L -.2, ${T}F 2, 480L 1.9, 660G -.1, 830G 0` },
    m1: { o: "14.6667 19.3333", up: "xich", tx: `175O .65, 205L .65, ${T}F -1.2, 480L -1.1, 660G .4, 830G 0` },
    m2: { o: "21.3333 19.3333", up: "xich", tx: `175O -.65, 205L -.65, ${T}F 1.2, 480L 1.1, 660G -.4, 830G 0` },
    t1: { o: "17.3333 19.3333", up: "xich", tx: `175O .1333, 205L .1333, ${T}F -.88, 480L -.8, 660G .1333, 830G 0` },
    t2: { o: "18.6667 19.3333", up: "xich", tx: `175O -.1333, 205L -.1333, ${T}F .88, 480L .8, 660G -.1333, 830G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
