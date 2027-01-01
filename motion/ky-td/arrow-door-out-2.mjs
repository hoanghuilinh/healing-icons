import goc, { TEN } from "../ky/arrow-door-out-2.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { cua2 } from "../ky/arrow-door-in-2.mjs";
import { gon } from "../ky/arrow-door-out.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Cánh cửa vung mở rồi quét tới thúc đuôi mũi tên văng ra, mũi tên còn ngoái đuôi lùi vào nấn ná, cánh cửa nhún lấy đà thúc phát nữa mạnh hơn, mũi tên bắn vọt ra xa chúi đầu, rồi mới dám lùi về chỗ",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "150S -1.8, 237L -1.8, 300O 1.4, 455S -1.6, 495L -1.6, 575O 4.7, 680L 4.7, 860G -.5, 980G 0", duoi: "150S -1.5, 233L -1.5, 290O 1.5, 320L 1.5, 455S -1.3, 491L -1.3, 565O 4.6, 680L 4.6, 870G -.4, 990G 0", cup: "100S 15, 245L 15, 320S 0, 360L 0, 430S 15, 505L 15, 590S -3, 840G 0", nghieng: "245L 0, 320O -6, 440S 0, 505L 0, 600O 12, 680L 12, 860G 0", lech: "505L 0, 600O 1, 680L 1, 850G 0" }),
    ...cua2(DUR, { canh: "150S 6.8, 165L 6.8, 233F 9.1, 290O 10.8, 420S 7.8, 440L 7.8, 491F 9.4, 570O 10.9, 660L 10.9, 850G 8.6, 980G 9.6667", rut: "90S 1.3, 560L 1.3, 660S 0", dich: { tx: "150S -.5, 170L -.5, 233S 0, 290O 1.3, 420S -.4, 440L -.4, 491S .15, 570O 3.9, 660L 3.9, 850G -.3, 980G 0", ty: "491L 0, 560O -1.5, 650F 0, 700O -.5, 760F 0" } }),
  }, { tron: true })),
  ve: goc.ve,
};
