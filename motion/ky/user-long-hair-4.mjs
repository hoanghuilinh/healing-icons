import { spec, mang } from "./_dung.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
const V = nguoiToc([]), bui = ["bt", "bp"].map((n, i) => mang(n, `M${i ? 18.6667 : 5.3333} 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z`)).join("");
export default {
  y: "Hai búi tóc là hai quả của con lắc Newton: búi trái nhấc ra rồi gõ cộp vào đầu, lực truyền qua đầu hất búi phải văng ra, búi phải rơi về gõ trả, búi trái nảy nhẹ một cái rồi yên",
  spec: spec(960, {
    root: { o: "12 22.3333", ty: "120O 1.05, 760L 1.05, 930G 0" },
    dau: { o: "12 14.6667", r: "285L 0, 400O 4.5, 575L 4.5, 690O -6, 760L -6, 900G 0", tx: "285L 0, 400O .2, 575L .2, 690O -.6, 760L -.6, 900G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "285L 0, 400O 1, 575L 1, 690O -.8, 760L -.8, 900G 0" },
    bt: { o: "5.3333 2", up: "dau", tx: "170G -1.85, 195L -1.85, 285F .42, 330O .1, 585L .1, 695O -.95, 725L -.95, 830G .1, 910G 0", ty: "170G -1, 195L -1, 285F .42, 330O .1, 585L .1, 695O -.4, 725L -.4, 830G .1, 910G 0" },
    bp: { o: "18.6667 2", up: "dau", tx: "295L 0, 420O 1.55, 465L 1.55, 575F -.42, 630O -.1, 760L -.1, 880G 0", ty: "295L 0, 420O -1.4, 465L -1.4, 575F .42, 630O .1, 760L .1, 880G 0" },
    vai: { o: "12 22.3333", tx: "300L 0, 420O .5, 585L .5, 700O -.5, 770L -.5, 910G 0" },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(V).map(([s, v]) => [s, v + bui])),
};
