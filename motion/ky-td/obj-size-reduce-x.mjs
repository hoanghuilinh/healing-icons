import { deo, doiMui, X } from "../ky/obj-size-increase-x.mjs";
export default {
  y: "Hai mũi tên là hai ngón tay véo thanh đất sét: dang rộng hẳn ra ngoài khung rồi chọc vào hai bên, eo đất thắt lại, đất phụt dài lên trên, chân chảy xuống dưới, cả thanh thon đét cao lêu nghêu, hai ngón tay nhả ra thì đất rụt lại hất hai mũi lùi xa",
  ...deo(960, {
    ...X, chieu: 1, nac: [0.15, 0.25, 0.25, 0.2, 0.2, 0.2],
    khoi: {
      w: "180S .4, 283.3L .4, 365O -.3, 455S -1.3, 550L -1.3, 740G .45, 880G 0", h: "283.3L 0, 395O -1.35, 450S -.1, 550L -.1, 640S 0",
      t: "180S -.5, 283.3L -.5, 460O 4.4, 550L 4.4, 740G -.7, 880G 0", b: "180S -.4, 283.3L -.4, 460O 2.2, 550L 2.2, 740G -.4, 880G 0",
    },
    mui: doiMui(1, { ra: "175S 3.6, 190L 3.6, 283.3F -1.15, 335O -3.5, 455L -3.5, 550S -1.4, 740G 1.4, 890G 0", xoe: "175S -8, 283.3F -8, 345O 10, 455L 10, 640G 0" }),
  }),
};
