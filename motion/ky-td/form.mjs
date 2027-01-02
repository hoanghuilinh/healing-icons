import { dienDong } from "../ky/form.mjs";
export default {
  y: "Gõ tràn dòng: chữ dài quá nên ô trên vừa mở cao vừa bị đẩy dài tuột ra ngoài bên phải, hết dòng thì giật phắt về đầu dòng như cần máy chữ làm cả biểu mẫu xô sang trái, ô dưới bật mở cao đón dòng mới, rồi cả hai về cỡ cũ",
  ...dienDong(1000, {
    a: { x1: "4S -.5, 14S 5.9, 21L 5.9, 30S 0", y0: "4S .5, 13S -.9, 21L -.9, 31S -1.3, 40L -1.3, 50S 0", y1: "4S -.5, 13S 2.8, 21L 2.8, 31S -2.9, 40L -2.9, 49S .3, 56S 0" },
    b: { y0: "4S -.3, 13S 2.7, 21L 2.7, 31S -3.1, 40L -3.1, 49S .3, 56S 0", y1: "4S 0, 13S 2.2, 21L 2.2, 31S 3.4, 40L 3.4, 49S -.3, 56S 0" },
    nhan: "4S .2, 13S -.9, 21L -.9, 31S -1.1, 40L -1.1, 49S .1, 56S 0", dai: "4L 0, 16S 4.7, 21L 4.7, 28F 0",
  }, { o: "12 21.3333", tx: "5S 0, 21L 0, 29F -3.3, 34L -3.1, 44S .5, 52S 0", k: "16S 0, 21L 0, 27F -7, 32S 7, 39S -2, 46S 0" }),
};
