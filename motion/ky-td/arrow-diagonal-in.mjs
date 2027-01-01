import goc, { TEN, tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 920;
export default {
  y: "Mũi tên lùi hẳn ra ngoài góc, dồn thân ngắn lại rồi lao chéo qua góc khuyết thúc sâu vào lòng khung, khung văng về góc xa và chao nghiêng, dội lại hất mũi tên bật ra rồi cả hai nằm yên",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, {
      mui: "200S -4.6, 230L -4.6, 370F 9.4, 410O 10, 460L 10, 670G -2, 840G 0", duoi: "200S -2, 240L -2, 395F 8.6, 440O 10, 470L 10, 690G -1.6, 850G 0", cup: "240L 0, 335S 12, 540L 12, 600S 7, 700G 0",
    }),
    khung: { o: "20.3333 20.3333", tx: "90L 0, 205S -1.5, 240L -1.5, 350S -1.1, 425O 3.7, 465L 3.7, 650G -1.3, 820G 0", ty: "90L 0, 205S -1.5, 240L -1.5, 350S -1.1, 425O 3.7, 465L 3.7, 650G -1.3, 820G 0", s: "350L 1, 425O .95, 465L .95, 640G 1.03, 800G 1", r: "385L 0, 465O 3, 600G -2.4, 720G 1, 840G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
