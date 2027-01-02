import { leLuoi } from "../ky/menu-left-2.mjs";
const { spec, ve } = leLuoi(1020, {
  tren: { ty: "125S 1.5, 335O -5.4, 570L -5.4, 715F 1.3, 860S -.4, 985S 0", r: "125L 0, 335O -4, 570L -4, 715F 0" },
  duoi: { ty: "125S -1.5, 335O 5.4, 570L 5.4, 715F -1.3, 860S .4, 985S 0", r: "125L 0, 335O 4, 570L 4, 715F 0" },
  dai: "130S -3.4, 345S 12.8, 535L 12.8, 690S -1.8, 850S .4, 985S 0",
  cong: "190L 0, 345S -4.4, 505S 4.4, 650S 0",
}, [0.6, 0.4]);
export default {
  y: "Lè lưỡi trêu: hai môi mím lại, lưỡi thụt vào, rồi môi há toác ra khỏi khung, lưỡi thè dài quá mép phải, chóp lưỡi vẩy vổng lên rồi vẩy rủ xuống, thụt phắt về và hai môi chụm lại theo",
  spec, ve,
};
