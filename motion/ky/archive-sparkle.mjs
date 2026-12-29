import { spec, mang } from "./_dung.mjs";
import { nap, hop, than, ghep } from "./archive-bookmark.mjs";
const DOM = "M16.4873 3.5381L14.5928 2.9072L13.9615 1.0127C13.8594.707 13.5728.5 13.2501.5C12.9274.5 12.6407.707 12.5387 1.0127L11.9074 2.9072L10.0129 3.5381C9.7067 3.6406 9.5002 3.9268 9.5002 4.25C9.5002 4.5732 9.7067 4.8594 10.0129 4.9619L11.9074 5.5928L12.5387 7.4873C12.6408 7.793 12.9274 8 13.2501 8C13.5728 8 13.8595 7.793 13.9615 7.4873L14.5928 5.5928L16.4873 4.9619C16.7935 4.8594 17 4.5732 17 4.25C17 3.9268 16.7935 3.6406 16.4873 3.5381Z";
const HO = `<path data-part="dom" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" d="${DOM}"/>`;
export default {
  y: "Đốm sáng thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng trên miệng hộp, khay lún, nắp bị hất hé ra rồi khép lại",
  spec: spec(880, {
    dom: { o: "13.25 4.25", deu: 90, r: "165O -20, 190G -20, 430S 97, 590G 88.5, 740G 90", s: "165O .5, 200G .5, 335F 1, 425O 1.24, 470G 1.24, 630G .93, 780G 1", tx: "170G 0, 425G -.45, 470G -.45, 630G 0", ty: "170G 0, 335G .6, 425O 1.35, 470G 1.35, 630G -.1, 780G 0" },
    ...hop(335, { lun: 1.3 }),
  }, { tron: true }),
  ve: ghep(than(nap(7.6519), HO), (c) => mang("dom", DOM, c)),
};
