import goc, { T, lanChao } from "../ky/circle-caret-left.mjs";
import { nhipTam } from "../ky/circle-caret-down.mjs";
const dat = "50L 0, 225S 2.6, 250L 2.6, 570S -4.6, 605L -4.6, 870S .5, 1090G 0";
export default {
  y: "Như viên bi trong chảo bị lắc mạnh: tam giác vọt ngược lên vách phải kéo chảo sang phải, chảo hất một cái làm nó tuột vòng qua đáy, lao lên vách trái xô cả chảo văng sang trái, rồi lăn xuống lòng chảo và theo chảo trôi về giữa",
  spec: nhipTam(T, 1120, {
    ...lanChao(1120, { goc: "0L -35, 200L -35, 215L -35, 550S 205, 570L 205, 820S 105", xa: "200S 3.9, 215L 3.9, 380S 3.5, 550S 4.2, 570L 4.2, 820S 2.8, 1020S -.35, 1100G 0", dat }),
    r: "200S -6, 215L -6, 380S 0, 550S 7, 570L 7, 800S -4, 960S 2, 1100G 0",
    h: 0,
    dat,
  }),
  ve: goc.ve,
};
