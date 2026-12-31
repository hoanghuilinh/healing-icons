import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Dùng chung cho họ clipboard-*: tấm bảng và cái kẹp, cùng hình và cùng cách nảy với clipboard-check.
export const KEP = "M14.3333 1.6667H9.6667a1.3333 1.3333 0 0 0-1.3333 1.3333V4.3333a1.3333 1.3333 0 0 0 1.3333 1.3333H14.3333a1.3333 1.3333 0 0 0 1.3333-1.3333V3a1.3333 1.3333 0 0 0-1.3333-1.3333Z";
export const BANG = "M8.3333 3.6667h-1.3333c-1.4733 0-2.6667 1.1933-2.6667 2.6667V19c0 1.4733 1.1933 2.6667 2.6667 2.6667h10c1.4733 0 2.6667-1.1933 2.6667-2.6667V6.3333c0-1.4733-1.1933-2.6667-2.6667-2.6667h-1.3333";
const NEN = "M8.3333 3.6667V4.3333C8.3333 5.0697 8.9303 5.6667 9.6667 5.6667H14.3333C15.0697 5.6667 15.6667 5.0697 15.6667 4.3333V3.6667H17C18.4733 3.6667 19.6667 4.86 19.6667 6.3333V19C19.6667 20.4733 18.4733 21.6667 17 21.6667H7C5.5267 21.6667 4.3333 20.4733 4.3333 19V6.3333C4.3333 4.86 5.5267 3.6667 7 3.6667H8.3333Z";
const KHOI = "M7 2.6667C4.9744 2.6667 3.3333 4.3077 3.3333 6.3333V19C3.3333 21.0256 4.9744 22.6667 7 22.6667H17C19.0256 22.6667 20.6667 21.0256 20.6667 19V6.3333C20.6667 4.3077 19.0256 2.6667 17 2.6667H7Z", KEPD = "M7.3333 3C7.3333 1.7117 8.3784.6667 9.6667.6667H14.3333C15.6216.6667 16.6667 1.7117 16.6667 3C16.6667 4.2883 15.6216 5.3333 14.3333 5.3333H9.6667C8.3784 5.3333 7.3333 4.2883 7.3333 3Z";
// Dải lót nằm khuất dưới cạnh kẹp, để kẹp nhấc lên không hở vệt trắng.
const LOT = "M8.8 4.8H15.2V6.1333H8.8z";
// Fill: kẹp là một vòng riêng, lúc nghỉ liền khối với bảng; khe quanh kẹp (ho) chỉ nở ra lúc kẹp nảy.
const LO = "M9.3333 3c0-.184.1493-.3333.3333-.3333h4.6667c.184 0 .3333.1493.3333.3333v1.3333c0 .184-.1493.3333-.3333.3333h-4.6667c-.184 0-.3333-.1493-.3333-.3333z", VONG = `M7.3333 3A2.3333 2.3333 0 0 1 9.6667.6667h4.6667a2.3333 2.3333 0 0 1 2.3333 2.3333v1.3333A2.3333 2.3333 0 0 1 14.3333 6.6667h-4.6667A2.3333 2.3333 0 0 1 7.3333 4.3333z${LO}`, HO = "M10.5333 1.7333h2.9333a2.1333 1.6 0 0 1 2.1333 1.6v.6667a2.1333 1.6 0 0 1-2.1333 1.6H10.5333a2.1333 1.6 0 0 1-2.1333-1.6V3.3333A2.1333 1.6 0 0 1 10.5333 1.7333Z";
/** Bảng lún nghiêng và kẹp nảy lên, bắt đầu đúng lúc c (ms) là lúc chạm. r: góc ngả; tx: bị đẩy ngang; ty: lún; k: kẹp nảy; ho: khe quanh kẹp nở. */
export const nay = (c, r = 4, { tx = 0, ty = .8267, k = -1.1733, ho = 1.85 } = {}) => ({
  bang: { o: "12 22", r: `${c}L 0, ${c + 84}O ${r}, ${c + 244}G ${-r / 5}, ${c + 344}G 0`, tx: `${c}L 0, ${c + 84}O ${tx}, ${c + 244}G ${-tx / 6}, ${c + 344}G 0`, ty: `${c}L 0, ${c + 84}O ${ty}, ${c + 244}G -.1333, ${c + 344}G 0` },
  kep: { o: "12 3.6667", up: "bang", ty: `${c}L 0, ${c + 84}O ${k}, ${c + 214}G .1067, ${c + 314}G 0` },
  ho: { o: "12 3.6667", up: "bang", sx: `${c}L 1, ${c + 84}O 1.667, ${c + 214}G 1`, sy: `${c}L 1, ${c + 84}O ${ho}, ${c + 214}G 1` },
});
/** Nền nhạt của Outline Duo. */
export const nen = (lo = "") => { const h = mang("bang", NEN, 2) + mang("bang", LOT, 2); return mo(.3, lo ? khoet(lo, h, "n") : h); };
/** Bảng tô đặc kèm kẹp, khoét thêm lo. */
export const bangTo = (lo = "") => khoet(den("ho", HO) + den("kep", LO) + lo, mang("bang", KHOI), "f") + mang("kep", VONG, 1, 'fill-rule="evenodd"');
export const bangDuo = (lo = "", tren = "") => { const h = mang("bang", KHOI, 2, 'opacity=".4"'); return (lo ? khoet(lo, h, "d") : h) + tren + mang("kep", KEPD); };

const DAU = "M12 12a2 2 0 1 0 0-4a2 2 0 0 0 0 4Z", VAI = "M14.8015 18.6667H9.1987C8.6564 18.6667 8.1447 18.4017 7.829 17.9577C7.5191 17.5209 7.4383 16.9609 7.6128 16.4604C8.2639 14.5907 10.0268 13.3335 12.0001 13.3335C13.9735 13.3335 15.7364 14.5907 16.3881 16.4611C16.562 16.9611 16.4812 17.5209 16.1713 17.9579C15.8556 18.4019 15.3437 18.6667 14.8015 18.6667Z";
// Khe 0,9 đi theo đầu: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối. Lúc nghỉ khe không chạm vai.
const QUANH = "M9.0667 10a2.9333 2.9333 0 0 0 5.8667 0z";
const nguoi = (c) => khoet(den("dau", QUANH), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
export default {
  y: "Người trong bảng rụt vai cúi đầu rồi ngẩng phắt lên, đầu hất kẹp nảy lên và cả tấm bảng ngả theo",
  spec: spec(820, {
    dau: { o: "12 10", up: "bang", ty: "180O 2, 240L 2, 400G -.5067, 580G .1333, 720G 0", tx: "180O -.5333, 240L -.5333, 400G .1333, 580G 0" },
    vai: { o: "12 18.6667", up: "bang", sy: "180O 1.08, 240L 1.08, 420G .87, 590G 1.03, 720G 1", sx: "180O .95, 240L .95, 420G 1.05, 590G .99, 720G 1" },
    ...nay(372, 4.5, { ho: 1.5 }),
  }, { tron: true }),
  ve: {
    outline: net("bang", BANG) + net("kep", KEP) + nguoi(2),
    "outline-duo": nen() + net("bang", BANG) + net("kep", KEP) + nguoi(1),
    fill: bangTo(den("vai", VAI) + `<path data-part="dau" fill="#fff" d="${QUANH}"/>` + den("dau", DAU)),
    "fill-duo": bangDuo("", nguoi(1)),
  },
};
