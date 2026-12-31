import { spec } from "./_td.mjs";
import goc, { haiDong, vachPhai } from "../ky/copy-delete.mjs";
export default {
  y: "Thùng và giấy nén xuống, nắp thùng hất toang ra, tờ giấy tung bổng lên nghiêng mình lộ ra cả cái thùng phía sau, chữ trên giấy bị xoá, giấy rơi phịch về làm thùng bẹp một cái, nắp đập sập rồi nảy nhẹ",
  spec: spec(1040, {
    thung: { o: "9.6667 18.6667", ty: "165O 1, 195L 1, 350O 1.4, 480L 1.4, 625F .4, 860G 0", sy: "165O .82, 195L .82, 350O 1.03, 470G 1, 620L 1, 690O .82, 850G 1.03, 960G 1", sx: "165O 1.05, 195L 1.05, 350O .98, 470G 1, 620L 1, 690O 1.06, 850G .99, 960G 1" },
    nap: { o: "2.6667 4.3333", up: "thung", r: "165L 0, 375O -32, 485G -30, 630F 0, 720O -5, 830F 0" },
    vach: vachPhai(172, 658),
    to: { o: "16 22.6667", ty: "165O .7, 190L .7, 415O -5, 465L -5, 620F 0, 690O .6, 850G -.3, 960G 0", tx: "190G 0, 415O 2.6, 465L 2.6, 620F 0", r: "165O 2, 190L 2, 415O -13, 465L -13, 620F 0, 700O 1.5, 850G 0", sy: "165O .84, 190L .84, 330O 1.06, 450G 1, 620L 1, 690O .87, 850G 1.02, 960G 1", sx: "165O 1.05, 190L 1.05, 330O .97, 450G 1, 620L 1, 690O 1.05, 850G 1" },
    ...haiDong(290, 650),
  }, { tron: true }),
  ve: goc.ve,
};
