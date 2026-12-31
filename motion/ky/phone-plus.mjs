import { spec, net } from "./_dung.mjs";
import { veNghe, hichNghe } from "./phone-check.mjs";
const CONG = "M17.6667 3V9.6667M21 6.3333H14.3333";
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật to ra một phần tư vòng, hích đầu ống nghe bật ra lắc một cái quanh đầu nói rồi nằm yên",
  spec: spec(860, {
    cong: { o: "17.6667 6.3333", deu: 90, r: "140O -24, 170G -24, 390S 96, 440G 97, 600G 88.5, 740G 90", s: "140O .84, 170G .84, 300S .95, 410G 1.18, 450G 1.18, 610G .97, 750G 1", ty: "170G 0, 400G -.2667, 460G -.2667, 610G 0" },
    nghe: hichNghe(290),
  }, { tron: true }),
  ve: veNghe((c) => net("cong", CONG, c)),
};
