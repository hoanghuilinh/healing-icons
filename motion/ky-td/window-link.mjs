import { spec } from "./_td.mjs";
import goc from "../ky/window-link.mjs";
import { chamNhay } from "../ky/window-download.mjs";
const DUR = 960, T = 355;
export default {
  y: "Hai mắt xích dồn sát vào nhau xô cửa sổ dạt hẳn sang trái, rồi văng ra ngoài giật căng, lôi góc dưới cửa sổ trượt dài theo làm cả khung ngả người, đu ngược lại một lần rồi yên, hai chấm nháy lần lượt",
  spec: spec(DUR, {
    xich: { o: "18 19.3333", r: `175O -14, 215L -14, ${T}F 8, 500L 7, 700G -2, 860G 0`, tx: `175O -1.8, 215L -1.8, ${T}F 2.2, ${T + 60}O 2.6, 500L 2.6, 700G -.5, 860G 0`, ty: `175O .3, 215L .3, ${T}F .5, 500L .5, 700G 0` },
    m1: { o: "14.6667 19.3333", up: "xich", tx: `175O .65, 215L .65, ${T}F -.8, 500L -.7, 700G .16, 860G 0` },
    m2: { o: "21.3333 19.3333", up: "xich", tx: `175O -.35, 215L -.35, ${T}F .9, 500L .8, 700G -.16, 860G 0` },
    g1: { o: "17.3333 19.3333", up: "xich", tx: `175O .25, 215L .25, ${T}F -.7, 500L -.6, 700G .1333, 860G 0` },
    g2: { o: "18.6667 19.3333", up: "xich", tx: `175O 0, 215L 0, ${T}F .7, 500L .6, 700G -.1333, 860G 0` },
    khung: { o: "12 20.3333", tx: `50L 0, 225G -2.4, ${T - 40}L -2.4, ${T + 95}O 2.1, 500L 2.1, 700G -.7, 870G 0`, r: `50L 0, 225G 3, ${T - 40}L 3, ${T + 95}O -9, 500L -9, 700G 2.4, 870G 0` },
    ...chamNhay(T + 20, T + 105),
  }, { tron: true }),
  ve: goc.ve,
};
