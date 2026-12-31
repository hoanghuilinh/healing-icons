import { gocTheo } from "../ky/arrow-corner-bottom-left.mjs";
import goc, { HUONG } from "../ky/arrow-corner-up-right.mjs";
export default {
  y: "Mũi trên rướn cao rồi giậm xuống làm cả góc lún nghiêng và võng ra ngoài, lực dồn sang nhánh phải quất mạnh, bắn mũi phải ra xa kéo góc bật nghiêng lại",
  spec: gocTheo(920, HUONG, {
    q: 10, luoi: [200, 700],
    b: "120S 2, 230F -3.7, 285L -3.7, 480G 1, 760G 0",
    a: "230L 0, 315G -.8, 350L -.8, 465O 3.6, 540L 3.6, 760G -.6, 900G 0",
    ga: "300L 0, 355G 9, 465O -8, 680G 2, 850G 0",
    root: { tx: "230L 0, 315O -1.8, 360L -1.8, 465O .2, 540L .2, 760G -.3, 900G 0", ty: "120S -.6, 230F 1.4, 315O 2, 360L 2, 560G -.3, 760G 0", r: "120S 3, 230F -6, 350L -6, 465O 4, 540L 4, 760G -1, 900G 0" },
  }),
  ve: goc.ve,
};
