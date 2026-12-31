import { spec } from "./_td.mjs";
import goc from "../ky/octagon-user.mjs";
export default {
  y: "Biển dừng lùi ngả ra sau rồi ập to tới trước, chao mạnh sang phải quanh cạnh đáy và khựng lại, người bên trong bị quán tính xô ngược sang trái, văng trả theo khi biển ngồi xuống rồi mới đứng thẳng",
  spec: spec(900, {
    vong: { o: "15 22", r: "125G -7, 140L -7, 300F 17, 385L 17, 565G -5, 700G 1.6, 820G 0", s: "125G .86, 140L .86, 300F 1.08, 385L 1.08, 565G 1", tx: "125G -.6, 140L -.6, 300F .4, 385L .4, 565G 0" },
    than: { o: "12 22", up: "vong", tx: "200L 0, 330O -2.1, 395L -2.1, 590G 1.4, 760G -.2, 870G 0", k: "200L 0, 330O 11, 395L 11, 590G -8, 760G 1.5, 870G 0" },
    dau: { o: "12 10.3333", up: "vong", tx: "200L 0, 340O -3.3, 405L -3.3, 610G 2.9, 780G -.5, 885G 0", ty: "200L 0, 340O 0, 405L 0, 500G 0, 610G 0, 780G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
