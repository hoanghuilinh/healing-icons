import { PHIA, keoKhoang } from "../ky/layout-footer.mjs";
export default {
  y: "Ngăn kéo kẹt ray: khoang đáy bị ấn vào, giật mạnh tuột bên phải ra trước, bên trái bật theo, ngăn thòng hẳn xuống dưới lắc một cái, rồi bị đẩy sập lên, cả tủ nẩy bổng khỏi chỗ rồi rơi xuống đứng yên",
  ...keoKhoang(1000, PHIA.duoi, {
    di: "135S -.6, 350O 3.8, 440S 4.2, 460L 4.2, 595F -3.6, 665L -3.6, 810F .35, 920S 0",
    vo: "135S .5, 320O -2.2, 595L -2.2, 640O -3.4, 665L -3.4, 810F .35, 920S 0",
    r: "135L 0, 235O 8, 350S -3.5, 440S 1, 510S 0",
  }),
};
