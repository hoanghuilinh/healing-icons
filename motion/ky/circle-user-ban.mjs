import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { DAU, DAUT, THAN, THANT, THAND, dia, ngoai } from "./circle-user-check.mjs";
// Vạch cấm chạy hết khung nên không xoay được: nó chém dọc theo chính nó. Hình xẻ theo vạch thành nửa trên ("tren", dính vạch) và nửa dưới ("duoi", hở vạch 1,5).
const VACH = "M21.3333 2.6667L2.6667 21.3333", V1 = "M5.1647 18.8353C3.4153 17.086 2.3333 14.6693 2.3333 12C2.3333 6.6612 6.6612 2.3333 12 2.3333C14.6693 2.3333 17.086 3.4153 18.8353 5.1647", V2 = "M21.0531 8.6035C21.4497 9.6601 21.6667 10.8048 21.6667 12C21.6667 17.3388 17.3388 21.6667 12 21.6667C10.8047 21.6667 9.6601 21.4497 8.6033 21.0531";
const D1 = "M11.1415 12.8588C10.0899 12.5015 9.3333 11.5057 9.3333 10.3333C9.3333 8.8605 10.5272 7.6667 12 7.6667C13.1724 7.6667 14.168 8.4232 14.5255 9.4748", T2 = "M13.1893 16.4664C15.0853 16.8981 16.5965 18.3397 17.128 20.196L18.0667 23.4667L18.5333 28";
// Các đoạn bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, và đứt từ chỗ lưỡi chém đi qua lan ra.
const N1 = "M21.0531 8.6035C20.5641 7.3009 19.8049 6.1343 18.8353 5.1647", N2 = "M5.1647 18.8353C6.1343 19.8049 7.3009 20.5641 8.6033 21.0531", ND = "M11.1415 12.8588A2.6667 2.6667 0 0 0 14.5255 9.4748", NT = "M6.872 20.196C7.5107 17.9653 9.564 16.3333 12 16.3333C12.408 16.3333 12.8053 16.3789 13.1893 16.4664";
// Nửa trên lấn qua đường chém 0,5 (khuất dưới vạch), nửa dưới lấn ngược lên 1,3, nên lúc liền không hở sọc.
const CAT1 = den("tren", "M78.2667 -53.3333V78.2667H-53.3333z"), CAT2 = den("duoi", "M74.8 -53.3333H-53.3333V74.8z");
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="5" d="M23.6868 1.0201L1.0201 23.6868"/>', HO = den("ho", "M81.576 -53.3333H-53.3333V81.576z");
// Mũi nhọn của mảng nhạt thò ra sau đầu nét vai lúc vai bị kéo đi: cắt sát đầu nét.
const MUI = den("ho", "M6.6667 15.3333H12.4667L11.9333 17.2V20H6.6667z");
const hai = (tren, duoi, k = "") => khoet(CAT1, tren, "t" + k) + khoet(CAT2 + KHE + HO, duoi, "d" + k);
// Nửa vành trên lấy đúng nét web đang vẽ (cung nửa vòng làm tròn số nên lệch 0,05 so với vành tròn đều).
const VANH = "M1.3333 12.0007C1.3333 6.1097 6.1089 1.334 12 1.334C17.8911 1.334 22.6667 6.1097 22.6667 12.0007C22.6667 17.8916 17.8911 22.6673 12 22.6673C6.1089 22.6673 1.3333 17.8916 1.3333 12.0007ZM12 3.334C7.2136 3.334 3.3333 7.2143 3.3333 12.0007C3.3333 16.7871 7.2136 20.6673 12 20.6673C16.7864 20.6673 20.6667 16.7871 20.6667 12.0007C20.6667 7.2143 16.7864 3.334 12 3.334Z", VANH1 = "M5.872 18.128a8.6667 8.6667 0 0 1 12.256-12.256l1.4133-1.4133A10.6667 10.6667 0 0 0 4.4573 19.5427z";
const DUR = 860, T = 355;
export default {
  y: "Vạch cấm rút về góc và giơ lên cho vòng tròn cùng người liền lại, rồi chém phập một đường xẻ đôi, hai nửa bật tách ra, đầu và vai bị kéo xuôi theo nhát chém rồi khớp về",
  spec: spec(DUR, {
    vach: { o: "12 12", d: `20L 0, 195G .96, 225L .96, ${T}F 0`, tx: `20L 0, 195G 1.2, 225L 1.2, ${T}F -.1333, 435O -.8, 610G .1333, 730G 0`, ty: `20L 0, 195G -1.2, 225L -1.2, ${T}F .1333, 435O .8, 610G -.1333, 730G 0` },
    tren: { o: "12 12", tx: `${T}L 0, 455O -.4667, 490L -.4667, 700G 0`, ty: `${T}L 0, 455O -.4667, 490L -.4667, 700G 0` },
    duoi: { o: "12 12", tx: `${T}L 0, 455O .9333, 490L .9333, 650G -.16, 775G 0`, ty: `${T}L 0, 455O .9333, 490L .9333, 650G -.16, 775G 0` },
    ho: { o: "12 12", up: "duoi", op: `0L 1, 1L 0, ${T}L 0, ${T + 1}L 1` },
    dau1: { o: "12 10.3333", up: "tren", tx: `${T}L 0, 470O -1, 505L -1, 670G .2, 800G 0`, ty: `${T}L 0, 470O 1, 505L 1, 670G -.2, 800G 0` },
    dau2: { o: "12 10.3333", up: "duoi", op: `0L 1, ${T}L 1, ${T + 1}L 0, ${DUR - 1}L 0, ${DUR}L 1` },
    than: { o: "12 20", up: "duoi", tx: `${T}L 0, 480O -.6667, 515L -.6667, 680G .1333, 810G 0`, ty: `${T}L 0, 480O 1.2, 515L 1.2, 680G -.2, 810G 0` },
    n1: { o: "12 12", up: "duoi", d: "0L 1, 150L 1, 215O 0, 250L 0, 282L 1", op: "0L 0, 149L 0, 150L 1, 282L 1, 283L 0" },
    n2: { o: "12 12", up: "tren", d: "0L 1, 75L 1, 135O 0, 330L 0, 348L 1", op: "0L 0, 74L 0, 75L 1, 348L 1, 349L 0" },
    nd: { o: "12 12", up: "tren", d: "0L 1, 112L 1, 172O 0, 310L 0, 335L 1", op: "0L 0, 111L 0, 112L 1, 335L 1, 336L 0" },
    nt: { o: "12 12", up: "duoi", d: "0L 1, 95L 1, 160O 0, 318L 0, 336L 1", op: "0L 0, 94L 0, 95L 1, 336L 1, 337L 0" },
  }, { tron: true }),
  ve: (() => {
    const vien = (c) => net("dau1", D1, c) + net("nd", ND, c, AN) + khoet(ngoai(9.6667, "duoi"), net("than", T2, c) + net("nt", NT, c, AN), "v") + net("tren", V1) + net("duoi", V2) + net("n1", N1, 1, AN) + net("n2", N2, 1, AN) + net("vach", VACH, c);
    const to = (r, c, t) => hai(mang("dau1", DAUT, c), mang("dau2", DAUT, c) + khoet(ngoai(r, "duoi"), mang("than", t, c), "v"), "p");
    return {
      outline: vien(2),
      "outline-duo": mo(0.3, hai(khoet(den("dau1", DAU), mang("tren", dia(9.6667), 2), "e"), khoet(den("dau2", DAU) + den("than", THAN) + MUI, mang("duoi", dia(9.6667), 2), "f"))) + vien(1),
      fill: to(10.5333, 2, THANT) + mang("tren", VANH1) + khoet(CAT2 + KHE + HO, mang("duoi", VANH, 1, 'fill-rule="evenodd"'), "g") + net("vach", VACH, 2),
      "fill-duo": mo(0.4, hai(mang("tren", dia(10.6667), 2), mang("duoi", dia(10.6667), 2))) + to(10.6667, 1, THAND) + net("vach", VACH),
    };
  })(),
};
