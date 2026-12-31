import { spec } from "./_td.mjs";
import goc from "../ky/magic-wand-sparkle.mjs";
export default {
  y: "Đũa phép ngửa hẳn ra sau rồi vung một vòng cung rộng quanh cán, ngôi sao đầu đũa vẩy theo trễ, quét qua đâu thì đốm sáng ở đó bị cuốn theo rồi bùng to, đốm cuối bị gạt ra góc rồi nở bung khi đũa thu về",
  spec: spec(980, {
    dua: { o: "3.3333 20.6667", r: "175O -15, 210L -15, 390S 21, 430L 21, 640G -2, 830G 0" },
    sao: { o: "13 11", up: "dua", r: "175O 12, 210L 12, 330S -20, 450S 3, 480L 3, 660G -4, 850G 0" },
    dom1: { o: "3.8333 6.7973", s: "165O .58, 225L .58, 405S 1.45, 610G .93, 780G 1", r: "165O -35, 225L -35, 420S 18, 620G -5, 780G 0", tx: "165O -.8, 235L -.8, 355S 1.9, 440L 1.9, 640G 0", ty: "165O .8, 235L .8, 355S 2.1, 440L 2.1, 640G 0" },
    dom2: { o: "7.6667 2.3333", s: "150O .62, 280L .62, 455S 1.6, 660G .9, 810G 1", tx: "150O -1.6, 260L -1.6, 400S .8, 500L .8, 760G 0", ty: "150O -.6, 260L -.6, 400S -.3, 500L -.3, 720G 0" },
    dom3: { o: "19.3333 17.952", deu: 90, s: "200L 1, 340F .4, 460L .4, 640S 1.25, 800G .97, 920G 1", r: "200L 0, 350F -40, 450L -40, 660S 95, 820G 90", tx: "200L 0, 340F 2.7, 440L 2.7, 540S .8, 820G 0", ty: "200L 0, 340F 3.3, 440L 3.3, 540S .9, 820G 0" },
  }),
  ve: goc.ve,
};
