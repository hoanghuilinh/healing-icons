import { quatXep } from "../ky/menu-right.mjs";
const { spec, ve } = quatXep(1020, {
  tren: { ty: "45L 0, 325S 3.5, 650L 3.5, 860S -.3, 985S 0", r: "110S -4, 335S 21, 650L 21, 860S -2, 985S 0" },
  giua: { r: "0L 0" },
  duoi: { ty: "45L 0, 325S -3.5, 650L -3.5, 860S .3, 985S 0", r: "110S 5, 335S -25, 650L -25, 860S 3, 985S 0" },
  quat: { r: "265L 0, 420S 14, 595S -16, 760S 4, 920S 0" },
});
export default {
  y: "Quạt xếp: ba nan khép lại lấy đà, rồi chụm đầu phải về chốt và xoè rộng đầu trái thành cánh quạt, phẩy mạnh lên quá nóc khung, phẩy xuống một cái, rồi gập lại thành ba vạch ngang",
  spec, ve,
};
