import { spec, mang, den } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { veLai, quayLai } from "./file-refresh.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 545;
const DIA = (part, r) => den(part, `M18 ${18.6673 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Hai bản tô: mũi tên là một mảng liền của hình gốc.
const LAID = "M22.6667 14.334C22.6667 13.7817 22.2189 13.334 21.6667 13.334C21.1144 13.334 20.6667 13.7817 20.6667 14.334V14.8375C19.9112 14.3103 18.9923 14.0007 18 14.0007C15.4224 14.0007 13.3333 16.0897 13.3333 18.6673C13.3333 21.2449 15.4224 23.334 18 23.334C19.3373 23.334 20.5451 22.7693 21.394 21.8696C21.7731 21.4679 21.7547 20.8349 21.3529 20.456C20.9512 20.0769 20.3183 20.0953 19.9393 20.4971C19.4523 21.0133 18.764 21.334 18 21.334C16.5269 21.334 15.3333 20.1404 15.3333 18.6673C15.3333 17.1943 16.5269 16.0007 18 16.0007C18.6753 16.0007 19.2929 16.252 19.7637 16.6673H18.3333C17.7811 16.6673 17.3333 17.1151 17.3333 17.6673C17.3333 18.2196 17.7811 18.6673 18.3333 18.6673H21.6667C22.2189 18.6673 22.6667 18.2196 22.6667 17.6673V14.334Z";
// Người bị cuốn theo: thân trên đảo đúng một vòng cùng chiều mũi tên, đi từ đáy vòng qua trái, lên, sang phải rồi về đáy. Đầu trễ hơn vai.
const [A, B] = [225, 650], goc = (t) => { const u = Math.min(1, Math.max(0, (t - A) / (B - A))); return 2 * Math.PI * (0.5 * u + 0.5 * u * u * (3 - 2 * u)); };
const du = (t) => (t > B && t < B + 170 ? Math.sin((Math.PI * (t - B)) / 170) ** 2 : 0);
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn thân trên người đảo một vòng theo, đầu xoay trễ hơn vai, mũi tên khớp lại thì người đứng vững",
  spec: spec(DUR, {
    lai: quayLai(DUR, 18, 18.6673, T),
    than: khung(DUR, "12 22.6667", undefined, (t) => { const g = goc(t); return { r: -5 * Math.sin(g) - 0.7 * du(t), ty: -0.3467 * (1 - Math.cos(g)) }; }),
    // Khoảng hở quanh dấu ở hai bản tô là một vòng tròn trơn, nới rộng lúc mũi tên quét qua vai nên mũi tên không gặm vào mép vai.
    ho: { o: "18 18.6673", s: "290L 1, 370G 1.1, 450L 1.1, 560G 1" },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "340L 0, 410G .3, 480L .3, 580G 0"),
    mat: khung(DUR, "12 6", "than", (t) => { const g = goc(t - 45); return { tx: -0.9333 * Math.sin(g) - 0.2 * du(t - 45), ty: -0.1733 * (1 - Math.cos(g)) }; }),
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M12.7987 13.0511C12.5361 13.0211 12.2708 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6876C7.0425 21.1261 8.8451 21.5027 10.9224 21.6101",
    than: "M10.1215 13.2136C7.5487 13.8076 5.4356 15.5955 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6876C7.0425 21.1261 8.8451 21.5027 10.9224 21.6101",
    dau: "M10.1215 13.2136C10.7249 13.0743 11.3537 13.0007 12 13.0007C12.2708 13.0007 12.5361 13.0211 12.7987 13.0511",
    ho: DIA("ho", 6.6667) + DIA("vai", 6.5067),
  }, (c, s) => (/fill/.test(s) ? mang("lai", LAID, c) : veLai(18, 18.6673, c))),
};
