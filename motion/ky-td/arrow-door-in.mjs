import goc, { TEN, cua } from "../ky/arrow-door-in.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 980;
export default {
  y: "Mũi tên lùi hẳn ra xa trong lúc cánh cửa khép gần kín, cửa giật mình bung toang, mũi tên khép cánh lao lách vào tận trong lòng cửa kéo cả khung chúi theo, cánh cửa sập đuổi mũi tên văng ra, rồi hé về chỗ",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "190S -5.6, 235L -5.6, 400F 7.4, 445O 8.3, 515L 8.3, 700G -1.7, 860G 0", duoi: "190S -3.5, 270L -3.5, 425F 5.6, 475O 7, 525L 7, 720G -1.4, 870G 0", cup: "240L 0, 330S 15, 570L 15, 690S -5, 830G 0" }),
    ...cua(DUR, { canh: "190S 13.1, 215L 13.1, 345O 17.9, 525L 17.9, 705G 13.4, 880G 15.6653", rut: "255L 0, 325S .8, 580L .8, 690S 0", dich: { tx: "215L 0, 320O -1.1, 440G 2.6, 525L 2.6, 715G -1, 880G 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
