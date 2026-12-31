import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19.6667H23", RANG = "M21 19.6667V21.6667";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 335, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, vai người bị vặn xoắn theo, đầu ngoái ngược lại rồi bật về thẳng",
  spec: spec(DUR, {
    chia: { o: "15 19.6667", tx: "2L -.1333, 165O -1.3333, 200L -1.3333, 300F -.1333, 455L -.1333, 600G -.16, 798L -.16, 899G 0", ty: "165O -.6667, 200L -.6667, 300F -.6667, 455L -.6667, 600G 0", r: "165O 10, 200L 10, 300F 3.5, 455L 3.5, 600G -4, 750G 0" },
    vong: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19.6667", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19.6667", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "12 22.6667" },
    vai: { o: "12 22.6667", up: "than", k: `${T}L 0, 440O 11, 480L 11, 640G -2, 790G 0`, tx: `${T}L 0, 440O -.2667, 480L -.2667, 640G 0` },
    mat: { o: "12 6", up: "than", tx: `${T}L 0, 440O 1.6, 480L 1.6, 650G -.6667, 810G 0`, ty: `${T}L 0, 440O .4, 480L .4, 650G -.1333, 810G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M13.5628 13.1653C13.0548 13.0683 12.5364 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C6.4931 20.9528 7.4808 21.2015 8.5856 21.3832", ho: den("than", tron(5.4667) + "M17.3333 10.6667V25.3333H26.6667V10.6667z") + den("chia", tron(5.6667)) + netDen("chia", THAN, 6) }, chia),
};
