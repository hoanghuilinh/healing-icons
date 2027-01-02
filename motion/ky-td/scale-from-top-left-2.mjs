import { danhChuong } from "../ky/scale-from-top-left-2.mjs";
export default {
  y: "Chuông treo: ô móc ở góc trên trái co lên lấy đà, rồi phình nặng xuống phía dưới phải, văng vọt lên đập đầu khung bên trên làm khung bật hẳn sang phải, văng ngược lại đập đầu khung bên trái làm khung bật xuống dưới, rồi thu về góc, đu thêm một nhịp nhỏ rồi yên",
  ...danhChuong(1060, {
    ngang: "150S -1.4, 180L -1.4, 370G 5.2, 630L 5.2, 810S -.5, 950S 0", doc: "150S -1.4, 180L -1.4, 370G 5.2, 630L 5.2, 810S -.5, 950S 0", nac: 0.45,
    lac: "150S 6, 180L 6, 375S -21, 405L -21, 590S 20, 620L 20, 810S -6, 960S 0",
    rutTren: "220L 0, 350S 3.3, 640L 3.3, 830S -.3, 960S 0", rutTrai: "220L 0, 350S 3.3, 640L 3.3, 830S -.3, 960S 0",
    khung: { tx: "238L 0, 378S 5.2, 430L 5.2, 560S 2.2, 640L 2.2, 830S -.4, 960S 0", ty: "238L 0, 360S 2.2, 492L 2.2, 600S 5.2, 660L 5.2, 850S -.4, 970S 0" },
  }),
};
