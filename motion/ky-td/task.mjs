import { spec } from "./_td.mjs";
import goc, { nemGach } from "../ky/task.mjs";
const DUR = 980;
export default {
  y: "Mây lún xuống hút dấu nhắc vào bụng, gạch dưới luồn sang nằm đợi bên dưới, rồi mây nhả cho dấu nhắc rơi phập xuống như cái nêm, gạch dưới bị bật văng hẳn ra ngoài, mây nhẹ bớt nảy vọt lên cao rồi bồng bềnh hạ về",
  spec: spec(DUR, nemGach(DUR, {
    nhac: ["1L 0", "200S -2.6, 250L -2.6, 385F .5, 470O 0"], luon: [25, 210, 5], cham: 350, bat: [485, 5.4, 710, -0.5, 890],
    may: { o: "12 19", sy: "200S .9, 250L .9, 320F 1, 510O 1.05, 720G .97, 890G 1", sx: "200S 1.05, 250L 1.05, 320F 1, 510O .98, 720G 1.015, 890G 1", ty: "200S .5, 250L .5, 355F -.2, 530O -3.9, 740G .25, 900G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
