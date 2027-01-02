import { deo, doiMui, Y } from "./obj-size-increase-x.mjs";
export default {
  y: "Đóng chiếc vali nhồi quá đầy: hai mũi tên ép phát đầu, vali lún xuống rồi phồng bụng bật hai mũi ra, hai mũi lùi lấy sức ép phát nữa thật mạnh, vali bẹp dí, hai đầu phòi dài ra, buông tay thì vali nở lại",
  ...deo(960, {
    ...Y, chieu: 1,
    khoi: {
      w: "183.3L 0, 245O .3, 330S -.3, 416.7L -.3, 520O .9, 605L .9, 780G -.2, 900G 0", ...Object.fromEntries(["t", "b"].map((k) => [k, "183.3L 0, 245O -.75, 330S .2, 416.7L .2, 433.3L -.3, 530O -1.4, 605L -1.4, 780G .25, 900G 0"])),
      ...Object.fromEntries(["k", "m"].map((k) => [k, "183.3L 0, 245O -.3, 335S .6, 416.7L .6, 433.3L .25, 510O 0"])),
    },
    mui: doiMui(0, { ra: "115S .68, 125L .68, 183.3F -1.55, 220O -2.9, 250L -2.9, 335S .68, 355L .68, 416.7F -.4, 465O -3.4, 515L -3.4, 610S -1.8, 790G .4, 905G 0", xoe: "115S -4, 183.3F -4, 235O 5, 335S -3.5, 416.7F -3.5, 490O 10, 540L 10, 720G 0" }),
  }),
};
