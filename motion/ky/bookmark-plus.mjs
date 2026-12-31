import { spec } from "./_dung.mjs";
import { vai, veVai } from "./bookmark-check.mjs";
const DUR = 860;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ lấy đà làm đuôi dải vải khép lại, rồi bật to xoay một phần tư vòng, sức xoay hất hai mũi đuôi én xoè rộng ra như vạt váy, đuôi khép quá vào một chút rồi rủ thẳng",
  spec: spec(DUR, {
    ...vai(DUR, {
      xoe: "140O -1.7, 185L -1.7, 420G 3.1, 455L 3.1, 610G -.9, 750G 0",
      rut: "140O .8, 185L .8, 420G -1.6, 455L -1.6, 610G .5, 750G 0",
      sau: "140O -1.2, 185L -1.2, 420G 1, 455L 1, 610G -.6, 750G 0",
    }),
    dau: { o: "12 9.6667", up: "vai", deu: 90, r: "140O -32, 185L -32, 410S 98, 580G 88, 720G 90", s: "140O .82, 185L .82, 380O 1.17, 435L 1.17, 580G .95, 720G 1" },
  }, { tron: true }),
  ve: veVai((ve, s) => { const n = s === "fill-duo" ? 3.3333 : 3; return ve("dau", `M12 ${9.6667 - n}V${9.6667 + n}M${12 + n} 9.6667H${12 - n}`); }),
};
