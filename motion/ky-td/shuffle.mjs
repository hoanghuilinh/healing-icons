import { traoBai, veTrao } from "../ky/shuffle.mjs";
const B = traoBai(1050, {
  a: { cao: "183.333L 0, 316.667S 1, 633.333L 1, 650L 0", chay: "533.333L 0, 633.333S 14.4, 650L 14.4, 750O 0", x: "116.667S -1.6, 166.667L -1.6, 400S 4.4, 433.333L 4.4, 566.667S -2.4, 583.333L -2.4, 683.333S .6, 800S .3, 950S 0" },
  b: { chay: "100L 0, 216.667S 14.4, 250L 14.4, 350O 0", cao: "233.333L 0, 250L 1, 583.333L 1, 700S -.06, 766.667L -.06, 900S 0", khe: "233.333L 0, 250L 1, 616.667L 1, 683.333S -.25, 766.667L -.25, 900S 0", x: "116.667S -1.6, 166.667L -1.6, 250S 1, 400S -4.4, 433.333L -4.4, 566.667S 4.2, 583.333L 4.2, 683.333S .6, 816.667S -.4, 950S 0" },
});
export default {
  y: "Xào bài: hai đường gỡ chéo duỗi thẳng song song, trượt ngược chiều nhau ra hẳn hai phía rồi lướt qua nhau sang phía kia như hai nửa cỗ bài, rồi hai đuôi đổi chỗ quật chéo lại",
  spec: B.spec, ve: veTrao(B),
};
