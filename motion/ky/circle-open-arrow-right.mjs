import { spec } from "./_dung.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
// Chốt ngang không nghiêng, chỉ vòng khoá xoay: khác down-right (bánh lăn cuốn tên theo).
export const H = hinhVong(0);
const DUR = 940;
export default {
  y: "Mũi tên là chốt cửa: kéo lùi ra, đóng sầm vào ổ làm vòng giật, vòng khoá vặn phắt ngược một phần tư vòng che kín lối ra rồi khựng lại, vặn trả về, chốt bật ra",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "170S -2.8, 205L -2.8, 300F 3.25, 385O 2.4, 600L 2.4, 725G -.7, 850G 0", duoi: "170S -.7, 205L -.7, 300F 3.8, 350O 4.4, 625L 4.4, 735G -.6, 850G 0",
    g1: "110S 18, 690L 18, 780G 0", g2: "150S 28, 690L 28, 830G 24.44", ranh: "205L 0, 300F 3.4, 595L 3.4, 650G 0",
    di: "170S -.4, 205L -.4, 295F -.3, 340O 1.15, 420G 0", xoay: "335L 0, 480S -97, 515S -90, 520L -90, 645S 0",
    cup: "205L 0, 290F 7, 590L 7, 725G -3, 850G 0",
  }), { tron: true }),
  ve: veVongTen(H, "M2.333 12c0-5.339 4.328-9.667 9.667-9.667S21.667 6.661 21.667 12 17.339 21.667 12 21.667A9.67 9.67 0 0 1 3.197 16", "M12 1.3333C6.456 1.3333 1.8907 5.5853 1.384 11h12.5347L11.292 8.3733c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l4.3333 4.3333c.3907.3907.3907 1.024 0 1.4147l-4.3333 4.3333c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933c-.3907-.3907-.3907-1.024 0-1.4147l2.6267-2.6267H1.384c.5067 5.4147 5.072 9.6667 10.616 9.6667 5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333", true),
};
