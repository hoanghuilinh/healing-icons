import { spec } from "./_td.mjs";
import goc from "../ky/user-alien.mjs";
const MAT = { up: "dau", sy: "110O .55, 140L .55, 350O 1.3, 510L 1.3, 600G 1, 690O .42, 740L .42, 860G 1.06, 950G 1", ty: "140L 0, 350O .35, 510L .35, 640G 0" };
const vao = (h) => ({ tx: `140L 0, 350O ${h * 0.15}, 510L ${h * 0.15}, 640G 0` });
export default {
  y: "Đầu người ngoài hành tinh ấn xuống lấy đà rồi tách khỏi vai bay bổng lên cao, chao qua chao lại như đĩa bay, hai mắt nở to ngơ ngác, rồi bị hút phập về cổ, vai lún, mắt nheo tít lại rồi mở ra",
  spec: spec(1000, {
    vai: { o: "12 22", ty: "110O 1.3, 140L 1.3, 330O .3, 540L .3, 625L .3, 690O 1.7, 720L 1.7, 850G -.3, 950G 0" },
    dau: { o: "12 8", ty: "110O 1.25, 140L 1.25, 350O -4.6, 490L -4.6, 625F .25, 690O 1.65, 720L 1.65, 850G -.35, 950G 0", tx: "140L 0, 310S -2.6, 475S 2.6, 625F 0", r: "140L 0, 310S -15, 475S 15, 625F 0" },
    matt: { o: "9.6667 8.3333", ...MAT, ...vao(1) }, matp: { o: "14.3333 8.3333", ...MAT, ...vao(-1) },
  }, { tron: true }),
  ve: goc.ve,
};
