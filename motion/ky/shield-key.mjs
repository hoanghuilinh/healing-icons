import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thanKhien } from "./shield-alert.mjs";
const VIEN = "M15.25 6.25V4.48C15.25 4.045 14.969 3.66 14.555 3.528L9.305 1.848C9.107 1.785 8.894 1.785 8.695 1.848L3.445 3.528C3.031 3.661 2.75 4.045 2.75 4.48V11C2.75 14.03 7.434 15.749 8.692 16.155C8.895 16.221 9.105 16.221 9.308 16.155C10.17 15.876 12.642 14.98 14.112 13.469";
const NEN = "M9.30469 1.84838C9.1058 1.78545 8.8932 1.78545 8.69531 1.84838L3.44531 3.52807C3.03131 3.66007 2.75 4.04522 2.75 4.48022V10.9997C2.75 14.0297 7.43438 15.748 8.69238 16.155C8.89516 16.2209 9.10484 16.2209 9.30762 16.155C9.74536 16.0134 12.9328 14.4108 14.1088 13.4591L13.7483 12.8288C12.8057 13.3573 11.7961 13.4997 10.5 13.4997C8.15281 13.4997 6.25 11.597 6.25 9.24975C6.25014 6.90265 8.15287 4.99975 10.5 4.99975C12.5565 4.99975 13.8497 5.65997 14.6445 6.68142C15.2511 7.46109 15.2501 4.73438 15.25 4.4874V4.48022C15.25 4.04622 14.9687 3.66107 14.5547 3.52807L9.30469 1.84838Z";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M10.5 ${9.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M12.5 9.25H17", RANG = "M15.5 9.25V10.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 145}L .6, ${T + 265}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở 1,5 đi theo chìa nên khe luôn đều dù khiên xoay; riêng góc khuyết quanh răng chìa có thêm một nửa vòng đi theo khiên, để chìa lùi vào thì mép khiên không lòi mũi nhọn; nền outline-duo đã khuyết sẵn nên phần đi theo chìa hẹp hơn 0,15.
const ho = (b) => den("khien", "M13.4 10.75a2.1 2.1 0 0 0 4.2 0z") + den("chia", tron(4.25 - b)) + netDen("chia", THAN, 4.5 - 2 * b) + netDen("chia", RANG, 4.5 - 2 * b);
const ve = (b) => thanKhien({ vien: VIEN, nen: NEN, ho: ho(b) }, chia);
export default {
  y: "Chìa khoá lùi sâu vào ổ ở giữa khiên, cắm phập tới rồi vặn một nấc, cả khiên bị vặn xoay theo quanh chìa như lõi khoá, chìa vặn về thì khiên xoay trả lại và đứng thẳng",
  spec: spec(DUR, {
    chia: { o: "10.5 9.25", tx: `165O -1.6, 200L -1.6, ${T}F .1, ${T + 145}L .1, ${T + 265}G 0`, ty: `165O .35, 200L .35, ${T}F 0`, r: `165O -6, 200L -6, ${T}F 0, ${T + 110}G -3, ${T + 145}L -3, ${T + 265}G 2, 700G 0` },
    vong: { o: "10.5 9.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "10.5 9.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.5 9.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    khien: { o: "10.5 9.25", r: `${T + 20}L 0, ${T + 135}S -12, ${T + 160}L -12, ${T + 295}S 2, 725S -.6, 830S 0`, tx: `${T}L 0, ${T + 80}O .7, ${T + 160}L .7, ${T + 295}S 0` },
  }, { tron: true }),
  ve: { ...ve(0), "outline-duo": ve(0.15)["outline-duo"] },
};
