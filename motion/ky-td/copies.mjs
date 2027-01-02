import { spec } from "./_td.mjs";
import goc from "../ky/copies.mjs";
export default {
  y: "Dỗ hồ sơ cho bằng mép: ngăn trước giật sang phải làm hai gáy sau xổ ra thành bậc thang, cả chồng được nhấc bổng, nghiêng trái dỗ một góc cho gáy giữa khớp, nghiêng phải dỗ góc kia cho gáy trong khớp nốt, rồi ngồi phẳng",
  spec: spec(1000, {
    hop: { o: "12 21.3333", tx: "100O -1, 240O 2.6, 400L 2.6, 620G -.6, 800G 0", ty: "200L 0, 330O -2.6, 420F .9, 510O -2.6, 600F .9, 690O -.6, 790F 0", r: "230L 0, 340O -10, 430L -10, 530G 9, 610L 9, 760G -1.5, 880G 0" },
    giua: { o: "12 12", up: "hop", tx: "130L 0, 280O -3, 410L -3, 470O .8, 600G 0", ty: "130L 0, 260O -.35, 410L -.35, 470O -1.3, 620G 0" },
    sau: { o: "12 12", up: "hop", tx: "160L 0, 320O -5.6, 590L -5.6, 660O .9, 800G 0", ty: "160L 0, 300O -.7, 410L -.7, 470O -1.9, 590G -.7, 650O -1.5, 800G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
