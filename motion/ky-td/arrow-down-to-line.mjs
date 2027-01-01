import { spec } from "./_td.mjs";
import { HINH as GOC, TEN, tenManh, vachVong, veManh } from "../ky/arrow-down-to-line.mjs";
// Vạch võng sâu hơn nên chia nhiều khúc hơn.
const HINH = { ...GOC, vach: { ...GOC.vach, khuc: 8 } }, DUR = 1000;
export default {
  y: "Mũi tên ngả hẳn người ra sau, đuôi vươn cong khỏi khung như phi tiêu trên tay, phóng chéo xuống cắm phập vào vạch, vạch trũng xuống dưới khung, đuôi quật mạnh qua lại, rồi vạch bật căng hất mũi tên nhổm lên và cả hai đứng yên",
  spec: spec(DUR, {
    ...tenManh(DUR, HINH, {
      mui: "175S -1.8, 200L -1.8, 270F .9, 345S 5, 520L 5, 625S -.8, 710S -1, 860S .3, 950S 0", duoi: "175S -4.6, 205L -4.6, 275F .7, 335S 7, 410S 4.7, 520L 4.7, 625S -1, 710S -1.8, 860S .3, 950S 0",
      nghieng: "175S 21, 200L 21, 270S 11, 340S 14, 420S 8, 500S 11, 610S -4, 760S 3, 900S 0", uon: "175S -12, 265S 0, 340S 32, 420S -25, 500S 18, 580S -12, 660S 7, 760S -3, 880S 0", cup: "175S 8, 265L 8, 320O -7, 440S 0, 620L 0, 700S 6, 860S 0",
    }),
    ...vachVong(DUR, HINH.vach, { vong: "270L 0, 345S 3.9, 520L 3.9, 625S -1.5, 705S .9, 785S -.5, 870S 0", di: "520L 0, 625S -.4, 760S 0", lac: "270L 0, 345S -4, 425S 3, 505S -2, 620S 0" }),
  }, { tron: true }),
  ve: veManh(HINH, TEN),
};
