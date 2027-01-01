import { deo, doiMui, Y } from "../ky/obj-size-increase-x.mjs";
export default {
  y: "Đóng chiếc vali nhồi quá đầy: hai mũi tên ép phát đầu, vali lún xuống rồi phồng bụng hất hai mũi bắn ra ngoài khung, hai mũi từ xa lao vào ép phát nữa thật mạnh, vali bẹp dí, hai đầu phòi dài ra hai bên, buông tay thì vali bung nở hất hai mũi lùi ra",
  ...deo(1050, {
    ...Y, chieu: 1, nac: [0.25, 0.15, 0.15, 0.2, 0.2, 0.2],
    khoi: {
      w: "200L 0, 265O .6, 355S -.6, 466.7L -.6, 575O 3.7, 675L 3.7, 860G -.5, 985G 0", ...Object.fromEntries(["t", "b"].map((k) => [k, "200L 0, 265O -.85, 355S .5, 466.7L .5, 575O -1.4, 675L -1.4, 860G .5, 985G 0"])),
      ...Object.fromEntries(["k", "m"].map((k) => [k, "200L 0, 265O -.3, 360S 1.5, 466.7L 1.5, 565O 0"])),
    },
    mui: doiMui(0, { ra: "125S 1.8, 138L 1.8, 200F -1.55, 240O -3, 275L -3, 335S .4, 390O 3.7, 402L 3.7, 466.7F .43, 520O -3.4, 575L -3.4, 675S -1.5, 860G 1.3, 995G 0", xoe: "125S -5, 200F -5, 255O 6, 375S -8, 466.7F -8, 550O 12, 600L 12, 790G 0" }),
  }),
};
