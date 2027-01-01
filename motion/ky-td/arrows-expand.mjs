import { spec } from "./_td.mjs";
import goc, { tho } from "../ky/arrows-expand.mjs";
const DUR = 1250;
export default {
  y: "Bốn mũi tên hít một hơi, rồi thở phì phò: cặp chéo này phồng ra thì cặp kia nhịn lại, đổi cặp, tới hơi thứ ba thì cả bốn phồng bung ra ngoài khung, rồi xẹp dài về chỗ",
  spec: spec(DUR, tho(DUR, {
    mui: "150S -1.2, 166.67L -1.2, 300S 3.8, 316.67L 3.8, 450S .9, 483.33L .9, 616.67F 6.4, 683.33O 7.6, 766.67L 7.6, 1016.67S -.6, 1183.33S 0", duoi: "150S -1.1, 183.33L -1.1, 333.33S 2.8, 350L 2.8, 466.67S .5, 500L .5, 650F 3.4, 750O 5, 766.67L 5, 1033.33S -.6, 1200S 0", cup: "150S 9, 300S -7, 450S 9, 483.33L 9, 683.33S -9, 766.67L -9, 1000S 0",
  }, {
    mui: "150S -1.2, 300S .9, 316.67L .9, 450S 4.4, 483.33L 4.4, 533.33S 3.2, 650F 6.6, 716.67O 7.6, 800L 7.6, 1050S -.6, 1216.67S 0", duoi: "150S -1.1, 300S .5, 333.33L .5, 483.33S 2.8, 533.33S 2, 683.33F 3.4, 783.33O 5, 800L 5, 1066.67S -.6, 1216.67S 0", cup: "150S 9, 316.67L 9, 450S -7, 533.33S 6, 716.67S -9, 800L -9, 1033.33S 0",
  }), { tron: true }),
  ve: goc.ve,
};
