import { gon } from "./arrow-door-out.mjs";
import { spec } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { cua2, veCua2 } from "./arrow-door-in-2.mjs";
// Cửa của arrow-door-in-2 (bản lề trái), ở đây cánh cửa là nhân vật chính: mở lấy đà rồi sập ra, mép cánh tới sát đuôi mũi tên thì mũi tên mới bị đẩy đi.
export const TEN = { chop: [21.6667, 11], canh: [[18, 7.3333], [18, 14.6667]], duoi: [13.6667, 11] };
const DUR = 900;
export default {
  y: "Mũi tên còn nấn ná thụt đuôi trong ngưỡng cửa, cánh cửa vung mở ra lấy đà rồi quét sập tới, mép cánh thúc trúng đuôi đẩy mũi tên bắn ra ngoài như đuổi khách, rồi cánh cửa dội về, mũi tên rón rén lùi lại chỗ",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "190S -2.1, 317L -2.1, 390O 1.1, 500L 1.1, 690G -.5, 820G 0", duoi: "190S -1.6, 313L -1.6, 375O 1.9, 440O 2.4, 500L 2.4, 700G -.3, 830G 0", cup: "110S 14, 325L 14, 420S 0" }),
    ...cua2(DUR, { canh: "190S 6.6, 220L 6.6, 313F 9, 395O 11.6, 470L 11.6, 660G 8.9, 800G 9.6667", rut: "90S 1.35, 350L 1.35, 440S 0", dich: { tx: "190S -.3, 220L -.3, 313S 0, 395O 1.3, 470L 1.3, 660G -.2, 800G 0" } }),
  }, { tron: true })),
  ve: veCua2("M2.3333 8V5C2.3333 4.264 2.9307 3.6667 3.6667 3.6667H12.3333C13.0693 3.6667 13.6667 4.264 13.6667 5V7", "M12 17.6667H12.3333C13.0693 17.6667 13.6667 17.0693 13.6667 16.3333V15", (c) => veTen(TEN, c)),
};
