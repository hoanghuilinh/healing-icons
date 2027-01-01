import goc, { vachNgan } from "../ky/users-separation.mjs";
export default {
  y: "Vách ngăn nhấc bổng lên khỏi đầu, hai người ngả hẳn vào nhau thì thầm, vách sập phập xuống giữa, hai người bị hất nảy văng ngả ra hai bên rồi rơi về chỗ",
  spec: vachNgan({
    rut: "230S .82, 335L .82, 455F 0", roi: "230S -3.3, 335L -3.3, 455F .9, 520O -1.1, 620F .3, 720G 0", nen: "455L 1, 480O .95, 560G 1.02, 680G 1",
    nguoi: { r: "50G 0, 270S 6.8, 490L 6.8, 620O -15, 665L -15, 800G 4, 900G 0", tx: "50G 0, 270S -.1, 490L -.1, 620O -.9, 665L -.9, 800G .1, 900G 0", ty: "490L 0, 600O -3.4, 640L -3.2, 755F .2, 890G 0", sy: "50G 1, 270S .92, 490L .92, 590O 1.07, 740F 1, 790O .9, 900G 1" },
    dau: { tx: "490L 0, 630O -.6, 800G .4, 900G 0", ty: "490L 0, 610O -.7, 765G .3, 900G 0" },
  }),
  ve: goc.ve,
};
