import { spec, AN } from "./_dung.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { khung } from "./file.mjs";
import { nhe } from "./download-2.mjs";
import { veHopVach } from "./layout-bottom.mjs";
// Cột thuỷ ngân: nét vẽ từ đáy lên, dài ngắn bằng `d`; đoạn h2h-2h-2 nằm ở phần không bao giờ vẽ tới, chỉ nới khung bao cho nét đứng còn khử răng cưa.
const CAO = 11, DAI = CAO + 6;
/** cot: mốc chiều cao cột (nghỉ là 8.6667, cao nhất 9.95 để còn cách trần 0,7). */
export const nhietKe = (dur, { hop, cot }) => {
  const C = doc("tx", cot, dur), op = yenDong(dur);
  return spec(dur, { hop, cyen: { o: "6.3333 16.3333", up: "hop", op: op.yen }, ...nhe({ cot: { ...khung(dur, "6.3333 16.3333", "hop", (t) => ({ d: (1 - C(t) / DAI) / 1.01 })), op: op.dong } }) }, { tron: true });
};
export default {
  y: "Vẩy nhiệt kế: hộp được nhấc bên trái lên, vẩy mạnh xuống hai nhát quanh mép phải, cột thuỷ ngân tụt xuống đáy từng nấc, rồi dâng vọt lên quá đầu và hạ về đúng vạch",
  spec: nhietKe(940, {
    hop: { o: "21.6667 12", r: "130S 3.8, 205F -8.5, 290S 2.5, 360F -6.5, 400L -6.5, 590S 1, 740S 0" },
    cot: "0L 8.6667, 130S 9.3, 185L 9.3, 255F 5.2, 320L 5.2, 400F 3.4, 430L 3.4, 590O 9.9, 640L 9.9, 800S 8.6667",
  }),
  ve: veHopVach((v) => v("cyen", "M6.3333 16.3333V7.6667") + v("cot", `M6.3333 16.3333V${+(16.3333 - CAO).toFixed(4)}h2h-2h-2`, AN)),
};
