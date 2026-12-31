import { spec } from "./_td.mjs";
import goc, { khoaSao } from "../ky/star-lock.mjs";
const DUR = 940, T = 540;
export default {
  y: "Khoá nhún rồi bật ngửa ra, càng mở toang thì ngôi sao được thả, nhấc bổng lên vặn đà rồi quay tít hai cánh liền mỗi lúc một nhanh, khoá rơi sập lại thì sao bị chặn đứng khựng, giật nảy mạnh một cái theo đà rồi nằm im",
  spec: spec(DUR, khoaSao(DUR,
    { r: `135L 0, 225O -14, 250L -14, 350F 18, ${T}L 146, ${T + 50}O 150, ${T + 170}G 141.5, ${T + 290}G 144`, tx: `135L 0, 245O -2, ${T - 70}L -2, ${T}F 0, ${T + 50}O .9, ${T + 170}G -.3, ${T + 290}G 0`, ty: `135L 0, 245O -2, ${T - 70}L -2, ${T}F 0, ${T + 50}O .7, ${T + 170}G -.1, ${T + 290}G 0`, s: `135L 1, 270O 1.08, ${T - 70}L 1.08, ${T}F 1, ${T + 50}O .97, ${T + 190}G 1` },
    { tx: `125G 0, 320O 1.3, ${T - 115}G 1.2, ${T}F 0, ${T + 50}O .9, ${T + 210}G 0`, ty: `125O .3, 320O -.6, ${T - 115}G -.5, ${T}F 0`, r: `125G 0, 320O 10, ${T - 115}G 9, ${T}F 0, ${T + 50}O 8, ${T + 190}G -2, ${T + 300}G 0`, sy: `125O .8, 285O 1.05, 400G 1, ${T}L 1, ${T + 65}O .8, ${T + 235}P 1`, sx: `125O 1.06, 285O .97, 400G 1, ${T}L 1, ${T + 65}O 1.07, ${T + 235}P 1` },
    { r: `120G 0, 325P 52, ${T - 115}G 48, ${T}F 0`, ty: `120G 0, 300O -.7, ${T - 115}G -.7, ${T}F 0` },
  ), { tron: true }),
  ve: goc.ve,
};
