import { bongBong } from "../ky/radio-unchecked.mjs";
export default {
  y: "Bong bóng xà phòng: vòng hơi bè ra, rồi một luồng hơi từ bên trái thổi dẹp má trái, màng dựng cao gầy văng hẳn sang phải, bật lại thành bè ngang bồng bềnh bay vòng lên cao, chao sang trái rồi rơi êm về chỗ, tròn lại",
  ...bongBong(1000, {
    meo: "120S .07, 300S -.22, 335L -.22, 510S .22, 550L .22, 720S -.11, 850S .04, 945S 0",
    lech: "120S .5, 270S -.9, 345L -.9, 510S .5, 700S 0",
    troi: { tx: "120S -1, 300S 6.5, 335L 6.5, 540S -2, 740S .2, 880S 0", ty: "120L 0, 300S -1.2, 335L -1.2, 515S -6.5, 560L -6.5, 760S .5, 900S 0", r: "120S 0, 300S 14, 335L 14, 510S -11, 720S 2, 880S 0" },
  }),
};
