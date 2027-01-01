import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([1, 1], true);
/** Ô vuông chúi 45 độ thì mặt trước phẳng vuông góc với đuôi mũi tên: như toa xe trượt dốc ủi mũi tên đi. Ô ở 45 độ chạm đuôi tên khi doc - duoi khoảng 2,9. */
export const ui = (dur, ten, vat) => spec(dur, { ...nhe(tenKeo(dur, H.ten, ten)), ...vatTheo(dur, H, vat) }, { tron: true });
export default {
  y: "Ô vuông là toa xe ở đỉnh dốc: nhích lùi, chúi mũi nằm áp theo mặt dốc rồi trượt ào xuống, mặt trước phẳng ủi thẳng vào đuôi mũi tên, đẩy mũi tên chạy trước tới góc đường thì dồn lại co cụm, toa xe dội ngược lên đỉnh và ngồi bằng trở lại",
  spec: ui(920, {
    mui: "120L 0, 220S -.5, 314L -.5, 405O 3.2, 500L 3.2, 700G -.35, 850G 0", duoi: "120L 0, 220S -.5, 314L -.5, 410O 4.2, 490L 4.2, 700G -.35, 860G 0", cup: "205L 0, 310S 6, 400O 0",
  }, { doc: "110S -1.5, 205L -1.1, 314F 2.35, 410O 7, 470L 7, 660G -.6, 840G 0", r: "95S -7, 205S 45, 470L 45, 650G -5, 800G 0" }),
  ve: veTheo(H),
};
