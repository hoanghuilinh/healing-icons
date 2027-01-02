import { cuaCuon } from "../ky/sidebar-right.mjs";
import { doNhanh } from "../ky/sidebar-left-2.mjs";
import { gon } from "../ky/layout-move-to-bottom.mjs";
export default {
  y: "Cửa cuốn nhà kho: hộp nhún xuống rồi thanh bên bên phải cuốn vọt từ sàn lên gần nóc, lực kéo nhấc bổng cả hộp khỏi đất, treo một nhịp, rồi hộp rơi xuống, cửa thả rơi mỗi lúc một nhanh, sập sầm xuống sàn làm hộp lún, nẩy hé lên một chút rồi đóng kín",
  ...gon(cuaCuon(1000, {
    cuon: `115L 0, 330G -10.8, 360S -10.3, 450L -10.3, ${doNhanh(450, 655, -10.3, 0)}, 735O -2.3, 820F 0`,
    ca: { ty: "115S 1, 138L 1, 360G -5.4, 440L -5.4, 635F 0, 710O 1.9, 815S -.6, 920S 0", sy: "115S .96, 138L .96, 300S 1.03, 440L 1, 640L 1, 710O .95, 815S 1.01, 920S 1", sx: "115S 1.02, 138L 1.02, 300S .98, 440L 1, 640L 1, 710O 1.03, 815S 1, 920S 1" },
  })),
};
