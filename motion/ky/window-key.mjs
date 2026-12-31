import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { cuaSo, chamNhay } from "./window-download.mjs";
// Mẫu dấu chìa khoá như file-key: vòng chìa là đĩa trừ lỗ, hai phần dẹt riêng nên lúc vặn quanh thân nét vẫn dày đúng 1,5 (c là cos góc vặn).
const tron = (r) => `M15 ${19 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`, THAN = "M17.6667 19H23", RANG = "M21 19V21";
const chia = (c) => khoet(den("ruot", tron(1.6667)), mang("vong", tron(3.6667), c), "k") + net("chia", THAN, c) + net("rang", RANG, c);
const DUR = 900, T = 295, VAN = `${T}L 1, ${T + 110}S .6, ${T + 145}L .6, ${T + 265}S 1`, van = (f) => VAN.replace(/ ([\d.]+)(?=,|$)/g, (_, c) => ` ${f(+c).toFixed(3)}`);
const VE = cuaSo({
  vien: "M21.6667 15V6.3333C21.6667 4.8667 20.4733 3.6667 19 3.6667H5C3.5267 3.6667 2.3333 4.8667 2.3333 6.3333V17.6667C2.3333 19.1333 3.5267 20.3333 5 20.3333H8.3333",
  to: "M19 2.6667H5C2.9773 2.6667 1.3333 4.3107 1.3333 6.3333V17.6667C1.3333 19.6893 2.9773 21.3333 5 21.3333L8.3307 21.3267C8.8827 21.3267 9.3307 20.8787 9.3307 20.3267C9.3307 19.7747 8.8827 19.3267 8.3307 19.3267L5 19.3333C4.0813 19.3333 3.3333 18.5853 3.3333 17.6667V10.6667H20.6667V14.9983C20.6667 15.5503 21.1147 15.9983 21.6667 15.9983C22.2187 15.9983 22.6667 15.5503 22.6667 14.9983V6.3333C22.6667 4.3107 21.0227 2.6667 19 2.6667Z",
  // Lòng cửa sổ luồn dưới thanh tiêu đề 0,8 để lúc xô lệch không hở sọc.
  long: "M22.6667 16H19.8077C18.8071 14.3992 17.0296 13.3333 15 13.3333C11.8703 13.3333 9.3333 15.8704 9.3333 19C9.3333 19.8319 9.5125 20.6217 9.8345 21.3333H5C2.9751 21.3333 1.3333 19.6915 1.3333 17.6667V8.2667H22.6667V16Z",
  ho: den("chia", tron(5.5333)) + netDen("chia", THAN, 5.7333),
}, chia);
export default {
  y: "Chìa khoá lùi lại chúi mũi, cắm thẳng tới rồi vặn một nấc quanh thân, cửa sổ bị vặn xô lệch thành hình bình hành theo tay chìa, chìa vặn về thì bật ngược một cái rồi vuông lại, hai chấm trên thanh tiêu đề nháy lần lượt",
  spec: spec(DUR, {
    // Chìa chạm mép phải nên lúc động giữ lùi vào 0,12.
    chia: { o: "15 19", tx: `2L -.16, 165O -1.8667, 200L -1.8667, ${T}F -.16, 800L -.16, 898G -.1333, 899L 0`, ty: `165O -1.6667, 200L -1.6667, ${T}F -.1333, ${T + 145}L -.1333, ${T + 265}G 0`, r: `165O 10, 200L 10, ${T}F 0, ${T + 110}G 2, ${T + 145}L 2, ${T + 265}G -2.5, 700G 0` },
    vong: { o: "15 19", up: "chia", sy: van((c) => (2 * c + 0.75) / 2.75) },
    ruot: { o: "15 19", up: "chia", sy: van((c) => (2 * c - 0.75) / 1.25) },
    rang: { o: "21 19", up: "chia", d: van((c) => (1 - c) * 1.5) },
    khung: { o: "12 15.3333", k: `${T + 20}L 0, ${T + 135}S 7.5, ${T + 160}L 7.5, ${T + 295}S -3, 720S .8, 830S 0` },
    ...chamNhay(T + 30, T + 110),
  }, { tron: true }),
  // Hai chấm ở bản outline của icon này mang màu 2, khác các cửa sổ kia.
  ve: { ...VE, outline: VE.outline.replace(/<path data-part="(c[12])" fill="currentColor"/g, '<path data-color="color-2" data-part="$1" style="fill:var(--hi-c2,currentColor)"') },
};
