import { spec } from "./_td.mjs";
import goc, { domTim } from "../ky/heart-2-sparkle.mjs";
const DUR = 1000;
export default {
  y: "Các đốm thu nhỏ lấy đà, đốm trong múi trái loé thì tim đập ngả hẳn sang trái, chấm bên phải loé thì tim đập ngả sang phải, đốm lớn bùng xoay bật ra góc thì cả quả tim đập phồng to một nhịp rồi yên",
  spec: spec(DUR, domTim(DUR,
    { sx: "115O .94, 150L .94, 255O 1.06, 335G .97, 420O 1.06, 500G .92, 615O 1.16, 780G .965, 900G 1", sy: "115O .92, 150L .92, 255O 1.09, 335G .95, 420O 1.09, 500G .89, 615O 1.2, 780G .955, 900G 1", r: "115O 3, 150L 3, 255O -9, 330L -9, 420G 9, 495L 9, 615O 0, 780G -1.2, 900G 0" },
    {
      nho: { s: "115O .55, 150L .55, 260O 1.35, 310L 1.35, 450G .9, 590G 1", r: "115O -30, 150L -30, 300G 10, 450G 0", tx: "150L 0, 260O .35, 310L .35, 450G 0", ty: "150L 0, 260O .6, 310L .6, 450G 0" },
      cham: { s: "115O .6, 320L .6, 420O 1.7, 475L 1.7, 610G .88, 740G 1" },
      lon: { s: "165O .64, 480L .64, 615O 1.3, 660L 1.3, 810G .92, 930G 1", r: "165O -25, 480L -25, 650S 98, 810G 88.5, 930G 90", tx: "165O -.8, 480L -.8, 615O 2.6, 665L 2.6, 815G 0", ty: "165O -.5, 480L -.5, 615O 2.4, 665L 2.4, 815G 0" },
    },
  ), { tron: true }),
  ve: goc.ve,
};
