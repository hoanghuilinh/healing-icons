import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
// ===== Búa và đinh: thân dấu than là cái búa, chấm là đầu đinh mềm trên mặt đất =====
const THAN = "M12 3.6667V14.3333", CHAM = "M12 21.3333C12.7347 21.3333 13.3333 20.7347 13.3333 20 13.3333 19.2653 12.7347 18.6667 12 18.6667 11.2653 18.6667 10.6667 19.2653 10.6667 20 10.6667 20.7347 11.2653 21.3333 12 21.3333Z";
const KHE = 0.6, DAY = 21.3333, D = 2.6667;
/** bua: thân lên xuống (không lún vào chấm: luôn dừng cách đỉnh chấm KHE); nga: búa ngả (độ) quanh giữa thân; bep: chấm còn cao mấy phần; nay: chấm nẩy (âm là lên). */
export const dongDinh = (dur, { bua, nga, bep, nay }) => {
  const B = doc("tx", bua, dur), S = doc("s", bep, dur), N = doc("tx", nay, dur);
  const dinh = (t) => DAY - D * S(t) + N(t), than = (t) => Math.min(B(t), dinh(t) - KHE - 15.3333);
  const K = nhe({ than: khung(dur, "12 9", undefined, (t) => ({ ty: than(t) })), cham: khung(dur, `12 ${DAY}`, undefined, (t) => ({ ty: N(t), sy: S(t), sx: 1 + (1 - S(t)) * (S(t) < 1 ? 0.8 : 0.5) })) });
  return {
    spec: spec(dur, { than: { ...K.than, r: nga }, cham: K.cham }, { tron: true }),
    ve: { outline: net("than", THAN) + mang("cham", CHAM, 2), "outline-duo": net("than", THAN) + mang("cham", CHAM), fill: net("than", THAN) + mang("cham", CHAM, 2), "fill-duo": mo(0.4, mang("cham", CHAM, 2)) + net("than", THAN) },
  };
};
export default {
  y: "Búa và đinh: thân dấu than nhấc lên ngả ra như vung búa, dộng thẳng một phát xuống tới sát chấm, chấm bẹp dí xuống đất, rồi chấm bung tròn hất búa bật ngược lên, chấm nẩy theo một cái rồi cả hai đứng yên",
  ...dongDinh(820, {
    bua: "170S -1.15, 205L -1.15, 300F 3.2, 302L 9, 385L 9, 530O -1.1, 700G .2, 790S 0", nga: "170S 13, 205L 13, 290F 0, 420L 0, 530S -5, 700S 0",
    bep: "301L 1, 335O .5, 378L .5, 455O 1.16, 590S .94, 700S 1", nay: "385L 0, 490O -1.7, 600F 0, 660O -.35, 720F 0",
  }),
};
