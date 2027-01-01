import { spec } from "./_dung.mjs";
import { hinhVong, vongTen, veVongTen } from "./circle-open-arrow-down-left.mjs";
// Đuôi không rời vòng: thân tên căng dài như que chống trong quả bóng.
export const H = hinhVong(-90);
const DUR = 920;
export default {
  y: "Mũi tên thụp xuống làm vòng lún bẹt như bong bóng nước, rồi đội thẳng vào nóc, thân tên căng dài, vòng bị kéo cao vống lên, khe dưới toác rộng, rồi nóc bật xẹp xuống đẩy tên về, vòng nhún tròn lại",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "180S -2.6, 215L -2.6, 325F 3.1, 400O 4.2, 450L 4.2, 580S -1.3, 760G .2, 860G 0", duoi: "0L 0, 920L 0",
    di: "180S -.35, 215L -.35, 310F -.4, 400O 0, 450L 0, 570S -.6, 720G 0", doc: "180S .92, 215L .92, 310F .98, 400O 1.1, 450L 1.1, 575S .93, 710S 1.025, 840G 1", be: "180S 1.06, 215L 1.06, 310F 1, 400O .92, 450L .92, 575S 1.06, 710S .985, 840G 1",
    g2: "180S 20, 225L 20, 400O 36, 450L 36, 575S 19, 720G 24.44", cup: "215L 0, 300F 6, 400O -8, 450L -8, 580S 4, 740G 0",
  }), { tron: true }),
  ve: veVongTen(H, "M12 21.667c-5.339 0-9.667-4.328-9.667-9.667S6.661 2.333 12 2.333 21.667 6.661 21.667 12A9.67 9.67 0 0 1 16 20.803", "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12c0 5.544 4.2533 10.1093 9.6667 10.616V10.0813L8.3733 12.708c-.3907.3907-1.024.3907-1.4147 0s-.3907-1.024 0-1.4147L11.2919 6.96c.3907-.3907 1.024-.3907 1.4147 0l4.3333 4.3333c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-2.6267-2.6267V22.616c5.4133-.5067 9.6667-5.072 9.6667-10.616 0-5.8813-4.7853-10.6667-10.6667-10.6667Z"),
};
