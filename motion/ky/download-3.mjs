import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { hopMieng, veHopMieng, nhe } from "./download-2.mjs";
const H = { x1: 3, x2: 21, y1: 9, y2: 21, mep: 5, nen: 9.3333 }, T = { chop: [12, 17], canh: [[16, 13], [8, 13]], duoi: [12, 1.6667] };
export const roi = (dur, moc, ten) => spec(dur, nhe({ ...hopMieng(dur, H, moc), ...tenKeo(dur, T, ten) }), { tron: true });
export default {
  y: "Mũi tên khép cánh rút ngược lên tới khi chỉ còn chóp trong miệng hộp, phóng dài xuống chui lọt vào trong xoè cánh dộng đáy, miệng hộp sụp thấp hẳn, rồi vách bung ra làm cả hộp nẩy khỏi mặt đất mang theo mũi tên và rơi xuống đứng yên",
  spec: roi(1000, {
    ha: "110S 24, 345L 24, 440O 0", lun: "195S -.5, 352L -.5, 445O 2.5, 480L 2.5, 610O -.5, 725F 0, 790O .9, 910G 0", nhay: "352L 0, 445O 1, 480L 1, 620O -2, 645L -2, 735F 0, 790O .3, 910G 0",
  }, {
    mui: "200S -6.8, 230L -6.8, 358F 1.2, 445O 2.1, 480L 2.1, 620O -1.8, 645L -1.8, 735F .5, 800O .9, 920G 0", duoi: "200S -.5, 235L -.5, 372F 3.6, 455O 4.6, 485L 4.6, 630O -.3, 650L -.3, 745F 1.3, 810O 1.3, 920G 0", cup: "85S 25, 125L 25, 200S 12, 240L 12, 300S 25, 362L 25, 440S -9, 485L -9, 625G 3, 770G 0",
  }),
  ve: veHopMieng(H, T, true),
};
