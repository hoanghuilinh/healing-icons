import { spec, net } from "./_dung.mjs";
import { kepGiay, nayKep } from "./paperclip-minus.mjs";
const CONG = "M13.75 1.75V6.75M16.25 4.25H11.25", DUR = 860;
// Ngược với paperclip-minus: dấu cộng nện xuống nên ba khúc dây dồn lại. Dấu to nhất lúc đang chéo góc nên không chạm vòng trên và đầu dây.
export default {
  y: "Dấu cộng vặn ngược lấy đà rồi xoay bật một phần tư vòng, nện kẹp giấy dồn xuống siết lại: vòng trên sụp trước, lưỡi trong theo sau, rồi nẩy lên như lò xo và yên",
  spec: spec(DUR, {
    cong: { o: "13.75 4.25", deu: 90, r: "140O -24, 170G -24, 370S 95, 430G 97, 560G 88.5, 700G 90", s: "140O .86, 170G .86, 300S 1, 390G 1.12, 440G 1.12, 570G .97, 710G 1", tx: "170G 0, 290S .35, 450G .35, 590G 0", ty: "140O -.25, 170G -.25, 280G -.35, 390G .35, 430G .35, 570G -.1, 710G 0" },
    ...nayKep({ o: "7.25 16", r: "250L 0, 415G -4.5, 460G -4.5, 620G .4, 770G 0" },
      "250L 0, 405G 1.8, 450G 1.8, 600G -.3, 760G 0", "265L 0, 425G 1.2, 465G 1.2, 630G -.6, 780G 0", "250L 0, 405G .85, 450G .85, 610G -.35, 770G 0"),
  }, { tron: true }),
  ve: kepGiay(8.75, (c) => net("cong", CONG, c)),
};
