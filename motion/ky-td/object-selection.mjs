import { keoGoc } from "../ky/object-selection.mjs";
const ca = (m) => ({ tx: m, ty: m });
export default {
  y: "Nắm góc mà thúc: tay nắm ở góc nhích ra lấy đà rồi lao chéo vào trong, hai đường xếch lại và ngắn đi, lôi hai tay nắm kia ngả theo, góc húc khung đứt văng hẳn ra ngoài góc dưới phải, rồi góc bật ngược ra xa kéo hai đường căng dài, khung đứt trôi về, tất cả khớp lại",
  ...keoGoc(1000, {
    a: ca("140S -1.4, 175L -1.4, 365G 4.6, 420L 4.5, 590S -2.6, 640L -2.6, 800S .4, 930S 0"),
    b: { tx: "190L 0, 375S -.3, 430L -.3, 610S 1.1, 660L 1.1, 820S -.2, 940S 0", ty: "190L 0, 375S .7, 430L .7, 610S -1.3, 660L -1.3, 820S .2, 940S 0" },
    c: { ty: "190L 0, 375S -.3, 430L -.3, 610S 1.1, 660L 1.1, 820S -.2, 940S 0", tx: "190L 0, 375S .7, 430L .7, 610S -1.3, 660L -1.3, 820S .2, 940S 0" },
    k1: ca("295L 0, 385O 2.4, 430L 2.3, 590S .8, 780S -.4, 930S 0"),
    k2: { tx: "285L 0, 410O 3.9, 440L 3.8, 595S 1.2, 790S -.3, 935S 0", ty: "285L 0, 400O 2.5, 440L 2.4, 595S .7, 790S -.5, 935S 0" },
    k3: { ty: "285L 0, 410O 3.9, 440L 3.8, 595S 1.2, 790S -.3, 935S 0", tx: "285L 0, 400O 2.5, 440L 2.4, 595S .7, 790S -.5, 935S 0" },
    k4: ca("292L 0, 420O 4.1, 445L 4, 600S 1.3, 800S -.3, 940S 0"),
  }),
};
