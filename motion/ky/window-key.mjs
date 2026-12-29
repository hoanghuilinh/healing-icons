import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M11.25 ${14.25 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M13.25 14.25H17.25", RANG = "M15.75 14.25V15.75";
const chia = (c) => khoet(den("ruot", tron(1.25)), mang("vong", tron(2.75), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 145}L .6, ${T + 265}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const VE = cuaSo({
  vien: "M16.25 11.25V4.75C16.25 3.65 15.355 2.75 14.25 2.75H3.75C2.645 2.75 1.75 3.65 1.75 4.75V13.25C1.75 14.35 2.645 15.25 3.75 15.25H6.25",
  to: "M14.25 2H3.75C2.233 2 1 3.233 1 4.75V13.25C1 14.767 2.233 16 3.75 16L6.248 15.995C6.662 15.995 6.998 15.659 6.998 15.245C6.998 14.831 6.662 14.495 6.248 14.495L3.75 14.5C3.061 14.5 2.5 13.939 2.5 13.25V8H15.5V11.2487C15.5 11.6627 15.836 11.9987 16.25 11.9987C16.664 11.9987 17 11.6627 17 11.2487V4.75C17 3.233 15.767 2 14.25 2Z",
  // Lòng cửa sổ luồn dưới thanh tiêu đề 0,8 để lúc xô lệch không hở sọc.
  long: "M17 12H14.8558C14.1053 10.7994 12.7722 10 11.25 10C8.90276 10 7 11.9028 7 14.25C7 14.8739 7.13441 15.4663 7.37586 16H3.75C2.23136 16 1 14.7686 1 13.25V6.2H17V12Z",
  ho: den("chia", tron(4.15)) + netDen("chia", THAN, 4.3),
}, chia);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, cửa sổ bị vặn xô lệch thành hình bình hành theo tay chìa, chìa vặn về thì bật ngược một cái rồi vuông lại, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Chìa chạm mép phải nên lúc động giữ lùi vào 0,12.
    chia: { o: "11.25 14.25", tx: `2L -.12, 165O -1.4, 200L -1.4, ${T}F -.12, 800L -.12, 898G -.1, 899L 0`, ty: `165O -1.25, 200L -1.25, ${T}F -.1, ${T + 145}L -.1, ${T + 265}G 0`, r: `165O 10, 200L 10, ${T}F 0, ${T + 110}G 2, ${T + 145}L 2, ${T + 265}G -2.5, 700G 0` },
    vong: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "11.25 14.25", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "15.75 14.25", up: "chia", d: van((c) => (1 - c) * 1.5) },
    khung: { o: "9 11.5", k: `${T + 20}L 0, ${T + 135}S 7.5, ${T + 160}L 7.5, ${T + 295}S -3, 720S .8, 830S 0` },
    ...chamNhay(T + 30, T + 110),
  }, { tron: true }),
  // Hai chấm ở bản outline của icon này mang màu 2, khác các cửa sổ kia.
  ve: { ...VE, outline: VE.outline.replace(/<path data-part="(c[12])" fill="currentColor"/g, '<path data-color="color-2" data-part="$1" style="fill:var(--hi-c2,currentColor)"') },
};
