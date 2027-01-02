import { ngoi, VE } from "../ky/circle-half-dotted-check.mjs";
// Lúc nổ, chấm càng ở giữa bay càng xa, hai chấm sát nửa vòng liền chỉ nhích ra.
const XA = [1.1, 2.7, 3.9, 4.5, 3.9, 2.7, 1.1];
export default {
  y: "Châm ngòi pháo: lửa chạy từ chấm dưới lên chấm trên, mỗi chấm thụt vào như bị nuốt, tới đỉnh thì nổ tung, cả bảy chấm cùng bắn toé ra ngoài khung bên trái, nửa vòng liền giật lùi sang phải, cả vòng lẫn dấu tích bị hất nẩy lên rồi rơi xuống đứng vững, các chấm bị hút về vòng",
  spec: ngoi(1000, {
    ra: (i) => `${1 + 2.5 * i}L 0, ${7 + 2.5 * i}S -1.5, 24L -1.5, 33O ${XA[i]}, 35L ${XA[i]}, 50S -.3, 57S 0`,
    nen: "11S .84, 24L .84, 32O 1",
    cung: { tx: "14L 0, 22S -.6, 24L -.6, 31O 1.3, 35L 1.3, 47S -.3, 55S 0", ty: "24L 0, 32O -1.5, 35L -1.5, 44F .5, 46L .5, 54S 0" },
    tich: { r: "12S 32, 24L 32, 35S -15, 37L -15, 47S 6, 56S 0", tx: "12S -1.4, 24L -1.4, 34S 0, 47S 0", ty: "12S .5, 24L .5, 33O -3.2, 36L -3.2, 45F .9, 47L .9, 55S 0" },
  }),
  ve: VE,
};
