import goc, { chuyen } from "../ky/arrows-transaction.mjs";
export default {
  y: "Tên trên vểnh đầu lên rồi vung cả mình quật đồng xu văng ngang sang phải như cây vợt, tên dưới đón bóng bị hất ngửa ra, gượng lại quật trả, xu văng về trái làm tên trên ngửa bật rồi lăn về giữa",
  spec: chuyen(1000,
    { mui: "145S 1.8, 170L 1.8, 335S -1.8, 355L -1.8, 555S 0, 660O 3, 695L 3, 940G 0", duoi: "145S 1, 170L 1, 335S -1.8, 355L -1.8, 555S 0, 660O 1.4, 695L 1.4, 940G 0", xoe: "145S 5, 170L 5, 335S -6, 355L -6, 555S 0, 660O 12, 695L 12, 940G 0" },
    { mui: "270L 0, 405O 3, 445L 3, 635S -1.8, 675L -1.8, 880G .3, 970G 0", duoi: "270L 0, 405O 1.4, 445L 1.4, 635S -1.8, 675L -1.8, 880G .3, 970G 0", xoe: "270L 0, 405O 12, 445L 12, 635S -6, 675L -6, 880G 1, 970G 0" },
    { tx: "225L 0, 405S 5, 450L 5, 640S -5, 670L -5, 890G .4, 980G 0", ty: "225L 0, 405S -0.5, 450L -0.5, 640S 0.5, 670L 0.5, 890G 0" },
    { tren: "145S 12.9, 170L 12.9, 335S -12.5, 355L -12.5, 555S 0, 660O 12.9, 695L 12.9, 940G 0", duoi: "270L 0, 405O 12.9, 445L 12.9, 635S -12.5, 675L -12.5, 880G 1, 970G 0" }),
  ve: goc.ve,
};
