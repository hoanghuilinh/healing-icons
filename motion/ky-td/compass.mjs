import { spec, doc, ghi, tach } from "./_td.mjs";
import goc from "../ky/compass.mjs";
const DUR = 1100, RAD = Math.PI / 180;
// Đồng xu chao: mặt la bàn nghiêng (co dọc theo hướng nghiêng), hướng nghiêng chạy vòng quanh vành, nhỏ dần rồi nằm phẳng.
const nghieng = doc("tx", "150S .06, 360S .22, 460S .27, 760S .15, 1050S 0", DUR), huong = doc("r", "0L -90, 150S -60, 1050S 420", DUR);
const hinh = (t) => { const a = huong(t) * RAD, c = Math.cos(a), s = Math.sin(a), q = 1 - nghieng(t); return tach(q * c * c + s * s, (q - 1) * c * s, (q - 1) * c * s, q * s * s + c * c); };
export default {
  y: "La bàn bị hất lên khỏi mặt bàn, rơi xuống trên mép và chao vòng quanh vành như đồng xu, nghiêng nhỏ dần rồi nằm phẳng, kim chòng chành quanh hướng cũ rồi yên",
  spec: spec(DUR, {
    root: { o: "12 12", ...Object.fromEntries(["r", "k", "sx", "sy"].map((x) => [x, ghi((t) => hinh(t)[x], DUR)])), tx: ghi((t) => 9 * nghieng(t) * Math.cos(huong(t) * RAD), DUR), ty: "150S .8, 320S -4.3, 335L -4.3, 480F .9, 640S -.4, 800S 0" },
    kim: { o: "12 12", r: "150S 9, 350S -24, 620S 16, 860S -6, 1050S 0" },
  }),
  ve: goc.ve,
};
