import { baoDiem } from "../ky/sidebar-right-3.mjs";
export default {
  y: "Bao diêm: vỏ và ngăn nhích ra xa nhau một chút, rồi ngăn bên phải thụt tọt vào trong vỏ, hai mảnh lồng khít, đà khép làm cả hộp hẹp nhảy vọt lên cao, rơi xuống chạm đất thì ngăn bật văng ra hai bên rồi về đúng khe cũ",
  ...baoDiem(1040, {
    vo: { tx: "130S -1.05, 155L -1.05, 335G 3.1, 590L 3.1, 725O -1.7, 850S .3, 960S 0" },
    ngan: { tx: "130S 1.05, 155L 1.05, 335G -3.1, 590L -3.1, 715O 2.6, 850S -.4, 960S 0" },
    ca: { ty: "155L 0, 265S .7, 300L .7, 445O -6, 470L -6, 592F 0, 640O .8, 760S 0", r: "290L 0, 445O -5, 592S 0" },
  }),
};
