import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { oNhap, goCham } from "./input-password-alert.mjs";
const RANG = "M13.75 10.5V11.5M16.0481 11.452L15.3411 12.159M17 13.75H16M16.0481 16.048L15.3411 15.341M13.75 17V16M11.452 16.048L12.159 15.341M10.5 13.75H11.5M11.452 11.452L12.159 12.159", VANH = "M13.75 15.75a2 2 0 1 0 0-4a2 2 0 1 0 0 4";
const dia = (part, r) => den(part, `M13.75 ${13.75 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Khoảng hở lúc nghỉ có múi quanh từng răng, đi theo ô; lúc bánh quay thì thêm một đĩa trơn đi theo bánh, nên mép ô không rung theo răng.
const HO = dia("rang", 4.87) + dia("khung", 4.5) + netDen("khung", RANG, 4.5), banh = (c) => net("rang", RANG, c) + net("rang", VANH, c);
// Bánh răng quay y như file-settings và window-settings: trọn một vòng, tốc độ gần đều, mỗi khung quay dưới 15 độ (một phần ba bước răng).
const DUR = 960, [T0, T1, A, B, N, H] = [110, 625, -16, 366, 24, 0.15];
const toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quay = Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ");
const LAN = "160L 0, 380G -.2, 560G -.2, 720G 0";
// Ô nghiêng lên thì hai chấm trượt dồn về đầu thấp như con chạy; ô tụt xuống thì chấm còn lơ lửng một nhịp rồi rơi theo.
const truot = (i) => ({ tx: `300L 0, 520G ${-0.85 - i * 0.55}, 635L ${-0.85 - i * 0.55}, ${800 + i * 25}G 0`, ty: `650L 0, ${725 - i * 15}O -.8, ${835 - i * 15}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, bánh răng vặn ngược lấy đà rồi quay trọn một vòng, răng đội ô mật khẩu nâng dần lên và nghiêng, hai chấm trượt dồn về đầu thấp như con chạy, bánh khớp lại thì ô tụt về chỗ",
  spec: spec(DUR, {
    khung: { o: "1.75 13.25", ty: "180L 0, 380S -.9, 600L -1.2, 635L -1.2, 770G .1, 885G 0", r: "180L 0, 380S -2.6, 600L -3.4, 635L -3.4, 770G .3, 885G 0" },
    ...goCham([5.5, 9], { tu: 5, tre: 75, them: truot }),
    ...goCham([5, 8.5], { tu: 5, tre: 75, them: truot, ten: "d" }),
    rang: { o: "13.75 13.75", r: `${T0}O ${A}, ${quay}, 760G 360`, s: "110O .9, 150L .9, 390G 1.04, 560G 1.04, 700G .98, 820G 1", tx: LAN, ty: LAN },
  }, { tron: true }),
  ve: (() => { const o = oNhap({ y: 8.48169, x: 7.55359, chamD: [5, 8.5], nen: HO, ho: HO }); return { outline: o.outline + banh(2), "outline-duo": o["outline-duo"] + banh(1), fill: o.fill + banh(2), "fill-duo": o["fill-duo"] + banh(1) }; })(),
};
