import { spec, net } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { veMan, tenMan } from "./desktop-arrow-down.mjs";
// Khung màn chẻ đôi ở giữa cạnh dưới; hai đầu hở trên cạnh trên nằm cuối nét nên rút lại được cho đầu mũi tên lọt qua.
const PHAI = chia("M12 17H19C20.4733 17 21.6667 15.8067 21.6667 14.3333V6.3333C21.6667 4.86 20.4733 3.6667 19 3.6667H17.6667"), TRAI = chia("M12 17H5C3.5267 17 2.3333 15.8067 2.3333 14.3333V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H6.3333");
/** Màn và hai nửa khung cùng một chuyển động; ho: hai đầu cạnh trên rút lại (phần của chiều dài 24,7). */
export const manHo = (k, ho) => ({ man: { o: "12 17", ...k }, nua: { o: "12 17", ...k, d: ho } });
// Fill Duo: mũi nằm thấp hơn nên phóng xa hơn, chồng hẳn qua mép trên màn. "tend" là đầu mũi tên của style này.
const PHONG = "170O 2.3, 210L 2.3, 345F -3.3, 420O -3.7, 500L -3.7, 690G .4, 830G 0";
const TEN = tenMan("170O 2.3, 210L 2.3, 345F -1.9, 420O -2.3, 500L -2.3, 690G .4, 830G 0", "170O .8, 210L .8, 330F .92, 440O 1, 500L 1, 690G .97, 830G 1", 3.6667, { up: "man" });
export default {
  y: "Mũi tên nén xuống sát đáy màn, rồi phóng vút lên giữa hai mép vừa mở, cú phóng làm màn hình lắc ngả sang một bên trên cổ chân, ngả sang bên kia nhẹ hơn rồi đứng yên",
  spec: spec(960, {
    ...TEN, tend: { ...TEN.cuongd, ty: PHONG, sy: "0L 1" }, cuongd: { ...TEN.cuongd, ty: PHONG },
    ...manHo({ r: "240L 0, 400O -7, 580S 4.5, 740S -1.6, 860S 0", tx: "240L 0, 400O .7, 580S -.5, 740S .1, 860S 0", ty: "170O .6, 225L .6, 400O 0" }, "100L 0, 230G .045, 560L .045, 740G 0"),
    cot: { o: "12 20.3333", r: "240L 0, 400O 3, 580S -2, 740S .6, 860S 0" },
    de: { o: "12 20.3333", sx: "170O 1.08, 225L 1.08, 380O 1", r: "240L 0, 400O -2, 580S 1.2, 740S 0" },
  }, { tron: true }),
  ve: veMan((c) => net("nua", PHAI, c) + net("nua", TRAI, c),
    (c, s) => s === "fill-duo" ? net("tend", "M8.3333 10L12 6.3333L15.6667 10", c) + net("cuongd", "M12 6.3333V14.3333", c) : net("ten", "M8.3333 7.3333L12 3.6667L15.6667 7.3333", c) + net("cuong", "M12 3.6667V13", c)),
};
