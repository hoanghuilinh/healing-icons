import { deo, doiMui, X } from "./obj-size-increase-x.mjs";
export default {
  y: "Hai mũi tên là hai ngón tay véo thanh đất sét: dang ra lấy đà rồi chọc vào hai bên, eo đất thắt lại, đất bị dồn vọt lên đầu và xuống chân, rồi cả thanh thon đét, cao lêu nghêu, hai ngón tay nhả ra, đất phình trở lại",
  ...deo(900, {
    ...X, chieu: 1,
    khoi: {
      w: "170S .25, 250L .25, 330O -.2, 420S -1.3, 520L -1.3, 700G .25, 830G 0", h: "250L 0, 355O -1.45, 420S -.1, 520L -.1, 600S 0",
      t: "170S -.35, 250L -.35, 420O .95, 520L .95, 700G -.3, 830G 0", b: "170S -.35, 250L -.35, 420O .85, 520L .85, 700G -.3, 830G 0",
    },
    mui: doiMui(1, { ra: "165S .68, 180L .68, 250F -1.3, 310O -3.5, 425L -3.5, 520S -2, 700G .4, 840G 0", xoe: "170S -4, 250F -4, 320O 9, 430L 9, 600G 0" }),
  }),
};
