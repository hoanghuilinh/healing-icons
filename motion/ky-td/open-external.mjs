import { boc } from "../ky/open-external.mjs";
export default {
  y: "Tờ trước là miếng dán đè trên tờ sau: mũi tên lùi lấy đà ép cả tờ dán xuống, rồi húc vào góc trên phải kéo góc ấy nhọn hoắt ra ngoài khung, góc dưới trái còn dính lôi tờ sau theo rồi bựt ra, tờ sau văng lùi, hai tờ hở toang, rồi tờ dán vỗ về chỗ",
  ...boc(1000, {
    a: "175S -1.5, 283.3L -1.5, 415O 4.9, 520S 4.3, 545L 4.3, 770G -.4, 920G 0", b: "175S -1.5, 289L -1.5, 435O 4.3, 545L 4.3, 770G -.4, 920G 0", c: "175S -1.5, 330L -1.5, 460O 4.3, 545L 4.3, 770G -.4, 920G 0",
    lui: "305L 0, 355S -1.1, 480O 1.8, 555L 1.7, 735S 0, 805O .7, 940S 0",
  }, {
    mui: "175S -3.9, 220L -3.9, 283.3F 0, 440O 8.1, 470L 8, 770G -.8, 920G 0", duoi: "175S -2.6, 225L -2.6, 310F .6, 445O 6.4, 485L 6.4, 780G -.6, 930G 0",
  }),
};
