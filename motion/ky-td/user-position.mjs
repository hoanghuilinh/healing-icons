import { spec } from "./_td.mjs";
import goc, { thangBang } from "../ky/user-position.mjs";
export default {
  y: "Người nhún rồi nhảy bổng sang trái, đáp xuống làm mặt đĩa chúi hẳn một bên, loạng choạng ngả người giữ thăng bằng, nhảy phóc sang phải làm đĩa lật lại, rồi nhảy về đứng giữa vòng, đĩa chòng chành mới yên",
  spec: spec(1000, thangBang(1000, {
    x: "130G .9, 160L .9, 330S -5, 420L -5, 590S 4.4, 650L 4.4, 790S 0",
    nghieng: "325L 0, 400O -12, 440L -12, 585S -5, 660O 11, 680L 11, 785S 3, 870O -3, 950G 0",
    nga: "130G 5, 160L 5, 250S -13, 345S 4, 430S 10.5, 510S 10, 600S -6, 670S -12, 790S 3, 900G 0",
    cao: "130G 0, 160L 0, 240O -1.8, 330F 0, 385O -.4, 430L -.4, 505O -1.7, 590F 0, 620O -.4, 655L -.4, 720O -1.8, 790F 0",
    nhun: "130G .86, 160L .86, 240O 1.05, 330F 1, 385O .85, 430L .86, 505O 1.05, 590F 1, 640O .87, 720O 1.05, 790F 1, 840O .92, 940G 1",
    dau: { tx: "150G .3, 260S .9, 345S -1, 440S -1, 520S -.9, 610S .9, 680S 1, 800S -.2, 900S 0", ty: "80G -.32, 780L -.32, 900G 0" },
    lun: "325L 0, 385O .15, 470G 0, 585L 0, 645O .15, 720G 0, 785L 0, 835O .4, 940G 0",
  }), { tron: true }),
  ve: goc.ve,
};
