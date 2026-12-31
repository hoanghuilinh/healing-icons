import { spec } from "./_td.mjs";
import goc, { haiTo } from "../ky/files-2.mjs";
export default {
  y: "Hai tờ giấy nằm chéo rướn ra xa nhau lấy đà, rồi vừa tách cao thấp vừa trượt ngang ngược chiều qua mặt nhau, người nghiêng theo đà, chững lại ở hai góc đối diện, rồi lao về khép khít lại",
  spec: spec(1000, haiTo(1000,
    { tx: "140O -2.6, 420G 9.6, 480L 9.6, 680G -1.6, 850G 0", ty: "140O -.8, 290G -3, 420G -1.4, 480L -1.4, 580G -2.4, 680G .4, 850G 0", r: "140O -7, 300G 13, 420G 3, 480L 3, 580G -11, 690G 3, 850G 0" },
    { tx: "140O 2.6, 420G -9.6, 480L -9.6, 680G 1.6, 850G 0", ty: "140O .8, 290G 2.4, 420G 1.4, 480L 1.4, 580G 2, 680G -.4, 850G 0", r: "140O 7, 300G -13, 420G -3, 480L -3, 580G 11, 690G -3, 850G 0" }), { tron: true }),
  ve: goc.ve,
};
