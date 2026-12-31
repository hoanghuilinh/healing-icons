import { spec } from "./_td.mjs";
import goc, { moSach } from "../ky/book-settings.mjs";
const DUR = 1000, R = "115O -18, 130L -18, 257S 51, 289O 45, 317L 45, 442S 96, 474O 90, 502L 90, 627S 141, 659O 135, 745L 135, 800O 143, 915G 135";
export default {
  y: "Bánh răng trên bìa vặn ngược làm cuốn sách bị ép lại, rồi quay từng nấc một như núm khoá, mỗi nấc nhả hai bìa há rộng thêm như mở hàm, hết nấc thứ ba thì bìa sập mạnh xuống, cả cuốn bẹp rồi nảy lên và nằm yên",
  spec: spec(DUR, {
    root: { o: "12 22.6667", sy: "745L 1, 800O .92, 890G 1.015, 970G 1", sx: "745L 1, 800O 1.03, 890G .995, 970G 1", ty: "745L 0, 805L 0, 880O -.7, 965F 0" },
    ...moSach(DUR, {
      he: "130L 0, 252O 1.7, 317L 1.7, 437O 3.4, 502L 3.4, 622O 4.75, 668L 4.75, 745F 0",
      ngan: "130L 1, 252O .96, 317L .96, 437O .92, 502L .92, 622O .87, 668L .87, 745F 1",
      lun: "115O .93, 252O 1, 745L 1",
      duoi: "130L 0, 252O 2.4, 317L 2.4, 437O 4.7, 502L 4.7, 622O 7, 668L 7, 745F 0", khep: "0L 1, 134L 1, 135L 0, 745L 0, 746L 1",
    }),
    rang: { o: "12 9.6667", up: "bia", deu: 45, r: R },
    rangD: { o: "12 9.3333", up: "bia", deu: 45, r: R },
  }, { tron: true }),
  ve: goc.ve,
};
