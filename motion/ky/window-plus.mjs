import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { boGoc, veCua } from "./window-minus.mjs";
const CONG = "M12 9.6667V16.3333M8.6667 13H15.3333", DUR = 880;
/** Dấu cộng giữa lòng cửa sổ, tâm 12 13. */
export const cong = (k) => ({ cong: { o: "12 13", deu: 90, ...k } });
export default {
  y: "Dấu cộng thu lại vặn ngược làm cửa sổ co vào, rồi bật to xoay một phần tư vòng đẩy bốn cạnh cửa sổ nở rộng ra bốn phía, hai chấm nháy lần lượt, rồi cửa sổ thu về vừa khít",
  spec: spec(DUR, {
    ...boGoc(DUR, {
      trai: "140O 1.6, 190L 1.6, 385S -1, 455L -1, 610G .3, 750G 0", phai: "140O -1.6, 190L -1.6, 385S 1, 455L 1, 610G -.3, 750G 0",
      tren: "140O .3, 200L .3, 405S -2.1, 465L -2.1, 625G .45, 765G 0", day: "140O -1.4, 190L -1.4, 405S 2.1, 465L 2.1, 625G -.45, 765G 0", n1: 330, n2: 410,
    }),
    ...cong({ r: "140O -28, 185L -28, 390S 98, 560G 87, 710G 90", s: "140O .75, 185L .75, 370S 1.2, 445L 1.2, 600G .95, 740G 1", ty: "140O .6, 185L .6, 360S 0" }),
  }, { tron: true }),
  ve: veCua((c) => net("cong", CONG, c), netDen("cong", CONG), "m10 6h-2.3333v2.3333c0 .552-.448 1-1 1s-1-.448-1-1v-2.3333h-2.3333c-.552 0-1-.448-1-1s.448-1 1-1h2.3333v-2.3333c0-.552.448-1 1-1s1 .448 1 1v2.3333h2.3333c.552 0 1 .448 1 1s-.448 1-1 1Z"),
};
