import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { DAU, DAUT, THAN, THANT, THAND, dia, ngoai } from "./circle-user-check.mjs";
// Vạch cấm chạy hết khung nên không xoay được: nó chém dọc theo chính nó. Hình xẻ theo vạch thành nửa trên ("tren", dính vạch) và nửa dưới ("duoi", hở vạch 1,5).
const VACH = "M16 2L2 16", V1 = "M3.8735 14.1265C2.5615 12.8145 1.75 11.002 1.75 9C1.75 4.9959 4.9959 1.75 9 1.75C11.002 1.75 12.8145 2.5615 14.1265 3.8735", V2 = "M15.7898 6.4526C16.0873 7.2451 16.25 8.1036 16.25 9C16.25 13.0041 13.0041 16.25 9 16.25C8.1035 16.25 7.2451 16.0873 6.4525 15.7898";
const D1 = "M8.3561 9.6441C7.5674 9.3761 7 8.6293 7 7.75C7 6.6454 7.8954 5.75 9 5.75C9.8793 5.75 10.626 6.3174 10.8941 7.1061", T2 = "M9.892 12.3498C11.314 12.6736 12.4474 13.7548 12.846 15.147L13.55 17.6L13.9 21";
// Các đoạn bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, và đứt từ chỗ lưỡi chém đi qua lan ra.
const N1 = "M15.7898 6.4526C15.4231 5.4757 14.8537 4.6007 14.1265 3.8735", N2 = "M3.8735 14.1265C4.6007 14.8537 5.4757 15.4231 6.4525 15.7898", ND = "M8.3561 9.6441A2 2 0 0 0 10.8941 7.1061", NT = "M5.154 15.147C5.633 13.474 7.173 12.25 9 12.25C9.306 12.25 9.604 12.2842 9.892 12.3498";
// Nửa trên lấn qua đường chém 0,5 (khuất dưới vạch), nửa dưới lấn ngược lên 1,3, nên lúc liền không hở sọc.
const CAT1 = den("tren", "M58.7 -40V58.7H-40z"), CAT2 = den("duoi", "M56.1 -40H-40V56.1z");
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3.75" d="M17.7651 0.7651L0.7651 17.7651"/>', HO = den("ho", "M61.182 -40H-40V61.182z");
// Mũi nhọn của mảng nhạt thò ra sau đầu nét vai lúc vai bị kéo đi: cắt sát đầu nét.
const MUI = den("ho", "M5 11.5H9.35L8.95 12.9V15H5z");
const hai = (tren, duoi, k = "") => khoet(CAT1, tren, "t" + k) + khoet(CAT2 + KHE + HO, duoi, "d" + k);
// Nửa vành trên lấy đúng nét web đang vẽ (cung nửa vòng làm tròn số nên lệch 0,05 so với vành tròn đều).
const VANH = "M1 9.0005C1 4.5823 4.5817 1.0005 9 1.0005C13.4183 1.0005 17 4.5823 17 9.0005C17 13.4187 13.4183 17.0005 9 17.0005C4.5817 17.0005 1 13.4187 1 9.0005ZM9 2.5005C5.4102 2.5005 2.5 5.4107 2.5 9.0005C2.5 12.5903 5.4102 15.5005 9 15.5005C12.5898 15.5005 15.5 12.5903 15.5 9.0005C15.5 5.4107 12.5898 2.5005 9 2.5005Z", VANH1 = "M4.404 13.596a6.5 6.5 0 0 1 9.192-9.192l1.06-1.06A8 8 0 0 0 3.343 14.657z";
const DUR = 860, T = 355;
export default {
  y: "Vạch cấm rút về góc và giơ lên cho vòng tròn cùng người liền lại, rồi chém phập một đường xẻ đôi, hai nửa bật tách ra, đầu và vai bị kéo xuôi theo nhát chém rồi khớp về",
  spec: spec(DUR, {
    vach: { o: "9 9", d: `20L 0, 195G .96, 225L .96, ${T}F 0`, tx: `20L 0, 195G .9, 225L .9, ${T}F -.1, 435O -.6, 610G .1, 730G 0`, ty: `20L 0, 195G -.9, 225L -.9, ${T}F .1, 435O .6, 610G -.1, 730G 0` },
    tren: { o: "9 9", tx: `${T}L 0, 455O -.35, 490L -.35, 700G 0`, ty: `${T}L 0, 455O -.35, 490L -.35, 700G 0` },
    duoi: { o: "9 9", tx: `${T}L 0, 455O .7, 490L .7, 650G -.12, 775G 0`, ty: `${T}L 0, 455O .7, 490L .7, 650G -.12, 775G 0` },
    ho: { o: "9 9", up: "duoi", op: `0L 1, 1L 0, ${T}L 0, ${T + 1}L 1` },
    dau1: { o: "9 7.75", up: "tren", tx: `${T}L 0, 470O -.75, 505L -.75, 670G .15, 800G 0`, ty: `${T}L 0, 470O .75, 505L .75, 670G -.15, 800G 0` },
    dau2: { o: "9 7.75", up: "duoi", op: `0L 1, ${T}L 1, ${T + 1}L 0, ${DUR - 1}L 0, ${DUR}L 1` },
    than: { o: "9 15", up: "duoi", tx: `${T}L 0, 480O -.5, 515L -.5, 680G .1, 810G 0`, ty: `${T}L 0, 480O .9, 515L .9, 680G -.15, 810G 0` },
    n1: { o: "9 9", up: "duoi", d: "0L 1, 150L 1, 215O 0, 250L 0, 282L 1", op: "0L 0, 149L 0, 150L 1, 282L 1, 283L 0" },
    n2: { o: "9 9", up: "tren", d: "0L 1, 75L 1, 135O 0, 330L 0, 348L 1", op: "0L 0, 74L 0, 75L 1, 348L 1, 349L 0" },
    nd: { o: "9 9", up: "tren", d: "0L 1, 112L 1, 172O 0, 310L 0, 335L 1", op: "0L 0, 111L 0, 112L 1, 335L 1, 336L 0" },
    nt: { o: "9 9", up: "duoi", d: "0L 1, 95L 1, 160O 0, 318L 0, 336L 1", op: "0L 0, 94L 0, 95L 1, 336L 1, 337L 0" },
  }, { tron: true }),
  ve: (() => {
    const vien = (c) => net("dau1", D1, c) + net("nd", ND, c, AN) + khoet(ngoai(7.25, "duoi"), net("than", T2, c) + net("nt", NT, c, AN), "v") + net("tren", V1) + net("duoi", V2) + net("n1", N1, 1, AN) + net("n2", N2, 1, AN) + net("vach", VACH, c);
    const to = (r, c, t) => hai(mang("dau1", DAUT, c), mang("dau2", DAUT, c) + khoet(ngoai(r, "duoi"), mang("than", t, c), "v"), "p");
    return {
      outline: vien(2),
      "outline-duo": mo(0.3, hai(khoet(den("dau1", DAU), mang("tren", dia(7.25), 2), "e"), khoet(den("dau2", DAU) + den("than", THAN) + MUI, mang("duoi", dia(7.25), 2), "f"))) + vien(1),
      fill: to(7.9, 2, THANT) + mang("tren", VANH1) + khoet(CAT2 + KHE + HO, mang("duoi", VANH, 1, 'fill-rule="evenodd"'), "g") + net("vach", VACH, 2),
      "fill-duo": mo(0.4, hai(mang("tren", dia(8), 2), mang("duoi", dia(8), 2))) + to(8, 1, THAND) + net("vach", VACH),
    };
  })(),
};
