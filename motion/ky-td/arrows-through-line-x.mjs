import goc, { giang } from "../ky/arrows-through-line-x.mjs";
export default {
  y: "Mũi tên hai đầu bị giằng co qua khe vạch: mũi phải kéo cả thân trượt hẳn sang làm hai nửa vạch ngả theo, mũi trái giật phắt trở lại, thân tuột qua khe lôi hai nửa vạch lật sang trái, rồi buông cho về giữa",
  spec: giang(960, {
    phai: { mui: "200S 3.6, 250L 3.6, 450G -4, 500L -4, 690G .9, 840G -.15, 930G 0", xoe: "200S 7, 250L 7, 350G -12, 450G 8, 500L 8, 690G -4, 840G 0" },
    trai: { mui: "200S -2.9, 235L -2.9, 420G 4.3, 500L 4.3, 680G -1.1, 840G .15, 930G 0", xoe: "200S -7, 235L -7, 330G 11, 420G -8, 500L -8, 680G 4, 840G 0" },
    tren: "70L 0, 220S 11, 250L 11, 430G -16, 515L -16, 720G 5, 860G 0",
    duoi: "70L 0, 230S 15, 260L 15, 440G -24, 525L -24, 730G 8, 870G 0",
  }),
  ve: goc.ve,
};
