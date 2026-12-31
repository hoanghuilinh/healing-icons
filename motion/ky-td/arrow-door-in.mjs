import goc, { TEN, cua } from "../ky/arrow-door-in.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lùi ra xa trong lúc cánh cửa hé khép, cửa bung toang, mũi tên cúi mình lao lách vào tận trong lòng cửa kéo cả khung chúi theo, cánh cửa sập mạnh làm khung nảy lên hai nhịp, mũi tên bị hất ra ngẩng đầu, rồi cả hai rơi về chỗ",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "190S -3.9, 225L -3.9, 400F 7.4, 445O 8.3, 535L 8.3, 685S -3.2, 740L -3.2, 890G 0", duoi: "190S -1.6, 270L -1.6, 425F 5.6, 475O 7, 540L 7, 700S -3, 750L -3, 900G 0", nghieng: "270L 0, 360S 9, 450S 0, 575L 0, 690O -12, 750L -12, 890G 0", lech: "585L 0, 695O -1.8, 815F .3, 900G 0", cup: "240L 0, 330S 15, 570L 15, 690S -5, 830G 0" }),
    ...cua(DUR, { canh: "190S 13.1, 215L 13.1, 345O 17.9, 520L 17.9, 640F 12.9, 720O 16.3, 830G 15.2, 920G 15.6653", rut: "255L 0, 325S .8, 580L .8, 690S 0", dich: { tx: "80L 0, 195S -1.2, 240L -1.2, 330S -1, 445G 2.6, 515L 2.6, 630F -.6, 760G .3, 900G 0", ty: "625L 0, 705O -2.4, 795F 0, 850O -.7, 910F 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
