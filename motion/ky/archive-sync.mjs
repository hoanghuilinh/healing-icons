import { spec, net, den } from "./_dung.mjs";
import { GIAYD } from "./archive-content.mjs";
import { khayVach } from "./archive-export.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
const DAU = "M18.3333 5H21.6667V1.6667", CUNG = chia("M20.6667 8.5161C19.9987 9.2245 19.0507 9.6667 18 9.6667C15.9747 9.6667 14.3333 8.0251 14.3333 6C14.3333 3.9749 15.9747 2.3333 18 2.3333C19.5547 2.3333 20.8827 3.3008 21.416 4.6665");
/** Mũi tên vòng: cung vẽ từ đuôi tới đầu, d âm là rút đuôi; di: dời tâm và độ to; "ho" là khoảng hở tròn Fill Duo. */
export const vongTen = (r, d, di) => { const o = "18 6"; return { dau: { o, r, ...di }, cung: { o, r, d, ...di }, ho: { o, ...di } }; };
export default {
  y: "Mũi tên vòng vặn ngược rút đuôi lấy đà rồi quay trọn một vòng, đầu tên quét xuống ép khay lún và gạt khay dạt sang trái, qua rồi thì khay bật cao trượt về chỗ",
  spec: spec(1000, {
    ...vongTen("135O -24, 160L -24, 665S 367, 780G 358.5, 890G 360", "135O -.3, 420L -.3, 690S 0", { s: "135O .93, 640L .93, 840G .985, 970G .99, 998L .99, 999L 1", tx: "135O -.75, 560L -.75, 790G -.1, 998L -.1, 999L 0", ty: "135O .75, 440L .75, 740G .1, 998L .1, 999L 0" }),
    khay: { o: "12 21.3333", ty: "160L 0, 290S .3, 390S 1.5, 445L 1.5, 590O 0", sy: "135O 1.02, 290S 1, 390S .86, 445L .86, 590O 1.06, 730G .99, 850G 1", tx: "320L 0, 465S -1.7, 505L -1.7, 700G .4, 850G 0" },
    mieng: { o: "12 15", up: "khay", ty: "290L 0, 405S .9, 450L .9, 585O -1, 740G .2, 870G 0" },
  }, { tron: true }),
  ve: khayVach({ vach: [["khay", "M10.6968 3.6667H6.3333C4.86 3.6667 3.6667 4.8613 3.6667 6.3333V27"]], vachD: [["khay", GIAYD]], ho: netDen("dau", DAU, 5) + den("ho", "M18-.6667a6.6667 6.6667 0 1 0 0 13.3333a6.6667 6.6667 0 1 0 0-13.3333") }, (c) => net("cung", CUNG, c) + net("dau", DAU, c)),
};
