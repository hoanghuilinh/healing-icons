import goc, { thang } from "../ky/arrows-through-line-y.mjs";
export default {
  y: "Tên hai đầu thụp sâu như cái kích bị ép, mũi trên phóng vọt lên trước lôi hai nửa vạch ngửa theo, mũi dưới mới đạp mạnh xuống, hai nửa vạch văng hẳn ra hai bên như cửa thang máy rồi khép sập lại",
  spec: thang(980, {
    tren: { mui: "180S -2.8, 205L -2.8, 375G 4.3, 520L 4.3, 700G -.8, 850G .15, 950G 0", xoe: "180S 7, 205L 7, 375G -8, 520L -8, 700G 6, 850G 0" },
    duoi: { mui: "180S -2.8, 300L -2.3, 465G 4.3, 530L 4.3, 715G -.8, 855G .15, 950G 0", xoe: "180S 7, 300L 7, 465G -8, 530L -8, 715G 6, 855G 0" },
  }, {
    trai: { mui: "190S -.3, 260L -.3, 500G -7, 565L -7, 735G -.3, 950G 0", duoi: "190S 1.5, 260L 1.5, 500G -4, 565L -4, 735G 1, 860G -.15, 950G 0", r: "255L 0, 400S 12, 520S -5, 565L -5, 735G 2, 860G 0" },
    phai: { mui: "190S 1.1, 260L 1.1, 500G -4.6, 565L -4.6, 735G 1, 860G -.15, 950G 0", duoi: "190S 1.5, 260L 1.5, 500G -4, 565L -4, 735G 1, 860G -.15, 950G 0", r: "255L 0, 400S -12, 520S 5, 565L 5, 735G -2, 860G 0" },
  }),
  ve: goc.ve,
};
