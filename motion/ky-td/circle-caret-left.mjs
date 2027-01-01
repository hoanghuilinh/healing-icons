import goc, { T, lanChao } from "../ky/circle-caret-left.mjs";
import { nhipTam } from "../ky/circle-caret-down.mjs";
export default {
  y: "Như viên bi trong chảo bị lắc mạnh: tam giác vọt ngược lên vách phải, chảo hất một cái làm nó tuột vòng qua đáy, lao lên tận vai trái, tụt ngược về đáy rồi mới trôi lên giữa, cả chảo văng theo",
  spec: nhipTam(T, 1120, {
    ...lanChao(1120, { goc: "0L -35, 200L -35, 215L -35, 505S 222, 530L 222, 760S 82", xa: "200S 3.9, 215L 3.9, 360S 3.5, 505S 4.2, 530L 4.2, 760S 3, 1000S -.4, 1100G 0" }),
    r: "200S -6, 215L -6, 360S 0, 505S 7, 530L 7, 760S -4, 930S 2, 1100G 0",
    h: 0,
    dat: "50L 0, 225S 3, 250L 3, 530S -4.8, 570L -4.8, 840S .5, 1090G 0",
  }),
  ve: goc.ve,
};
