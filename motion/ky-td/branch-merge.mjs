import goc, { nhap } from "../ky/branch-merge.mjs";
export default {
  y: "Nhánh con lùi hẳn ra ngoài, mũi tên chính rụt lại nhường làn, nhánh lao xuống nhập trọn vào dòng chính, cả dòng bị hích trượt tới và mũi tên phóng dài ra ngoài, nhánh rút về chỗ",
  spec: nhap(1040, {
    truon: "210S -3.2, 250L -3.2, 490S 8.6, 550L 8.6, 840S -.7, 1000G 0", duoi: "210S -4.6, 262L -4.6, 510S 3.2, 550L 3.2, 840S -.6, 1000G 0",
    mui: "210S -1.7, 365L -1.7, 590S 2, 670L 2, 860S -.4, 1000G 0",
    than: { tx: "375L 0, 600S 1.5, 675L 1.5, 865S -.3, 1000G 0" },
  }),
  ve: goc.ve,
};
