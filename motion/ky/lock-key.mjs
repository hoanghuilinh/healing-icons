import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const CANG = "M5.25 8.25V5a3.25 3.25 0 0 1 6.5 0V8.25", VIEN = "M14.25 10.9785V10.25a2 2 0 0 0-2-2H4.75a2 2 0 0 0-2 2V14.25a2 2 0 0 0 2 2H6.25529";
// Mảng thân đã khuyết sẵn quanh chìa như hình gốc, đi theo thân.
const NEN = "M12.25 8.25C13.3546 8.25 14.25 9.14543 14.25 10.25L13.7988 11.5537C13.051 10.8984 12.0724 10.5 11 10.5C8.65281 10.5 6.75 12.4027 6.75 14.75C6.75 15.1854 6.81585 15.6054 6.9375 16.001L4.75 16.25C3.64543 16.25 2.75 15.3546 2.75 14.25V10.25C2.75 9.14543 3.64543 8.25 4.75 8.25H12.25Z";
const TO = "M4.75 7.5C3.23069 7.5 2 8.73128 2 10.25V14.25C2 15.7687 3.23069 17 4.75 17H7.39377C6.9858 16.3475 6.75 15.5763 6.75 14.75C6.75 12.4027 8.65281 10.5 11 10.5C12.5222 10.5 13.8553 11.2994 14.6058 12.5H15V10.25C15 8.73128 13.7693 7.5 12.25 7.5H4.75Z";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11 ${14.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13 14.75H17", RANG = "M15.5 14.75V16.25";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 920, T = 255, MO = 300, SAP = 555, VAN = `${T}L 1, 355S .6, 450L .6, ${SAP}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở đi theo chìa, nhỏ hơn 0,15 để không chồng khít lên góc khuyết vốn có.
const HO = den("chia", tron(4.1)) + netDen("chia", THAN, 4.2);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, càng khoá bật mở, chìa vặn về thì càng sập mạnh xuống, ổ khoá lún một nhịp",
  spec: spec(DUR, {
    chia: { o: "11 14.75", tx: `130O -1.45, 160L -1.45, ${T}F 0`, ty: `130O -1.1, 160L -1.1, ${T}F 0, 355O .15, 450L .15, ${SAP}G 0`, r: `130O 18, 160L 18, ${T}F 0, 450L 0, ${SAP + 15}G -4, 720G 0` },
    vong: { o: "11 14.75", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11 14.75", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.5 14.75", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "8.5 17", r: `${T}L 0, 375O -3.5, 450L -3.5, ${SAP}F 0, ${SAP + 75}O 1.6, 760G 0`, ty: `${T}L 0, 330O .45, ${SAP}L .45, ${SAP + 65}O .5, 790G 0`, sy: `${SAP}L 1, ${SAP + 65}O .88, ${SAP + 85}L .88, 800P 1` },
    cang: { o: "11.75 8.25", up: "than", r: `${MO}L 0, 420P 26, 460G 25.5, ${SAP}F 0` },
  }, { tron: true }),
  ve: {
    outline: net("cang", CANG) + net("than", VIEN) + chia(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("cang", CANG) + net("than", VIEN) + chia(1),
    fill: net("cang", CANG, 2) + khoet(HO, mang("than", TO)) + chia(2),
    // Chân càng thò vào thân bị che: nghiêng tới đâu mép vẫn khít thân.
    "fill-duo": khoet(HO, mang("than", TO, 2, 'opacity=".4"')) + khoet(den("than", TO), net("cang", CANG), "c") + chia(1),
  },
};
