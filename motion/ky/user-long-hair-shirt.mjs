import { spec, mang, khoet, den } from "./_dung.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
import { khoetVai } from "./user-long-hair-badge.mjs";
const V = nguoiToc(["phai"]);
// Cổ áo là hình chữ V. Bản nét: đỉnh V khuất trong nét vai. Bản tô: V kéo dài lên trên rồi cắt theo bờ vai, nên mở rộng ra vẫn khít bờ vai.
const CO = "M12.596 21.4733L14.644 17.3773C13.8027 17.1387 12.9187 17 12 17C11.0814 17 10.1974 17.1387 9.356 17.3773L11.404 21.4733C11.6494 21.9653 12.3507 21.9653 12.596 21.4733Z";
const LO = "M12.596 20.14L15.5133 14.3067H8.4867L11.404 20.14C11.6493 20.632 12.3507 20.632 12.596 20.14Z", LOD = "M12.596 20.4729L15.6661 14.3279H8.3339L11.404 20.4729C11.6493 20.9649 12.3506 20.9649 12.596 20.4729Z";
// Phần ở ngoài bờ vai của bản Fill Duo.
const NGOAI = "M-40-40H64V40H20.0627L20.8963 20.7809C18.9883 17.9012 15.716 16 12 16C8.2838 16 5.0118 17.9028 3.1039 20.7808L3.9373 40H-40Z";
export default {
  y: "Nóng quá, túm cổ áo phẩy hai cái cho mát: cổ áo kéo bung rộng ra rồi khép lại, mỗi cái phẩy một luồng gió hất lọn tóc bay lên, đầu ngửa dần ra sau thở phào",
  spec: spec(980, (() => {
    const co = { sx: "150G .72, 180L .72, 300O 1.45, 395G .85, 520O 1.6, 640G .92, 780G 1", sy: "150G .88, 180L .88, 300O 1.14, 395G .92, 520O 1.18, 640G .96, 780G 1" };
    return {
      dau: { o: "12 14.6667", r: "150G 5, 185L 5, 335O -3, 420S -1, 560O -6, 650L -6, 860G 0", tx: "150G .4, 185L .4, 335O -.3, 560O -.7, 650L -.7, 860G 0", ty: "150G .2, 185L .2, 335O -.9, 420S -.6, 560O -1.5, 660L -1.5, 860G 0" },
      mai: { o: "12 13.6667", up: "dau", tx: "150G .5, 185L .5, 335O -.3, 560O -.5, 650L -.5, 860G 0", sy: "150G .94, 185L .94, 335O 1.12, 420S 1.08, 560O 1.24, 660L 1.24, 860G 1" },
      phai: { o: "19 12.3333", up: "dau", r: "190L 10, 345S -58, 440S -12, 590S -84, 645L -80, 800S 14, 910G 0" },
      vai: { o: "12 22.3333", sy: "150G .92, 185L .92, 310O 1.08, 395G 1, 530O 1.12, 650G 1.05, 800G 1" },
      co: { o: "12 17", up: "vai", ...co }, cot: { o: "12 16", up: "vai", ...co },
    };
  })(), { tron: true }),
  ve: { outline: V.outline + mang("co", CO, 2), "outline-duo": V["outline-duo"] + mang("co", CO), fill: khoetVai(V.fill, den("cot", LO)), "fill-duo": V["fill-duo"] + khoet(den("vai", NGOAI), mang("cot", LOD), "c") },
};
