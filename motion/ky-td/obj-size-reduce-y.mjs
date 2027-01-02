import { deo, doiMui, Y } from "../ky/obj-size-increase-x.mjs";
export default {
  y: "Đóng chiếc vali nhồi quá đầy: hai mũi tên ép phát đầu, vali lún xuống rồi phồng bụng hất hai mũi bắn ra ngoài khung, hai mũi từ xa lao vào ép phát nữa thật mạnh, vali bẹp dí, hai đầu phòi dài ra hai bên, buông tay thì vali bung nở hất hai mũi lùi ra",
  ...deo(1020, {
    ...Y, chieu: 1, nac: [0.25, 0.15, 0.15, 0.2, 0.2, 0.2],
    khoi: {
      w: "200L 0, 265O .6, 355S -.6, 433.3L -.6, 545O 3.7, 645L 3.7, 830G -.5, 955G 0", ...Object.fromEntries(["t", "b"].map((k) => [k, "200L 0, 265O -.85, 355S .3, 433.3L .3, 450L -.3, 553O -1.4, 645L -1.4, 830G .5, 955G 0"])),
      ...Object.fromEntries(["k", "m"].map((k) => [k, "200L 0, 265O -.3, 360S .7, 433.3L .7, 450L .3, 533O 0"])),
    },
    mui: doiMui(0, { ra: "125S 1.8, 138L 1.8, 200F -1.55, 240O -3, 275L -3, 370S 2.5, 433.3F .1, 487O -3.4, 545L -3.4, 645S -1.5, 830G 1.3, 965G 0", xoe: "125S -5, 200F -5, 255O 6, 365S -8, 433.3F -8, 517O 12, 568L 12, 760G 0" }),
  }),
};
