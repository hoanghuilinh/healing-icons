import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
// Vali dùng chung cho cả họ suitcase-*: thân vali (than) treo trên quai (quai).
// Chân quai vẽ dài thêm xuống trong lòng vali rồi bị che từ miệng vali trở xuống: thân chao hay quai nẩy thì hai bên vẫn liền nhau.
const VAI = "6.75C17 5.232 15.768 4 14.25 4H3.75C2.232 4 1 5.232 1 6.75V13.25C1 14.768 2.232 16 3.75 16Z", KIN = `M14.25 16C15.768 16 17 14.768 17 13.25V${VAI}`;
const QUAI = "M6.25 9V2.25C6.25 1.698 6.698 1.25 7.25 1.25H10.75C11.302 1.25 11.75 1.698 11.75 2.25V9", CHE = den("than", "M4 5H14V13H4z");
const QUAIT = "M11.75 5.5C11.336 5.5 11 5.164 11 4.75V2.25C11 2.112 10.888 2 10.75 2H7.25C7.112 2 7 2.112 7 2.25V4.75C7 5.164 6.664 5.5 6.25 5.5C5.836 5.5 5.5 5.164 5.5 4.75V2.25C5.5 1.285 6.285 .5 7.25 .5H10.75C11.715 .5 12.5 1.285 12.5 2.25V4.75C12.5 5.164 12.164 5.5 11.75 5.5Z";
const QUAID = "M7 2.25C7 2.112 7.112 2 7.25 2H10.75C10.888 2 11 2.112 11 2.25V9H12.5V2.25C12.5 1.284 11.716 .5 10.75 .5H7.25C6.284 .5 5.5 1.284 5.5 2.25V9H7z";
/** Vali và dấu ở bốn style.
 * mep: [y đầu nét phải, x đầu nét đáy] (mepD khi Outline Duo khác); nen: nền nhạt Outline Duo của hình gốc; to: mép khuyết của Fill, viết từ đáy lên vai phải "M9.9 16C...17 8.5V" (toD khi Fill Duo khác);
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết một chút (hai bản tô; hoN cho nền Outline Duo khi dấu lấn vào lòng vali); dau(màu, style). */
export const vali = ({ mep, mepD = mep, nen, to, toD = to, ho, hoN }, dau) => {
  const net4 = ([a, b]) => khoet(CHE, net("quai", QUAI), "q") + net("than", `M16.25 ${a}V6.75C16.25 5.646 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.646 1.75 6.75V13.25C1.75 14.354 2.645 15.25 3.75 15.25H${b}`);
  const nhat = mang("than", nen, 2, 'opacity=".3"');
  return {
    outline: net4(mep) + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + net4(mepD) + dau(1, "outline-duo"),
    fill: khoet(ho, mang("than", to + VAI)) + mang("quai", QUAIT) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("than", toD + VAI, 2, 'opacity=".4"')) + khoet(den("than", KIN), mang("quai", QUAID), "q") + dau(1, "fill-duo"),
  };
};
/** Vali bị dấu hích lúc T: thân văng sang trái quanh quai `do_` độ và nhấc `nhac` (đầu nét vai phải khỏi chạm dấu), giữ tới T + dai + giu, đu về quá một chút; quai giữ chỗ, chùng xuống trễ hơn khi thân rơi về. */
export const chao = (T, { do_ = 4.4, nhac = 0.4, dai = 140, giu = 40, ve = 200, cong = "O", chung = 0.6 } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 120;
  return {
    than: { o: "9 1.5", r: `${T}L 0, ${a}${cong} ${do_}, ${b}L ${do_}, ${c}G ${-do_ * 0.22}, ${d}G 0`, ty: `${T}L 0, ${a}${cong} ${-nhac}, ${b}L ${-nhac}, ${c}G .15, ${d}G 0` },
    quai: { o: "9 1.25", ty: `${b + 60}L 0, ${c + 40}G ${chung}, ${d + 30}G 0` },
  };
};

const DUR = 900, T = 545, X = 14.5, Y = 14;
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn vali chao dần sang trái quanh quai xách, mũi tên khớp lại thì vali đu về, quai chùng xuống rồi bật lên",
  spec: spec(DUR, {
    lai: quayLai(DUR, X, Y, T),
    ...chao(210, { dai: 345, giu: 25, ve: 150, cong: "S", nhac: 0.75 }),
  }, { tron: true }),
  ve: vali({
    mep: [7.93121, 8.8909], ho: hoLai(X, Y, "lai", 0.12),
    nen: "M9.5 14C9.5 11.2432 11.7432 9 14.5 9C14.9019 9 15.2974 9.04739 15.6802 9.13959C15.8 8.92939 15.9765 8.76863 16.25 8.66663V6.74988C16.25 5.64488 15.3546 4.74988 14.25 4.74988H3.75C2.6454 4.74988 1.75 5.64488 1.75 6.74988V13.2499C1.75 14.3549 2.6454 15.2499 3.75 15.2499H9.6C9.4955 14.848 9.5 14.4341 9.5 14Z",
    to: "M9.924 16c-.269-.614-.424-1.288-.424-2c0-2.757 2.243-5 5-5c.402 0 .797 .047 1.18 .139c.349-.34 .811-.557 1.32-.614V",
  }, (c) => veLai(X, Y, c)),
};
