import { spec, net } from "./_dung.mjs";
import { kepGiay, nayKep } from "./paperclip-minus.mjs";
const CONG = "M18.3333 2.3333V9M21.6667 5.6667H15", DUR = 860;
// Ngược với paperclip-minus: dấu cộng nện xuống nên ba khúc dây dồn lại. Dấu to nhất lúc đang chéo góc nên không chạm vòng trên và đầu dây.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật một phần tư vòng, nện kẹp giấy dồn xuống siết lại: vòng trên sụp trước, lưỡi trong theo sau, rồi nẩy lên như lò xo và yên",
  spec: spec(DUR, {
    cong: { o: "18.3333 5.6667", deu: 90, r: "140O -24, 170G -24, 370S 95, 430G 97, 560G 88.5, 700G 90", s: "140O .86, 170G .86, 300S 1, 390G 1.12, 440G 1.12, 570G .97, 710G 1", tx: "170G 0, 290S .4667, 450G .4667, 590G 0", ty: "140O -.3333, 170G -.3333, 280G -.4667, 390G .4667, 430G .4667, 570G -.1333, 710G 0" },
    ...nayKep({ o: "9.6667 21.3333", r: "250L 0, 415G -4.5, 460G -4.5, 620G .4, 770G 0" },
      "250L 0, 405G 2.4, 450G 2.4, 600G -.4, 760G 0", "265L 0, 425G 1.6, 465G 1.6, 630G -.8, 780G 0", "250L 0, 405G 1.1333, 450G 1.1333, 610G -.4667, 770G 0"),
  }, { tron: true }),
  ve: kepGiay(11.6667, (c) => net("cong", CONG, c)),
};
