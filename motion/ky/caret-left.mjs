import { spec } from "./_dung.mjs";
import { bepMui, DON, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Gốc của caret lớn đứng một mình, lăn trên góc đáy như vật có chân. nga(D, { r, tx }, mui, quang): mui là độ thụt của mũi (âm là mũi rướn dài ra, giữ cho hướng trái rõ lúc nghiêng), chân là góc phải dưới.
// caret-right: đổi H = 270, path, và dấu của r, tx; góc chân là góc trái dưới.
export const T = hinhTam(90, DON), D = 900, TR = { tron: true };
/** Tâm bo của góc phải dưới: chỗ tam giác tựa khi ngả ra sau và khi chúi tới. */
export const CHAN = "16.333 18.7";
export const nga = (D, k, mui, quang, chan = CHAN, hinh = T) => spec(D, tamGiac(D, hinh, "t", { o: chan, ...k }, bepMui({ mui: hamMoc(mui, D) }), quang), TR);
export default {
  y: "Tam giác ngả người ra sau trên góc đáy, chới với ở điểm thăng bằng một nhịp, rồi đổ ập chúi mũi về bên trái, trượt tới và ngồi phịch lại",
  spec: nga(D, { r: "195S 8, 260S 8.8, 420F -9, 465L -9, 670S 2.5, 840G 0", tx: "195S 1.9, 260S 2.1, 540G -2.3, 715S .4, 860G 0" }, "270L 0, 400F -.7, 525S .5, 680G 0", [269, 681]),
  ve: veTam({
    net: "M5.0547 13.1267 15.6187 19.8267C16.5067 20.3893 17.6667 19.752 17.6667 18.7V5.3C17.6667 4.2493 16.5067 3.6107 15.6187 4.1733L5.0547 10.8733C4.2293 11.3973 4.2293 12.6013 5.0547 13.1253V13.1267Z",
    to: "M17.4587 3.256c-.7453-.412-1.656-.384-2.3747.0733L4.5187 10.0293c-.6787.4307-1.0827 1.1667-1.0827 1.9707s.4053 1.54 1.0827 1.9707l10.5653 6.7c.3813.2413.8147.3613 1.2493.3613.3867 0 .7747-.096 1.1253-.2893.7453-.4107 1.208-1.1933 1.208-2.044V5.3013c0-.8507-.4627-1.6347-1.208-2.044Z",
  }, "t", { T }),
};
