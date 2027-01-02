import { conLan, veLan } from "../ky/divider-y-dotted.mjs";
export default {
  y: "Ray con lăn trượt quá đà: khối trên lao sang phải trên hàng chấm lăn, vọt quá con lăn cuối nên chúi mũi chênh vênh như tấm ván sắp rơi, khối dưới lùi sang trái giữ thăng bằng, rồi con lăn kéo phắt nó trở về nằm phẳng",
  spec: conLan(1000, {
    tren: { tx: "8S -1.8, 9L -1.8, 21S 5.6, 31L 5.6, 43S -.7, 53S 0", ty: "8S 1, 17L 1, 24S -.2, 30L -.2, 39S .3, 50S 0", r: "15L 0, 24S 10, 27S 7.5, 30S 9.5, 40S -1.5, 50S 0" },
    duoi: { tx: "8S 1.4, 9L 1.4, 21S -3.4, 31L -3.4, 43S .5, 53S 0", ty: "8S -1, 31L -1, 42S .4, 51S 0" },
    lan: "8S -.5, 9L -.5, 22S 4.1667, 31L 4.1667, 43S -.3, 52S 0", ra: 14, vao: 35,
  }),
  ve: veLan,
};
