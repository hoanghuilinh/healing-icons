import { bongBong } from "../ky/radio-unchecked.mjs";
export default {
  y: "Bong bóng xà phòng: vòng hơi bè ra, rồi một luồng hơi từ bên trái thổi dẹp má trái, màng dựng cao gầy văng hẳn sang phải, bật lại thành bè ngang bồng bềnh bay vòng lên cao, chao sang trái rồi rơi êm về chỗ, tròn lại",
  ...bongBong(1000, {
    meo: "120S .09, 300S -.28, 335L -.28, 510S .28, 550L .28, 720S -.11, 850S .04, 945S 0",
    lech: "120S .8, 270S -1.6, 345L -1.6, 510S .8, 700S 0",
    troi: { tx: "120S -1, 300S 6.7, 335L 6.7, 540S -2, 740S .2, 880S 0", ty: "120L 0, 300S -1.2, 335L -1.2, 515S -6.9, 560L -6.9, 760S .5, 900S 0", r: "120S 0, 300S 14, 335L 14, 510S -11, 720S 2, 880S 0" },
  }),
};
