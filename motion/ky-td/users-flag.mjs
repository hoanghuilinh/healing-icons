import goc, { keoCo } from "../ky/users-flag.mjs";
export default {
  y: "Lá cờ trượt xuống tận chân cán, hai người cúi rạp, rồi cờ được kéo vụt lên, cả cây cờ nhấc khỏi đất vung rộng sang bên, hai người nhảy lên reo",
  spec: keoCo({
    co: "50O -.5, 250G 4, 290L 4, 520G -1.6, 720G .3, 860G 0",
    phat: "50O 0, 190G -14, 290G 4, 420S 22, 575O -20, 740G 8, 890G 0", dai: "290G 1, 420S .9, 575O 1.2, 740G .96, 890G 1",
    cay: { r: "60G 0, 260G -2.5, 320G -2.5, 570O 15, 750G -2, 890G 0", ty: "350G 0, 550O -3.2, 600L -3, 740F 0", sy: "740L 1, 790O .95, 890G 1" },
    vai: { sy: "60G 1, 270G .86, 340G .86, 560O 1.12, 720F 1, 780O .93, 900G 1", ty: "340G 0, 560O -2.4, 600L -2.3, 720F 0", r: "340G 0, 560O -6, 740G 1, 900G 0" },
    dau1: { ty: "60G 0, 270G 1.7, 330G 1.7, 570O -4, 620L -3.8, 725F .7, 900G 0", tx: "60G 0, 270G 1.2, 340G 1.2, 580O -1.8, 750G 0" },
    dau2: { ty: "90G 0, 300G 1, 345G 1, 585O -4, 635L -3.8, 740F .4, 900G 0", tx: "90G 0, 300G .8, 375G .8, 610O -.8, 780G 0" },
  }),
  ve: goc.ve,
};
