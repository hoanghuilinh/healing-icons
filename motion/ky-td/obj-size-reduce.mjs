import { deo, doiMui } from "../ky/obj-size-increase-x.mjs";
import { O } from "../ky/obj-size-reduce.mjs";
export default {
  y: "Rèn phôi vuông: hai mũi trên dưới từ ngoài khung nện xuống trước, phôi bẹt dí và bè ngang hẳn ra hất hai mũi bên văng đi, hai mũi bên lao trở lại nện vào, phôi bị dồn vuông, cả bốn mũi cùng siết một nhát thành khối nhỏ xíu, rồi phôi nở bật hất bốn mũi lùi ra",
  ...deo(1040, {
    ...O, chieu: 1,
    khoi: {
      w: "216.7L 0, 315O 1.3, 366.7L 1.3, 400S .2, 466.7O -1, 555O -1.3, 645L -1.3, 820G .5, 965G 0",
      ...Object.fromEntries(["t", "b"].map((k) => [k, "216.7L 0, 315O -1.35, 366.7L -1.35, 455O -.3, 466.7L -.3, 555O -1.3, 645L -1.3, 820G .5, 965G 0"])),
    },
    mui: {
      ...doiMui(0, { ra: "135S 3.4, 148L 3.4, 216.7F -1.55, 263O -3.4, 300L -3.4, 372S -1.8, 435S -1.4, 466.7F -1.85, 520O -2.5, 550L -2.5, 640S -1.4, 830G 1.3, 975G 0", xoe: "135S -7, 216.7F -7, 285O 10, 430S 0, 545O 10, 550L 10, 780G 0" }),
      ...doiMui(1, { ra: "222L 0, 305O 3.6, 318L 3.6, 366.7F .45, 440O -2.5, 550L -2.5, 640S -1.4, 830G 1.3, 975G 0", xoe: "222L 0, 300S -7, 366.7F -7, 460O 10, 550L 10, 780G 0" }),
    },
  }),
};
