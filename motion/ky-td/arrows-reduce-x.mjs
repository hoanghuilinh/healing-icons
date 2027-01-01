import goc, { dan } from "../ky/arrows-reduce-x.mjs";
export default {
  y: "Hai tên là hai nửa cây đàn xếp: kéo dang thật rộng và xoè ra như cái quạt, hai đuôi chúc xuống, rồi hai tay bóp thẳng vào, đuôi dồn tới sát ngạnh, hơi bật đàn phồng trở ra, xoè nhẹ rồi nằm ngang",
  spec: dan(960, {
    mui: "210S -3.2, 245L -3.2, 440G .3, 500L .3, 660G -2, 810G .15, 920G 0",
    duoi: "210S -4.6, 245L -4.6, 440G 3, 500L 3, 660G -2.2, 810G .3, 920G 0",
    xoe: "210S -13, 245L -13, 440G 8, 500L 8, 660G -9, 810G 1, 920G 0",
  }, { quat: "210S 14, 245L 14, 440G -2, 500L -2, 660G 6, 810G -.5, 920G 0" }),
  ve: goc.ve,
};
