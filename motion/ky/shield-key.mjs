import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { thanKhien } from "./shield-alert.mjs";
const VIEN = "M20.3333 8.3333V5.9733C20.3333 5.3933 19.9587 4.88 19.4067 4.704L12.4067 2.464C12.1427 2.38 11.8587 2.38 11.5933 2.464L4.5933 4.704C4.0413 4.8813 3.6667 5.3933 3.6667 5.9733V14.6667C3.6667 18.7067 9.912 20.9987 11.5893 21.54C11.86 21.628 12.14 21.628 12.4107 21.54C13.56 21.168 16.856 19.9733 18.816 17.9587";
const NEN = "M12.4063 2.4645C12.1411 2.3806 11.8576 2.3806 11.5937 2.4645L4.5937 4.7041C4.0417 4.8801 3.6667 5.3936 3.6667 5.9736V14.6663C3.6667 18.7063 9.9125 20.9973 11.5898 21.54C11.8602 21.6279 12.1398 21.6279 12.4102 21.54C12.9938 21.3512 17.2437 19.2144 18.8117 17.9455L18.3311 17.1051C17.0743 17.8097 15.7281 17.9996 14 17.9996C10.8704 17.9996 8.3333 15.4627 8.3333 12.333C8.3335 9.2035 10.8705 6.6663 14 6.6663C16.742 6.6663 18.4663 7.5466 19.526 8.9086C20.3348 9.9481 20.3335 6.3125 20.3333 5.9832V5.9736C20.3333 5.395 19.9583 4.8814 19.4063 4.7041L12.4063 2.4645Z";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M14 ${12.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M16.6667 12.3333H22.6667", RANG = "M20.6667 12.3333V14.3333";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 145}L .6, ${T + 265}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
// Khoảng hở 1,5 đi theo chìa nên khe luôn đều dù khiên xoay; riêng góc khuyết quanh răng chìa có thêm một nửa vòng đi theo khiên, để chìa lùi vào thì mép khiên không lòi mũi nhọn; nền outline-duo đã khuyết sẵn nên phần đi theo chìa hẹp hơn 0,15.
const ho = (b) => den("khien", "M17.8667 14.3333a2.8 2.8 0 0 0 5.6 0z") + den("chia", tron(5.6667 - b)) + netDen("chia", THAN, 6 - 2 * b) + netDen("chia", RANG, 6 - 2 * b);
const ve = (b) => thanKhien({ vien: VIEN, nen: NEN, ho: ho(b) }, chia);
export default {
  y: "Chìa khoá lùi sâu vào ổ ở giữa khiên, cắm phập tới rồi vặn một nấc, cả khiên bị vặn xoay theo quanh chìa như lõi khoá, chìa vặn về thì khiên xoay trả lại và đứng thẳng",
  spec: spec(DUR, {
    chia: { o: "14 12.3333", tx: `165O -2.1333, 200L -2.1333, ${T}F .1333, ${T + 145}L .1333, ${T + 265}G 0`, ty: `165O .4667, 200L .4667, ${T}F 0`, r: `165O -6, 200L -6, ${T}F 0, ${T + 110}G -3, ${T + 145}L -3, ${T + 265}G 2, 700G 0` },
    vong: { o: "14 12.3333", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "14 12.3333", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "20.6667 12.3333", up: "chia", d: van((c) => (1 - c) * 1.5) },
    khien: { o: "14 12.3333", r: `${T + 20}L 0, ${T + 135}S -12, ${T + 160}L -12, ${T + 295}S 2, 725S -.6, 830S 0`, tx: `${T}L 0, ${T + 80}O .9333, ${T + 160}L .9333, ${T + 295}S 0` },
  }, { tron: true }),
  ve: { ...ve(0), "outline-duo": ve(0.2)["outline-duo"] },
};
