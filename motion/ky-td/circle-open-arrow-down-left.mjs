import goc, { H, vongTen } from "../ky/circle-open-arrow-down-left.mjs";
import { spec } from "./_td.mjs";
const DUR = 1000;
export default {
  y: "Mũi tên lùi hẳn ra góc ngoài, vòng há miệng rướn lên đớp, tên lao tọt vào trong, khe táp lại, cú nuốt kéo vòng chúi xuống phình bụng rồi bật nẩy lại, hé miệng cho đuôi tên thò ra",
  spec: spec(DUR, vongTen(DUR, H, {
    mui: "200S -5.4, 235L -5.4, 375F 2, 440O 1.4, 560L 1.5, 735G -.8, 890G 0", duoi: "200S -7, 245L -7, 380F 4, 430O 5.4, 560L 5.4, 725G -1, 880G 0",
    g1: "120S 20, 356L 20, 418G 0", g2: "170S 42, 352L 42, 424G 0, 590L 0, 690S 33, 870G 24.44",
    di: "200S 1.6, 235L 1.6, 360S -2.6, 490O 4, 530L 4, 690G -1, 860G 0", doc: "200S 1, 240L 1, 355S 1.05, 470O .86, 600S 1.08, 750G .975, 900G 1", be: "200S 1, 240L 1, 355S .97, 470O 1.11, 600S .94, 750G 1.015, 900G 1",
  }), { tron: true }),
  ve: goc.ve,
};
