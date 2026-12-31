import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 16.204V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H8.4675", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
const tron = (r) => `M15 ${20.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 20.3333H23", RANG = "M21 20.3333V22.3333";
// Mẫu dấu chìa khoá: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const van = (f, moc = "300L 1, 410S .6, 445L .6, 570S 1") => moc.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở 1,5 đi theo chìa, cộng góc khuyết vốn có của trang (đi theo trang, nhỏ hơn 0,15 để hai mép không chồng khít làm sậm nét).
const HO = (y = 17.3333) => den("than", tron(5.4667) + `M15 ${y + 0.1333}H25.3333V25.3333H11.3333V22.6667z`) + den("chia", tron(5.6667)) + netDen("chia", THAN, 6);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, trang giấy giật nghiêng theo cú vặn, góc giấy gập hé lên",
  spec: spec(900, {
    chia: { o: "15 20.3333", tx: "2L -.1333, 165O -1.8667, 200L -1.8667, 300F -.1333, 455L -.1333, 600G -.1333, 897L -.1333, 899L 0", ty: "2L -.1333, 165O -.6667, 200L -.6667, 300F -.6667, 455L -.6667, 600G -.1333, 897L -.1333, 899L 0", r: "165O 5.5, 455L 5.5, 600G -2.5, 750G 0" },
    vong: { o: "15 20.3333", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 20.3333", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 20.3333", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "12 22.6667", r: "345L 0, 455O -5.5, 480L -5.5, 640G 1, 790G 0", tx: "345L 0, 455O -.4, 480L -.4, 640G 0" },
    ...gap(900, "355L 1, 470O .43, 640G 1.08, 790G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + chia(2),
    "outline-duo": nenDuo(HO(16.8)) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("than", L2) + chia(1),
    fill: trangTo(HO() + netDen("than", L1) + netDen("than", L2)) + chia(2),
    "fill-duo": trangDuo(HO()) + net("than", L1) + net("than", L2) + chia(1),
  },
};
