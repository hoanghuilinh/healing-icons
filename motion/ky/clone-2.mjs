import { spec } from "./_dung.mjs";
import { chong, to } from "./clone.mjs";
export default {
  y: "Trốn tìm: tờ sau rụt mất sau lưng tờ trước, ló ra ở góc trên bên phải nhìn trộm một nhịp, thụt vào, rồi bật hẳn ra ở góc trên bên trái làm tờ trước giật mình",
  spec: spec(1000, {
    truoc: { o: "14.3333 14.3333", tx: "170O -2.3, 560L -2.3, 690O .9, 900G 0", ty: "170O .8, 560L .8, 690O 1, 900G 0" },
    sau: { o: "9.6667 9.6667", s: "110L 1, 180L .94, 200L .94, 250L 1, 530L 1, 555L .95, 585L 1", tx: "190G 2.3667, 320O 6.2, 480S 6.4, 560F 2.3667, 690O -1, 920G 0", ty: "190G 5.4667, 320O 1.5, 480S 1.3, 560F 5.4667, 690O -1, 920G 0" },
  }),
  ve: chong([to("truoc", 7.6667, 7.6667), to("sau", 3, 3)], { khe: 2 }),
};
