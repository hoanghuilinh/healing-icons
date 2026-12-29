import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 12.153V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H6.3506", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25";
const tron = (r) => `M11.25 ${15.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 15.25H17.25", RANG = "M15.75 15.25V16.75";
// Mẫu dấu chìa khoá: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const van = (f, moc = "300L 1, 410S .47, 445L .47, 570S 1") => moc.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở 1,5 đi theo chìa, cộng góc khuyết vốn có của trang (đi theo trang, nhỏ hơn 0,15 để hai mép không chồng khít làm sậm nét).
const HO = (y = 13) => den("than", tron(4.1) + `M11.25 ${y + 0.1}H19V19H8.5V17z`) + den("chia", tron(4.25)) + netDen("chia", THAN, 4.5);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, trang giấy giật nghiêng theo cú vặn, góc giấy gập hé lên",
  spec: spec(900, {
    chia: { o: "11.25 15.25", tx: "2L -.1, 165O -1.4, 200L -1.4, 300F .05, 455L .05, 600G -.1, 897L -.1, 899L 0", ty: "2L -.1, 165O -1.3, 200L -1.3, 300F -.9, 455L -.9, 600G -.1, 897L -.1, 899L 0", r: "165O 14, 455L 14, 600G -2.5, 750G 0" },
    vong: { o: "11.25 15.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 15.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 15.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "9 17", r: "345L 0, 455O -5.5, 480L -5.5, 640G 1, 790G 0", tx: "345L 0, 455O -.3, 480L -.3, 640G 0" },
    ...gap(900, "355L 1, 470O .43, 640G 1.08, 790G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + chia(2),
    "outline-duo": nenDuo(HO(12.6)) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + chia(1),
    fill: trangTo(HO() + netDen("than", L1) + netDen("than", L2)) + chia(2),
    "fill-duo": trangDuo(HO()) + net("than", L1) + net("than", L2) + chia(1),
  },
};
