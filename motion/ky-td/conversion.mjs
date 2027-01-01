import goc, { dao } from "../ky/conversion.mjs";
export default {
  y: "Hai nét là hai lưỡi dao bấm: cùng rụt lùi về phía đuôi, ngạnh khép bớt, rồi phóng ngược chiều nhau, đúng lúc hai thân trượt ngang qua mặt nhau thì hai ngạnh bật xoè ra, hai lưỡi tách rộng và trượt tuột qua nhau rồi mới trượt về khớp như cũ",
  spec: dao(960, {
    mui: "170S -7, 210L -7, 405S 4.3, 465L 4.3, 690S -.9, 860S 0", duoi: "170S -2.4, 210L -2.4, 405S 4.6, 465L 4.6, 690S -.9, 860S 0",
    bat: "170S -10, 210L -10, 300L -10, 400O 21, 465L 17, 690S -7, 860S 0", gian: "170S -.5, 210L -.5, 300L -.5, 400O 1.9, 465L 1.6, 690S -.2, 860S 0",
  }),
  ve: goc.ve,
};
