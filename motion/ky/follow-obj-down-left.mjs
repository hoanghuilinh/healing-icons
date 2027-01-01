import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([-1, 1]);
export const vo = (dur, ten, vat) => spec(dur, { ...tenKeo(dur, H.ten, ten), ...vatTheo(dur, H, vat) }, { tron: true });
const DUR = 980;
export default {
  y: "Mũi tên là con mèo rình: thu mình lùi lại rồi vồ xuống, ô vuông thót lên cao né trong gang tấc, mũi tên vồ trượt vào khoảng trống, lùi về, ô vuông vừa rơi xuống chỗ cũ thì bị vồ phát nữa trúng vào góc, giật lùi một cái rồi yên",
  spec: vo(DUR, {
    mui: "170S -2.2, 235L -2.2, 355F 4.5, 380O 4.7, 430L 4.7, 590G -1.2, 615L -1.2, 690F 3, 715L 3, 860G 0", duoi: "170S -1.1, 240L -1.1, 365F 4.6, 385O 5.1, 430L 5.1, 590G -.9, 625L -.9, 705F 2.3, 720L 2.3, 865G 0", cup: "170S -8, 235L -8, 345F 15, 430L 15, 590G 0",
  }, {
    sx: "180S 1.05, 232L 1.05, 285O .96, 360G 1, 610L 1, 640O 1.06, 720G 1", sy: "180S .91, 232L .91, 285O 1.05, 360G 1, 610L 1, 640O .92, 720G 1",
    tx: "232L 0, 350O -2.2, 430L -2.2, 610F 0", ty: "180S .35, 232L .35, 350O -10.7, 440L -10.7, 610F 0, 640O .35, 720G 0", r: "232L 0, 335O -8, 410G 6, 450L 7, 600G 0",
    tx2: "688L 0, 755O -1.1, 890G 0", ty2: "688L 0, 755O 1.1, 890G 0",
  }),
  ve: veTheo(H),
};
