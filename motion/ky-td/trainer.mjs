import { spec } from "./_td.mjs";
import goc, { hit } from "../ky/trainer.mjs";
export default {
  y: "Huấn luyện viên chống nạnh thở ra xẹp hẳn vai cúi đầu, rồi hít một hơi thật sâu: ngực phồng căng, hai khuỷu tay mở rộng sang hai bên, vai nhấc, đầu vươn cao, thẻ ngực nhấc nghiêng lên theo, giữ một nhịp rồi thở ra",
  spec: spec(980, hit(980, { xep: 1.4, ra: 3, len: 1.5, dau0: 1.9, dau1: -2.4, goc: 5, moc: [160, 195, 480, 580, 745, 870] }), { tron: true }),
  ve: goc.ve,
};
