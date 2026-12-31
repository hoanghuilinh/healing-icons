import { spec, net, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { oNhap, goCham } from "./input-password-alert.mjs";
const RANG = "M18.3333 14V15.3333M21.3975 15.2693L20.4548 16.212M22.6667 18.3333H21.3333M21.3975 21.3973L20.4548 20.4547M18.3333 22.6667V21.3333M15.2693 21.3973L16.212 20.4547M14 18.3333H15.3333M15.2693 15.2693L16.212 16.212", VANH = "M18.3333 21a2.6666 2.6666 0 1 0 0-5.3333a2.6666 2.6666 0 1 0 0 5.3333";
const dia = (part, r) => den(part, `M18.3333 ${18.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`);
// Khoảng hở lúc nghỉ có múi quanh từng răng, đi theo ô; lúc bánh quay thì thêm một đĩa trơn đi theo bánh, nên mép ô không rung theo răng.
const HO = dia("rang", 6.4933) + dia("khung", 6) + netDen("khung", RANG, 6), banh = (c) => net("rang", RANG, c) + net("rang", VANH, c);
// Bánh răng quay y như file-settings và window-settings: trọn một vòng, tốc độ gần đều, mỗi khung quay dưới 15 độ (một phần ba bước răng).
const DUR = 960, [T0, T1, A, B, N, H] = [110, 625, -16, 366, 24, 0.15];
const toc = (u) => (u < H ? (u * u) / (2 * H) : u > 1 - H ? 1 - H - ((1 - u) * (1 - u)) / (2 * H) : u - H / 2) / (1 - H);
const quay = Array.from({ length: N }, (_, i) => { const u = (i + 1) / N; return `${Math.round(T0 + (T1 - T0) * u)}L ${(A + (B - A) * toc(u)).toFixed(1)}`; }).join(", ");
const LAN = "160L 0, 380G -.2667, 560G -.2667, 720G 0";
// Ô nghiêng lên thì hai chấm trượt dồn về đầu thấp như con chạy; ô tụt xuống thì chấm còn lơ lửng một nhịp rồi rơi theo.
const truot = (i) => ({ tx: `300L 0, 520G ${-1.1333 - i * 0.7333}, 635L ${-1.1333 - i * 0.7333}, ${800 + i * 25}G 0`, ty: `650L 0, ${725 - i * 15}O -1.0667, ${835 - i * 15}G 0` });
export default {
  y: "Hai chấm nảy lần lượt như đang gõ, bánh răng vặn ngược lấy đà rồi quay trọn một vòng, răng đội ô mật khẩu nâng dần lên và nghiêng, hai chấm trượt dồn về đầu thấp như con chạy, bánh khớp lại thì ô tụt về chỗ",
  spec: spec(DUR, {
    khung: { o: "2.3333 17.6667", ty: "180L 0, 380S -1.2, 600L -1.6, 635L -1.6, 770G .1333, 885G 0", r: "180L 0, 380S -2.6, 600L -3.4, 635L -3.4, 770G .3, 885G 0" },
    ...goCham([7.3333, 12], { tu: 5, tre: 75, them: truot }),
    ...goCham([6.6667, 11.3333], { tu: 5, tre: 75, them: truot, ten: "d" }),
    rang: { o: "18.3333 18.3333", r: `${T0}O ${A}, ${quay}, 760G 360`, s: "110O .9, 150L .9, 390G 1.04, 560G 1.04, 700G .98, 820G 1", tx: LAN, ty: LAN },
  }, { tron: true }),
  ve: (() => { const o = oNhap({ y: 11.3089, x: 10.0715, chamD: [6.6667, 11.3333], nen: HO, ho: HO }); return { outline: o.outline + banh(2), "outline-duo": o["outline-duo"] + banh(1), fill: o.fill + banh(2), "fill-duo": o["fill-duo"] + banh(1) }; })(),
};
