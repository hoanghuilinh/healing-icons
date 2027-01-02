import { doc } from "./_td.mjs";
import goc, { doiCho } from "../ky/replace-objs.mjs";
// Hai bi ngoắc nhau quay quanh tâm khung: bán kính từ 9,69 thu còn GAN rồi lại văng ra, góc đi nửa vòng cộng một vòng trọn, ngược kim đồng hồ.
const DUR = 1100, GAN = 3.75, XA = Math.hypot(6.3333, 7.3333), G0 = Math.atan2(7.3333, -6.3333);
const Q = doc("tx", "216.667L 0, 283.333S .07, 616.667L .93, 700S 1", DUR), K = doc("tx", "216.667L 0, 366.667O 1, 550L 1, 716.667S -.17, 750L -.17, 850S .04, 950S 0", DUR);
const bi = (t) => { const r = XA + (GAN - XA) * K(t), g = G0 - 3 * Math.PI * Q(t); return [6.3333 + r * Math.cos(g), -7.3333 + r * Math.sin(g)]; };
export default {
  y: "Hai viên bi khiêu vũ đổi chỗ: bị mũi tên đá dồn vào giữa, hai bi quấn lấy nhau quay trọn thêm một vòng, hai mũi tên bị hất dạt ra ngoài nhường sàn, rồi hai bi buông nhau văng về ghế của bạn, mũi tên trở lại nhấn cho yên",
  spec: doiCho(DUR, {
    bi, nut: [216.667, 283.333, 366.667, 550, 616.667, 700, 716.667, 750, 850, 950],
    doc: "166.667L 1, 216.667O 1.08, 300S .9, 700L .9, 750O .84, 850S 1.06, 950S 1", ngang: "166.667L 1, 216.667O .84, 300S .9, 700L .9, 750O 1.1, 850S .97, 950S 1",
    ten: { tx: "216.667L 0, 350O -2.8, 616.667L -2.8, 783.333S .3, 933.333S 0", ty: "133.333S -2.6, 150L -2.6, 216.667F 1, 350O -2.8, 616.667L -2.8, 783.333S 1, 950S 0", r: "216.667L 0, 350O -6, 616.667L -6, 783.333S 2, 950S 0" },
    rut: "216.667L 0, 350O 1.8, 616.667L 1.8, 766.667S 0",
  }),
  ve: goc.ve,
};
