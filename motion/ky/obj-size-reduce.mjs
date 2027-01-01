import { deo, doiMui } from "./obj-size-increase-x.mjs";
export const O = { W: 3, H: 3 };
export default {
  y: "Rèn phôi vuông: hai mũi trên dưới nện xuống trước, phôi bẹt ra và bè ngang, liền tới hai mũi hai bên nện vào, phôi bị dồn vuông lại, cả bốn mũi cùng siết một nhát thành khối nhỏ xíu, rồi nhả ra cho phôi nở về",
  ...deo(960, {
    ...O, chieu: 1,
    khoi: {
      w: "183.3L 0, 285O .8, 333.3L .8, 433.3O -1, 515O -1.3, 595L -1.3, 760G .25, 890G 0",
      ...Object.fromEntries(["t", "b"].map((k) => [k, "183.3L 0, 285O -1.25, 333.3L -1.25, 420O -.45, 433.3L -.45, 515O -1.3, 595L -1.3, 760G .25, 890G 0"])),
    },
    mui: {
      ...doiMui(0, { ra: "120S .68, 130L .68, 183.3F -1.55, 225O -3.2, 270L -3.2, 335S -2, 400S -1.6, 433.3F -2, 470O -3.3, 490L -3.3, 575S -1.9, 770G .45, 895G 0", xoe: "120S -4, 183.3F -4, 255O 8, 400S 0, 500O 8, 500L 8, 720G 0" }),
      ...doiMui(1, { ra: "205L 0, 270S .68, 280L .68, 333.3F -.75, 385O -3.3, 490L -3.3, 575S -1.9, 770G .45, 895G 0", xoe: "205L 0, 270S -4, 333.3F -4, 420O 8, 500L 8, 720G 0" }),
    },
  }),
};
