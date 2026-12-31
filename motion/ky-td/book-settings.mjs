import { spec } from "./_td.mjs";
import goc, { moSach } from "../ky/book-settings.mjs";
const DUR = 960, R = "130O -20, 145L -20, 252S 51, 288O 45, 315L 45, 405S 96, 442O 90, 470L 90, 560S 141, 597O 135, 680L 135, 740O 144, 870G 135";
export default {
  y: "Bánh răng trên bìa vặn ngược làm cuốn sách bị ép lại, rồi quay từng nấc một như núm khoá, mỗi nấc nhả hai bìa há rộng thêm như mở hàm, hết nấc thứ ba thì bìa sập mạnh xuống, cả cuốn bẹp rồi nảy lên và nằm yên",
  spec: spec(DUR, {
    root: { o: "12 22.6667", sy: "680L 1, 740O .92, 840G 1.015, 930G 1", sx: "680L 1, 740O 1.03, 840G .995, 930G 1", ty: "680L 0, 745L 0, 830O -.7, 925F 0" },
    ...moSach(DUR, {
      he: "145L 0, 240O 1.7, 315L 1.7, 400O 3.4, 470L 3.4, 560O 4.75, 600L 4.75, 680F 0",
      ngan: "145L 1, 240O .96, 315L .96, 400O .92, 470L .92, 560O .87, 600L .87, 680F 1",
      lun: "130O .93, 240O 1, 680L 1",
      duoi: "145L 0, 240O 2.4, 315L 2.4, 400O 4.7, 470L 4.7, 560O 7, 600L 7, 680F 0", khep: "0L 1, 150L 1, 151L 0, 675L 0, 676L 1",
    }),
    rang: { o: "12 9.6667", up: "bia", deu: 45, r: R },
    rangD: { o: "12 9.3333", up: "bia", deu: 45, r: R },
  }, { tron: true }),
  ve: goc.ve,
};
