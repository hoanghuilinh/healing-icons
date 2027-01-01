import { phimBam } from "../ky/keys-left-right.mjs";
export default {
  y: "Cụm phím như miếng bập bênh, bấm hai lần: bấm phím trái thì nó lún nhỏ lại, phím phải nhô to vươn ra ngoài, hai phím mờ ngả mạnh về bên trái; rồi bấm mạnh hơn phím phải thì tất cả lật ngược sang phải, sau cùng bập bênh về thăng bằng",
  ...phimBam(960, {
    a: "45L 0, 195S .75, 260L .75, 430S -1.2, 540L -1.2, 710S .4, 860G 0", b: "95L 0, 205S -.85, 260L -.85, 415S .95, 530L .95, 710S -.4, 860G 0",
    da: "200S -.3, 260L -.3, 430S 1.1, 540L 1.1, 710S 0", db: "95L 0, 205S .8, 260L .8, 430S -.3, 540L -.3, 710S .2, 860G 0",
    nga: "60G -3, 200S 15, 265L 15, 425S -20, 540L -20, 710S 6, 860G 0", vao: "200S -.7, 265L -.7, 430S -1, 540L -1, 710S -.2, 860G 0",
  }),
};
