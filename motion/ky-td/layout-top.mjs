import goc, { manh } from "../ky/layout-top.mjs";
export default {
  y: "Mành sáo lệch dây: dây trái tuột trước nên vạch đổ nghiêng, dây phải tuột theo, mành rơi sát đáy thì căng dây giật cả hộp trĩu xuống chao theo, rồi hai tay thay nhau rút dây, bên phải lên trước, bên trái vượt theo, tới nóc thì hộp bị nhấc bổng lên rồi buông về chỗ",
  ...manh(1040, {
    tu: 380,
    trai: "130S -.6, 325S 9.4, 465L 9.4, 590G 2.4, 645L 2.4, 740O -.7, 900S 0",
    phai: "145S -.6, 362S 9.4, 390L 9.4, 515G 5.6, 560L 5.6, 675G -.9, 715L -.9, 900S 0",
    hop: { ty: "325L 0, 430O 3.2, 475L 3.1, 610S .5, 660L .3, 775O -3.1, 800L -3.1, 950S 0", r: "325L 0, 385O -3.5, 490S 2.5, 620S -2.5, 750S 1, 880S 0" },
  }),
  ve: goc.ve,
};
