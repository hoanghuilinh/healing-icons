import { spec } from "./_td.mjs";
import goc, { songTru } from "../ky/database-check.mjs";
const DUR = 960;
/** Sóng của bản tự do: tầng càng cao nhấc càng nhiều, trụ giãn ra như đàn xếp rồi sập khít lại. Dùng thay `cao`, `len`, `roi`, `qua` mặc định của songTru. */
export const GIAN = { cao: [2, 3.6, 5], tre: 25, len: 135, giu: 25, roi: 130, qua: 1, lang: 150 };
export default {
  y: "Dấu thụt xuống rút ngắn nét tích, bật vọt ra ngoài góc vẽ vụt nét tích, hích trụ giãn tung như đàn xếp: vành dưới, vành giữa rồi mặt đĩa bay lên mỗi tầng một cao hơn, rồi sập khít xuống lần lượt",
  // Dấu dạt ra trước, chỉ bốc lên cùng nhịp với mặt đĩa để không đâm vào thành phải của trụ ngay trên đầu.
  spec: spec(DUR, {
    dau: { o: "18.6667 18.6667", s: "155O .8, 185L .8, 375O 1.16, 435L 1.16, 565G .94, 760G 1", r: "155O -28, 185L -28, 375O 16, 435L 16, 565G -4, 760G 0", tx: "155O .3, 185L .3, 375O 1.8, 435L 1.8, 565G -.2, 760G 0", ty: "155O 1, 185L 1, 430S -2.6, 435L -2.6, 565F .4, 760G 0" },
    tich: { o: "18.6667 18.6667", up: "dau", d: "155O .24, 200L .24, 400G 0" },
    ...songTru(DUR, 220, GIAN),
  }, { tron: true }),
  ve: goc.ve,
};
