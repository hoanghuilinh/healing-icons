import goc, { dao } from "../ky/conversion.mjs";
export default {
  y: "Hai nét là hai lưỡi dao bấm: cùng rụt lùi về phía đuôi, ngạnh gập sát thân, rồi phóng ngược chiều nhau, hai mũi lướt qua mặt nhau thì hai ngạnh bật tách ra, cả hai lưỡi trượt tuột hẳn qua nhau rồi khựng lại và trượt về khớp như cũ",
  spec: dao(960, {
    mui: "180S -10.6, 220L -10.6, 410S 4.3, 465L 4.3, 690S -.9, 860S 0", duoi: "180S -2.6, 220L -2.6, 410S 4.6, 465L 4.6, 690S -.9, 860S 0",
    bat: "180S -17, 220L -17, 275L -17, 385O 22, 465L 17, 690S -7, 860S 0", gian: "180S -.5, 220L -.5, 275L -.5, 385O 1.9, 465L 1.6, 690S -.2, 860S 0",
  }),
  ve: goc.ve,
};
