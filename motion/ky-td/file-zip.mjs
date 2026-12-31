import { spec } from "./_td.mjs";
import goc, { keo } from "../ky/file-zip.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 1020;
export default {
  y: "Khoá kéo chạy vọt lên nuốt gần hết răng làm tờ giấy dồn lùn lại, rồi giật phăng xuống tận đáy kéo tờ giấy dài thượt như kẹo, các răng bật tung ra hai bên lần lượt từ trên xuống, giấy bung về nảy ngắn một nhịp và răng cài khít",
  spec: spec(DUR, {
    ...gap(DUR, "215S 1.2, 290L 1.2, 530O .74, 580L .74, 750G 1.18, 920G 1"),
    ...keo(DUR, {
      than: { o: "12 1.3333", sy: "215S .86, 290L .86, 435F 1.02, 515O 1.15, 565L 1.15, 730G .94, 880G 1.015, 980G 1", sx: "215S 1.06, 290L 1.06, 435F 1, 515O .9, 565L .9, 730G 1.035, 880G .995, 980G 1", ty: "290L 0, 515O .6, 565L .6, 730G -.8, 890G 0" },
      khoa: { o: "9.3333 13", ty: "215S -5.6, 270L -5.6, 445F 3.4, 515O 4.3, 565L 4.3, 740G -1, 900G 0" },
      rang: { tu: 335, cach: 50, x: [-1, 0.75, -1.05, 1.2], giu: 215 },
    }),
  }, { tron: true }),
  ve: goc.ve,
};
