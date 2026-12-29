import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { nguoi } from "./user-alert.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.75H17.25", RANG = "M15.75 14.75V16.25";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 335, VAN = "300L 1, 410S .6, 445L .6, 570S 1", van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, vai người bị vặn xoắn theo, đầu ngoái ngược lại rồi bật về thẳng",
  spec: spec(DUR, {
    chia: { o: "11.25 14.75", tx: "2L -.1, 165O -1, 200L -1, 300F -.1, 455L -.1, 600G -.12, 798L -.12, 899G 0", ty: "165O -.5, 200L -.5, 300F -.5, 455L -.5, 600G 0", r: "165O 10, 200L 10, 300F 3.5, 455L 3.5, 600G -4, 750G 0" },
    vong: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.75", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.75", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "9 17" },
    vai: { o: "9 17", up: "than", k: `${T}L 0, 440O 11, 480L 11, 640G -2, 790G 0`, tx: `${T}L 0, 440O -.2, 480L -.2, 640G 0` },
    mat: { o: "9 4.5", up: "than", tx: `${T}L 0, 440O 1.2, 480L 1.2, 650G -.5, 810G 0`, ty: `${T}L 0, 440O .3, 480L .3, 650G -.1, 810G 0` },
  }, { tron: true }),
  ve: nguoi({ vai: "M10.1721 9.874C9.79109 9.8012 9.40229 9.7505 8.99999 9.7505C6.44899 9.7505 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C4.86979 15.7146 5.61059 15.9011 6.43919 16.0374", ho: den("than", tron(4.1) + "M13 8V19H20V8z") + den("chia", tron(4.25)) + netDen("chia", THAN, 4.5) }, chia),
};
