import { spec } from "./_td.mjs";
import goc, { kepThu } from "../ky/envelope-clip.mjs";
const DUR = 960;
export default {
  y: "Kẹp vung ra khỏi góc thư, nắp thư phồng lên vì được thả, rồi kẹp quật vào ngoạm lấy góc, vòng thép dồn lại, nắp sập kín và cả lá thư trĩu hẳn một góc xuống theo kẹp rồi bật về",
  spec: spec(DUR, kepThu(DUR, {
    kep: { o: "19.6667 23", tx: "220S 1.5, 270L 1.5, 400F .5, 530O -1.9, 710G .3, 870G 0", ty: "220S 2, 270L 2, 400F -.3, 530O 2.9, 710G -.6, 870G 0", r: "220S 20, 270L 20, 400F -4, 530O 9, 710G -2.5, 870G 0", sy: "220S 1.1, 345L 1.1, 465O .86, 620G 1.03, 760G 1" },
    than: { o: "4 5.3333", r: "400L 0, 530O 10, 710G -2.4, 870G 0" },
    nap: "40L 0, 240O -1.9, 310L -1.9, 425F .5, 580G -.3, 720G 0",
    hep: [5, 9],
  }), { tron: true }),
  ve: goc.ve,
};
