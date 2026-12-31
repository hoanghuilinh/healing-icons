import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const CANG = "M7 11V6.6667a4.3333 4.3333 0 0 1 8.6667 0V11", VIEN = "M19 14.638V13.6667a2.6667 2.6667 0 0 0-2.6667-2.6667H6.3333a2.6667 2.6667 0 0 0-2.6667 2.6667V19a2.6667 2.6667 0 0 0 2.6667 2.6667H8.3404";
// Mảng thân đã khuyết sẵn quanh chìa như hình gốc, đi theo thân.
const NEN = "M16.3333 11C17.8061 11 19 12.1939 19 13.6667L18.3984 15.4049C17.4013 14.5312 16.0965 14 14.6667 14C11.5371 14 9 16.5369 9 19.6667C9 20.2472 9.0878 20.8072 9.25 21.3347L6.3333 21.6667C4.8606 21.6667 3.6667 20.4728 3.6667 19V13.6667C3.6667 12.1939 4.8606 11 6.3333 11H16.3333Z";
const TO = "M6.3333 10C4.3076 10 2.6667 11.6417 2.6667 13.6667V19C2.6667 21.0249 4.3076 22.6667 6.3333 22.6667H9.8584C9.3144 21.7967 9 20.7684 9 19.6667C9 16.5369 11.5371 14 14.6667 14C16.6963 14 18.4737 15.0659 19.4744 16.6667H20V13.6667C20 11.6417 18.3591 10 16.3333 10H6.3333Z";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M14.6667 ${19.6667 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.3333 19.6667H22.6667", RANG = "M20.6667 19.6667V21.6667";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 920, T = 255, MO = 300, SAP = 555, VAN = `${T}L 1, 355S .6, 450L .6, ${SAP}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở đi theo chìa, nhỏ hơn 0,15 để không chồng khít lên góc khuyết vốn có.
const HO = den("chia", tron(5.4667)) + netDen("chia", THAN, 5.6);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, càng khoá bật mở, chìa vặn về thì càng sập mạnh xuống, ổ khoá lún một nhịp",
  spec: spec(DUR, {
    chia: { o: "14.6667 19.6667", tx: `130O -1.9333, 160L -1.9333, ${T}F 0`, ty: `130O -1.4667, 160L -1.4667, ${T}F 0, 355O .2, 450L .2, ${SAP}G 0`, r: `130O 18, 160L 18, ${T}F 0, 450L 0, ${SAP + 15}G -4, 720G 0` },
    vong: { o: "14.6667 19.6667", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "14.6667 19.6667", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "20.6667 19.6667", up: "chia", d: van((c) => (1 - c) * 1.5) },
    than: { o: "11.3333 22.6667", r: `${T}L 0, 375O -3.5, 450L -3.5, ${SAP}F 0, ${SAP + 75}O 1.6, 760G 0`, ty: `${T}L 0, 330O .6, ${SAP}L .6, ${SAP + 65}O .6667, 790G 0`, sy: `${SAP}L 1, ${SAP + 65}O .88, ${SAP + 85}L .88, 800P 1` },
    cang: { o: "15.6667 11", up: "than", r: `${MO}L 0, 420P 26, 460G 25.5, ${SAP}F 0` },
  }, { tron: true }),
  ve: {
    outline: net("cang", CANG) + net("than", VIEN) + chia(2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("cang", CANG) + net("than", VIEN) + chia(1),
    fill: net("cang", CANG, 2) + khoet(HO, mang("than", TO)) + chia(2),
    // Chân càng thò vào thân bị che: nghiêng tới đâu mép vẫn khít thân.
    "fill-duo": khoet(HO, mang("than", TO, 2, 'opacity=".4"')) + khoet(den("than", TO), net("cang", CANG), "c") + chia(1),
  },
};
