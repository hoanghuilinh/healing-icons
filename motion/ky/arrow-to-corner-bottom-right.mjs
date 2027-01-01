import { spec } from "./_dung.mjs";
import { veRoiGoc } from "./arrow-from-corner-bottom-left.mjs";
import { VE as TRON } from "./arrow-from-corner-bottom-right.mjs";
import { hinhVao, tenVaoGoc } from "./arrow-to-corner-bottom-left.mjs";
export const HINH = hinhVao(1, 1);
export const VE = {
  nen: TRON.nen, ngan: 2 / 3,
  ten: [
  "M6.32 12.6667c-.552 0-1 .448-1 1s.448 1 1 1h7.3467c.552 0 1-.448 1-1V6.32c0-.552-.448-1-1-1s-1 .448-1 1v4.9333L4.3733 2.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l8.2933 8.2933h-4.9333Z",
  "M6.32 12.6667C5.768 12.6667 5.32 13.1147 5.32 13.6667 5.32 14.2187 5.768 14.6667 6.32 14.6667H13.6667C14.2187 14.6667 14.6667 14.2187 14.6667 13.6667V6.32C14.6667 5.768 14.2187 5.32 13.6667 5.32 13.1147 5.32 12.6667 5.768 12.6667 6.32V11.2533L4.3733 2.96C3.9827 2.5693 3.3493 2.5693 2.9587 2.96 2.568 3.3507 2.568 3.984 2.9587 4.3747L11.252 12.668H6.3187L6.32 12.6667Z",
  ],
};
const DUR = 1000;
export default {
  y: "Mũi tên sà vào lòng góc khung, hai cạnh góc khép lại như vòng tay ôm siết lấy, hai cánh mũi tên thu vào, ôm một lúc rồi góc mở rộng tay nhả ra cho mũi tên trượt về",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    ten: { mui: "110S -1.2, 130L -1.2, 300G 2.4, 540S 2.6, 560L 2.6, 730S -.9, 900S 0", duoi: "110S -.4, 135L -.4, 330G 3, 570L 3, 750S -.9, 910S 0", cup: "265L 0, 400S 11, 550L 11, 640O -5, 820S 0" },
    goc: { khep: "215L 0, 395S 17, 450S 15, 510S 17.5, 535L 17.5, 665O -9, 800S 3, 930S 0", di: "215L 0, 395S -.8, 535L -.8, 665O .9, 820S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
