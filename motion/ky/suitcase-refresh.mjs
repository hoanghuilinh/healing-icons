import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { veLai, hoLai, quayLai } from "./file-refresh.mjs";
// Vali dùng chung cho cả họ suitcase-*: thân vali (than) treo trên quai (quai).
// Chân quai vẽ dài thêm xuống trong lòng vali rồi bị che từ miệng vali trở xuống: thân chao hay quai nẩy thì hai bên vẫn liền nhau.
const VAI = "9C22.6667 6.976 21.024 5.3333 19 5.3333H5C2.976 5.3333 1.3333 6.976 1.3333 9V17.6667C1.3333 19.6907 2.976 21.3333 5 21.3333Z", KIN = `M19 21.3333C21.024 21.3333 22.6667 19.6907 22.6667 17.6667V${VAI}`;
const QUAI = "M8.3333 12V3C8.3333 2.264 8.9307 1.6667 9.6667 1.6667H14.3333C15.0693 1.6667 15.6667 2.264 15.6667 3V12", CHE = den("than", "M5.3333 6.6667H18.6667V17.3333H5.3333z");
const QUAIT = "M15.6667 7.3333C15.1147 7.3333 14.6667 6.8853 14.6667 6.3333V3C14.6667 2.816 14.5173 2.6667 14.3333 2.6667H9.6667C9.4827 2.6667 9.3333 2.816 9.3333 3V6.3333C9.3333 6.8853 8.8853 7.3333 8.3333 7.3333C7.7813 7.3333 7.3333 6.8853 7.3333 6.3333V3C7.3333 1.7133 8.38 .6667 9.6667 .6667H14.3333C15.62 .6667 16.6667 1.7133 16.6667 3V6.3333C16.6667 6.8853 16.2187 7.3333 15.6667 7.3333Z";
const QUAID = "M9.3333 3C9.3333 2.816 9.4827 2.6667 9.6667 2.6667H14.3333C14.5173 2.6667 14.6667 2.816 14.6667 3V12H16.6667V3C16.6667 1.712 15.6213 .6667 14.3333 .6667H9.6667C8.3787 .6667 7.3333 1.712 7.3333 3V12H9.3333z";
/** Vali và dấu ở bốn style.
 * mep: [y đầu nét phải, x đầu nét đáy] (mepD khi Outline Duo khác); nen: nền nhạt Outline Duo của hình gốc; to: mép khuyết của Fill, viết từ đáy lên vai phải "M9.9 16C...17 8.5V" (toD khi Fill Duo khác);
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết một chút (hai bản tô; hoN cho nền Outline Duo khi dấu lấn vào lòng vali); dau(màu, style). */
export const vali = ({ mep, mepD = mep, nen, to, toD = to, ho, hoN }, dau) => {
  const net4 = ([a, b]) => khoet(CHE, net("quai", QUAI), "q") + net("than", `M21.6667 ${a}V9C21.6667 7.528 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.528 2.3333 9V17.6667C2.3333 19.1387 3.5267 20.3333 5 20.3333H${b}`);
  const nhat = mang("than", nen, 2, 'opacity=".3"');
  return {
    outline: net4(mep) + dau(2, "outline"),
    "outline-duo": (hoN ? khoet(hoN, nhat) : nhat) + net4(mepD) + dau(1, "outline-duo"),
    fill: khoet(ho, mang("than", to + VAI)) + mang("quai", QUAIT) + dau(2, "fill"),
    "fill-duo": khoet(ho, mang("than", toD + VAI, 2, 'opacity=".4"')) + khoet(den("than", KIN), mang("quai", QUAID), "q") + dau(1, "fill-duo"),
  };
};
/** Vali bị dấu hích lúc T: thân văng sang trái quanh quai `do_` độ và nhấc `nhac` (đầu nét vai phải khỏi chạm dấu), giữ tới T + dai + giu, đu về quá một chút; quai giữ chỗ, chùng xuống trễ hơn khi thân rơi về. */
export const chao = (T, { do_ = 4.4, nhac = 0.4, dai = 140, giu = 40, ve = 200, cong = "O", chung = 0.8 } = {}) => {
  const a = T + dai, b = a + giu, c = b + ve, d = c + 120;
  return {
    than: { o: "12 2", r: `${T}L 0, ${a}${cong} ${do_}, ${b}L ${do_}, ${c}G ${-do_ * 0.22}, ${d}G 0`, ty: `${T}L 0, ${a}${cong} ${-nhac}, ${b}L ${-nhac}, ${c}G .2, ${d}G 0` },
    quai: { o: "12 1.6667", ty: `${b + 60}L 0, ${c + 40}G ${chung}, ${d + 30}G 0` },
  };
};

const DUR = 900, T = 545, X = 19.3333, Y = 18.6667;
export default {
  y: "Mũi tên vòng thu lại lùi lấy đà rồi quay trọn một vòng, cuốn vali chao dần sang trái quanh quai xách, mũi tên khớp lại thì vali đu về, quai chùng xuống rồi bật lên",
  spec: spec(DUR, {
    lai: quayLai(DUR, X, Y, T),
    ...chao(210, { dai: 345, giu: 25, ve: 150, cong: "S", nhac: 1 }),
  }, { tron: true }),
  ve: vali({
    mep: [10.5749, 11.8545], ho: hoLai(X, Y, "lai", 0.16),
    nen: "M12.6667 18.6667C12.6667 14.9909 15.6576 12 19.3333 12C19.8692 12 20.3965 12.0632 20.9069 12.1861C21.0667 11.9059 21.302 11.6915 21.6667 11.5555V8.9998C21.6667 7.5265 20.4728 6.3332 19 6.3332H5C3.5272 6.3332 2.3333 7.5265 2.3333 8.9998V17.6665C2.3333 19.1399 3.5272 20.3332 5 20.3332H12.8C12.6607 19.7973 12.6667 19.2455 12.6667 18.6667Z",
    to: "M13.232 21.3333c-.3587-.8187-.5653-1.7173-.5653-2.6667c0-3.676 2.9907-6.6667 6.6667-6.6667c.536 0 1.0627 .0627 1.5733 .1853c.4653-.4533 1.0813-.7427 1.76-.8187V",
  }, (c) => veLai(X, Y, c)),
};
