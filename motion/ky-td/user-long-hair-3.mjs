import { spec } from "./_td.mjs";
import goc, { tocBay } from "../ky/user-long-hair-3.mjs";
export default {
  y: "Gió giật ập tới từ bên trái đẩy người trượt lùi: cả người chúi hẳn vào gió đứng trụ, lọn tóc bên phải duỗi dài bay vút lên phần phật như cờ, lọn bên trái bị thổi vòng ra sau gáy, ló ra bay ngay bên dưới, gió tắt đột ngột thì người chới với, tóc đổ ập xuống như rèm",
  spec: spec(1000, {
    root: { o: "12 22.3333", r: "170G 3, 205L 3, 385G -9, 595L -9, 775G 2, 910G 0", tx: "205L 0, 410G 3.6, 595L 4.4, 800G 0" },
    dau: { o: "12 14.6667", tx: "170G .7, 205L .7, 390G -.5, 595L -.5, 780G .2, 920G 0", r: "170G 2, 205L 2, 390G -6, 595L -6, 780G 1.5, 920G 0", ty: "150O -1.4, 205L -1.4, 390G -2, 595L -2, 780G -1.4, 930G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "170G .8, 205L .8, 385G -1.6, 595L -1.6, 780G .4, 910G 0" },
    vai: { o: "12 22.3333", sy: "170G .95, 205L .95, 390G 1.08, 595L 1.08, 780G .96, 910G 1" },
    ...tocBay(1000, { gio: "150G -.2, 195L -.2, 415S 1, 595L 1, 780S -.06, 890S 0", phap: "240L 0, 410G 30, 565L 30, 750G 0", phai: [-52, -120], trai: [-4, -28], gay: [-22, -84], daiG: 1, daiT: "200L 1, 320O .3, 650L .3, 800G .88, 890L .88, 988G 1", dai: "150G .88, 245L .88, 420O 1.2, 595L 1.2, 780G .88, 890L .88, 988G 1" }),
  }, { tron: true }),
  ve: goc.ve,
};
