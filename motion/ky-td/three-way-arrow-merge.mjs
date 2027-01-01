import goc, { don } from "../ky/three-way-arrow-merge.mjs";
export default {
  y: "Ba chân cùng xô một thân: chân trái choãi ra rồi chạy dồn vào, xô cả hình ngả nhào sang phải, chân phải dồn vào xô trả ngả sang trái, rồi chân giữa thúc mạnh từ dưới lên, thân bật đứng thẳng phóng mũi vọt khỏi khung, xong ba chân duỗi ra chạm đất về chỗ",
  spec: don(1000, {
    trai: "145S -2.1, 170L -2.1, 325G 5.3, 630L 5.3, 890S -.4, 975S 0", phai: "165S -2.1, 280L -2.1, 430G 5.3, 630L 5.3, 900S -.4, 980S 0",
    chao: { r: "180L 0, 325S 14, 430S -13, 560S 0, 660S 2, 790S 0", tx: "180L 0, 325S 1.2, 430S -1.2, 560S 0", ty: "400L 0, 560S -2.2, 640L -2.2, 860S .3, 960S 0" },
  }, { mui: "145S -1.6, 220L -1.6, 385S -1, 550G 2.5, 640L 2.5, 880S -.4, 975S 0", duoi: "155S -1.5, 385L -1.5, 535G 6.4, 630L 6.4, 900S -.3, 980S 0", cup: "385L 0, 490S 11, 580S -7, 780S 0" }),
  ve: goc.ve,
};
