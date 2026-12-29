import { spec, net } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { oNhap, goCham } from "./input-password-alert.mjs";
const X1 = "M12.75 11.75L16.75 15.75", X2 = "M16.75 11.75L12.75 15.75", cheo = (c) => net("x1", X1, c) + net("x2", X2, c);
// Góc khuyết đi theo ô (nhỏ hơn 0,15) để lúc nét rút ngắn nền không mọc lại, phần còn lại đi theo từng nét.
const HO = netDen("x1", X1, 4.5) + netDen("x2", X2, 4.5) + netDen("khung", X1, 4.2) + netDen("khung", X2, 4.2);
const DUR = 950, A = 300, B = 480, CH = [5.5, 9, 12.5];
// Ô lắc qua lắc lại như lắc đầu; các chấm bị bỏ lại phía sau rồi dồn sang bên kia, trễ hơn ô nửa nhịp.
const xo = (i) => { const l = i * 8; return { tx: `${A}L 0, ${A + 55}O .3, ${B}G 0, ${B + 45 + l}O -.55, ${B + 145 + l}S .7, ${B + 245 + l}S -.5, ${B + 335 + l}S .2, ${B + 415}S 0` }; };
export default {
  y: "Ba chấm nảy lần lượt như đang gõ, hai nét chéo chém xuống lần lượt, nhát sau làm ô mật khẩu lắc ngang qua lại như lắc đầu báo sai, các chấm dồn qua dồn lại bên trong rồi yên",
  spec: spec(DUR, {
    khung: { o: "9 9", tx: `${A}L 0, ${A + 65}O -.5, ${B}G 0, ${B + 75}O .7, ${B + 165}S -.72, ${B + 260}S .45, ${B + 365}S 0`, r: `${A}L 0, ${A + 65}O -1.2, ${B}G 0, ${B + 75}O 2.2, ${B + 165}S -2.2, ${B + 260}S 1.3, ${B + 365}S 0` },
    ...goCham(CH, { tu: 0, tre: 55, them: xo }),
    // Nét rút về một mẩu ngắn tách hẳn khỏi nét kia, để giữa chừng hai nét không thành chữ Y.
    x1: { o: "14.75 13.75", d: `135O .84, 185L .84, ${A}F 0`, tx: `135O -.3, 185L -.3, ${A}F .3, ${A + 40}L .3, 460G 0`, ty: `135O -.3, 185L -.3, ${A}F .3, ${A + 40}L .3, 460G 0` },
    x2: { o: "14.75 13.75", d: `${A + 5}L 0, 385O .84, 400L .84, ${B}F 0`, tx: `${A + 5}L 0, 385O .12, 400L .12, ${B}F -.45, ${B + 45}L -.45, 650G 0`, ty: `${A + 5}L 0, 385O -.12, 400L -.12, ${B}F .45, ${B + 45}L .45, 650G 0` },
  }, { tron: true }),
  ve: (() => { const o = (cham) => oNhap({ y: 8.80182, x: 10.1681, cham, nen: HO, ho: HO }), ba = o(CH), hai = o(CH.slice(0, 2)); // hai bản Duo gốc chỉ có hai chấm
    return { outline: ba.outline + cheo(2), "outline-duo": hai["outline-duo"] + cheo(1), fill: ba.fill + cheo(2), "fill-duo": hai["fill-duo"] + cheo(1) }; })(),
};
