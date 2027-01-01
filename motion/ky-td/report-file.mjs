import { spec } from "./_td.mjs";
import goc, { gach } from "../ky/report-file.mjs";
export default {
  y: "Chữ A nhún sâu rồi bật nhảy kéo cả tờ giấy bay lên nghiêng, gạch chân quét ra đỡ giữa không trung, tờ giấy rơi xuống trước, chữ A đáp sau làm gạch chân võng và giấy lún",
  spec: spec(980, {
    giay: { o: "12 22.6667", ty: "155O 1, 380O -4, 440L -3.9, 585F .5, 645O 1.6, 810G -.35, 945G 0", r: "155O -1.5, 380O 7, 440L 7, 585F 0", sy: "155O .95, 330O 1, 585L 1, 650O .94, 810G 1.01, 945G 1", sx: "155O 1.02, 330O 1, 585L 1, 650O 1.03, 810G 1" },
    a: { o: "12 14.6667", up: "giay", ty: "155G .6, 380O -1, 450L -1, 595F .4, 650O 1.15, 675L 1.15, 820G -.4, 945G 0", sy: "155G .8, 330O 1.05, 450G 1, 595L 1.05, 655O .82, 820G 1.03, 945G 1", sx: "155G 1.1, 330O .97, 450G 1, 595L .97, 655O 1.1, 820G .99, 945G 1", r: "155O 3, 380O -13, 450L -13, 595F 0" },
    ...gach(980, "0L 0, 160L 0, 285S .45, 305L .45, 510S 0", [575, 950], "575L 0, 595L 0, 655O .3, 675L .3, 820G -.1, 945G 0", "575L 0, 595L 0, 655O .65, 675L .65, 820G -.35, 945G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
