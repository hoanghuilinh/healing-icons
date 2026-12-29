import { spec, mang, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { veLai, quayLai } from "./file-refresh.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 545;
const DIA = (part, r) => den(part, `M13.5 ${14.0005 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Hai bản tô: mũi tên là một mảng liền của hình gốc.
const LAID = "M17 10.7505C17 10.3363 16.6642 10.0005 16.25 10.0005C15.8358 10.0005 15.5 10.3363 15.5 10.7505V11.1281C14.9334 10.7327 14.2442 10.5005 13.5 10.5005C11.5668 10.5005 10 12.0673 10 14.0005C10 15.9337 11.5668 17.5005 13.5 17.5005C14.503 17.5005 15.4088 17.077 16.0455 16.4022C16.3298 16.1009 16.316 15.6262 16.0147 15.342C15.7134 15.0577 15.2387 15.0715 14.9545 15.3728C14.5892 15.76 14.073 16.0005 13.5 16.0005C12.3952 16.0005 11.5 15.1053 11.5 14.0005C11.5 12.8957 12.3952 12.0005 13.5 12.0005C14.0065 12.0005 14.4697 12.189 14.8228 12.5005H13.75C13.3358 12.5005 13 12.8363 13 13.2505C13 13.6647 13.3358 14.0005 13.75 14.0005H16.25C16.6642 14.0005 17 13.6647 17 13.2505V10.7505Z";
// Người bị cuốn theo: thân trên đảo đúng một vòng cùng chiều mũi tên, đi từ đáy vòng qua trái, lên, sang phải rồi về đáy. Đầu trễ hơn vai.
const [A, B] = [225, 650], goc = (t) => { const u = Math.min(1, Math.max(0, (t - A) / (B - A))); return 2 * Math.PI * (0.5 * u + 0.5 * u * u * (3 - 2 * u)); };
const du = (t) => (t > B && t < B + 170 ? Math.sin((Math.PI * (t - B)) / 170) ** 2 : 0);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn thân trên người đảo một vòng theo, đầu xoay trễ hơn vai, mũi tên khớp lại thì người đứng vững",
  spec: spec(DUR, {
    lai: quayLai(DUR, 13.5, 14.0005, T),
    than: khung(DUR, "9 17", undefined, (t) => { const g = goc(t); return { r: -5 * Math.sin(g) - 0.7 * du(t), ty: -0.26 * (1 - Math.cos(g)) }; }),
    // Khoảng hở quanh dấu ở hai bản tô là một vòng tròn trơn, nới rộng lúc mũi tên quét qua vai nên mũi tên không gặm vào mép vai.
    ho: { o: "13.5 14.0005", s: "290L 1, 370G 1.1, 450L 1.1, 560G 1" },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "340L 0, 410G .3, 480L .3, 580G 0"),
    mat: khung(DUR, "9 4.5", "than", (t) => { const g = goc(t - 45); return { tx: -0.7 * Math.sin(g) - 0.15 * du(t - 45), ty: -0.13 * (1 - Math.cos(g)) }; }),
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M9.599 9.7883C9.4021 9.7658 9.2031 9.75049 9 9.75049C6.449 9.75049 4.26098 11.2805 3.29098 13.4705C2.92598 14.2955 3.378 15.2444 4.238 15.5157C5.2819 15.8446 6.6338 16.127 8.1918 16.2076",
    than: "M7.5911 9.9102C5.6615 10.3557 4.0767 11.6966 3.291 13.4705C2.92598 14.2955 3.378 15.2444 4.238 15.5157C5.2819 15.8446 6.6338 16.127 8.1918 16.2076",
    dau: "M7.5911 9.9102C8.0437 9.8057 8.5153 9.7505 9 9.7505C9.2031 9.7505 9.4021 9.7658 9.599 9.7883",
    ho: DIA("ho", 5) + DIA("vai", 4.88),
  }, (c, s) => (/fill/.test(s) ? mang("lai", LAID, c) : veLai(13.5, 14.0005, c))),
};
