import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nhan3, nhanTheo, veNhan } from "./label-3-check.mjs";
const H = nhan3(4.3333), YEN = "M4.3333 11.6667L4.3333 7.6667C4.3333 6.1933 5.5267 5 7 5L16.6973 5C17.1 5 17.48 5.1813 17.7333 5.4947L23 12L17.7333 18.5053C17.48 18.8187 17.1 19 16.6973 19L11.6667 19", CONG = "M4.3333 15.6667L4.3333 22.3333M7.6667 19L1 19";
/** Dấu cộng xoay hất đuôi nhãn lên, bản trong khung và bản tự do dùng chung. */
export const hatDuoi = (dur, quay, nhan, cong) => nhanTheo(dur, H, { quay, nhan, bp: { cong: { o: "4.3333 19", deu: 90, ...cong } }, dau: [["cong", CONG]], nghi: [[11.6667, 19], [4.3333, 11.6667]] });
const DUR = 860;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ làm đuôi tấm nhãn trĩu xuống, rồi bật to xoay một phần tư vòng hất đuôi nhãn tung lên, nhãn chúi mũi xuống quanh đầu nhọn, đuôi rơi lại quá một chút rồi nằm ngang yên",
  spec: spec(DUR, hatDuoi(DUR, "22 12",
    { r: "140O -2, 210L -2, 375O 10, 430L 10, 590G -2.4, 710G .8, 810G 0", tx: "2L -.1, 140O -.15, 210L -.15, 375O -.5, 430L -.5, 590G -.15, 710G -.1, 857L -.1, 858L 0", ty: "210L 0, 375O .9, 430L .9, 590G 0" },
    { r: "140O -32, 185L -32, 405S 98, 570G 88, 710G 90", s: "140O .84, 185L .84, 380O 1.12, 440L 1.12, 580G .95, 720G 1", tx: `2L .16, 140O .2, 185L .2, 380O .72, 440L .72, 580G .16, ${DUR - 3}L .16, ${DUR - 2}L 0`, ty: "185L 0, 380O -.5, 440L -.5, 580G 0" },
  ), { tron: true }),
  ve: veNhan(H, { yen: YEN, ho: () => netDen("cong", CONG, 6) }, (c) => net("cong", CONG, c)),
};
