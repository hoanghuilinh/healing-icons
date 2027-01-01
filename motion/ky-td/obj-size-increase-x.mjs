import { deo, doiMui, X } from "../ky/obj-size-increase-x.mjs";
export default {
  y: "Tháp thạch: khối cao co hông nhảy bật lên khỏi mặt đất, hai mũi tên bị hút theo, rồi khối rơi phịch xuống, bụng bè phình ra hai bên hất hai mũi văng xa ra ngoài khung, hai vai nong theo cho cả khối rộng hơn gấp đôi, rung rinh rồi đứng cao trở lại",
  ...deo(1000, {
    ...X, chieu: -1, nac: [0.3, 0.3, 0.3, 0.4, 0.4, 0.4],
    khoi: {
      w: "190S -.6, 215L -.6, 365S 2.6, 480S 4.4, 560L 4.4, 760G -.4, 900G 0", h: "190S -.5, 215L -.5, 375O 2.4, 480S .3, 560L .3, 660S 0",
      t: "190S 2.8, 215L 2.8, 320F -2.6, 385O -3.4, 480S -2.4, 560L -2.4, 760G .6, 900G 0", k: "215L 0, 320F 0, 430S .9, 540S 0", b: "60L 0, 190S -1.9, 215L -1.9, 300F 0",
    },
    mui: doiMui(1, { ra: "190S -1.4, 240L -1.4, 420O 4.3, 540L 4.3, 770G -.6, 930G 0", xoe: "190S -6, 240L -6, 390O 14, 540L 14, 760G -3, 900G 0" }),
  }),
};
