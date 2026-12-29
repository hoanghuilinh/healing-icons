import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
// Dùng chung cho họ clipboard-*: tấm bảng và cái kẹp, cùng hình và cùng cách nảy với clipboard-check.
export const KEP = "M10.75 1.25H7.25a1 1 0 0 0-1 1V3.25a1 1 0 0 0 1 1H10.75a1 1 0 0 0 1-1V2.25a1 1 0 0 0-1-1Z";
export const BANG = "M6.25 2.75h-1c-1.105 0-2 .895-2 2V14.25c0 1.105.895 2 2 2h7.5c1.105 0 2-.895 2-2V4.75c0-1.105-.895-2-2-2h-1";
const NEN = "M6.25 2.75V3.25C6.25 3.80228 6.69772 4.25 7.25 4.25H10.75C11.3023 4.25 11.75 3.80228 11.75 3.25V2.75H12.75C13.855 2.75 14.75 3.645 14.75 4.75V14.25C14.75 15.355 13.855 16.25 12.75 16.25H5.25C4.145 16.25 3.25 15.355 3.25 14.25V4.75C3.25 3.645 4.145 2.75 5.25 2.75H6.25Z";
const KHOI = "M5.25 2C3.73079 2 2.5 3.23079 2.5 4.75V14.25C2.5 15.7692 3.73079 17 5.25 17H12.75C14.2692 17 15.5 15.7692 15.5 14.25V4.75C15.5 3.23079 14.2692 2 12.75 2H5.25Z", KEPD = "M5.5 2.25C5.5 1.28379 6.28379.5 7.25.5H10.75C11.7162.5 12.5 1.28379 12.5 2.25C12.5 3.21621 11.7162 4 10.75 4H7.25C6.28379 4 5.5 3.21621 5.5 2.25Z";
// Dải lót nằm khuất dưới cạnh kẹp, để kẹp nhấc lên không hở vệt trắng.
const LOT = "M6.6 3.6H11.4V4.6H6.6z";
// Fill: kẹp là một vòng riêng, lúc nghỉ liền khối với bảng; khe quanh kẹp (ho) chỉ nở ra lúc kẹp nảy.
const LO = "M7 2.25c0-.138.112-.25.25-.25h3.5c.138 0 .25.112.25.25v1c0 .138-.112.25-.25.25h-3.5c-.138 0-.25-.112-.25-.25z", VONG = `M5.5 2.25A1.75 1.75 0 0 1 7.25.5h3.5a1.75 1.75 0 0 1 1.75 1.75v1A1.75 1.75 0 0 1 10.75 5h-3.5A1.75 1.75 0 0 1 5.5 3.25z${LO}`, HO = "M7.9 1.3h2.2a1.6 1.2 0 0 1 1.6 1.2v.5a1.6 1.2 0 0 1-1.6 1.2H7.9a1.6 1.2 0 0 1-1.6-1.2V2.5A1.6 1.2 0 0 1 7.9 1.3Z";
/** Bảng lún nghiêng và kẹp nảy lên, bắt đầu đúng lúc c (ms) là lúc chạm. r: góc ngả; tx: bị đẩy ngang; ty: lún; k: kẹp nảy; ho: khe quanh kẹp nở. */
export const nay = (c, r = 4, { tx = 0, ty = .62, k = -.88, ho = 1.85 } = {}) => ({
  bang: { o: "9 16.5", r: `${c}L 0, ${c + 84}O ${r}, ${c + 244}G ${-r / 5}, ${c + 344}G 0`, tx: `${c}L 0, ${c + 84}O ${tx}, ${c + 244}G ${-tx / 6}, ${c + 344}G 0`, ty: `${c}L 0, ${c + 84}O ${ty}, ${c + 244}G -.1, ${c + 344}G 0` },
  kep: { o: "9 2.75", up: "bang", ty: `${c}L 0, ${c + 84}O ${k}, ${c + 214}G .08, ${c + 314}G 0` },
  ho: { o: "9 2.75", up: "bang", sx: `${c}L 1, ${c + 84}O 1.667, ${c + 214}G 1`, sy: `${c}L 1, ${c + 84}O ${ho}, ${c + 214}G 1` },
});
/** Nền nhạt của Outline Duo. */
export const nen = (lo = "") => { const h = mang("bang", NEN, 2) + mang("bang", LOT, 2); return mo(.3, lo ? khoet(lo, h, "n") : h); };
/** Bảng tô đặc kèm kẹp, khoét thêm lo. */
export const bangTo = (lo = "") => khoet(den("ho", HO) + den("kep", LO) + lo, mang("bang", KHOI), "f") + mang("kep", VONG, 1, 'fill-rule="evenodd"');
export const bangDuo = (lo = "", tren = "") => { const h = mang("bang", KHOI, 2, 'opacity=".4"'); return (lo ? khoet(lo, h, "d") : h) + tren + mang("kep", KEPD); };

const DAU = "M9 9a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3Z", VAI = "M11.1011 14H6.899C6.4923 14 6.10852 13.8013 5.87172 13.4683C5.63932 13.1407 5.57871 12.7207 5.70961 12.3453C6.19791 10.943 7.5201 10.0001 9.0001 10.0001C10.4801 10.0001 11.8023 10.943 12.2911 12.3458C12.4215 12.7208 12.3609 13.1407 12.1285 13.4684C11.8917 13.8014 11.5078 14 11.1011 14Z";
// Khe 0,9 đi theo đầu: lúc cúi, vai khuyết ra theo đầu nên hai mảng không dính thành khối. Lúc nghỉ khe không chạm vai.
const QUANH = "M6.8 7.5a2.2 2.2 0 0 0 4.4 0z";
const nguoi = (c) => khoet(den("dau", QUANH), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
export default {
  y: "Người trong bảng rụt vai cúi đầu rồi ngẩng phắt lên, đầu hất kẹp nảy lên và cả tấm bảng ngả theo",
  spec: spec(820, {
    dau: { o: "9 7.5", up: "bang", ty: "180O 1.5, 240L 1.5, 400G -.38, 580G .1, 720G 0", tx: "180O -.4, 240L -.4, 400G .1, 580G 0" },
    vai: { o: "9 14", up: "bang", sy: "180O 1.08, 240L 1.08, 420G .87, 590G 1.03, 720G 1", sx: "180O .95, 240L .95, 420G 1.05, 590G .99, 720G 1" },
    ...nay(372, 4.5, { ho: 1.5 }),
  }, { tron: true }),
  ve: {
    outline: net("bang", BANG) + net("kep", KEP) + nguoi(2),
    "outline-duo": nen() + net("bang", BANG) + net("kep", KEP) + nguoi(1),
    fill: bangTo(den("vai", VAI) + `<path data-part="dau" fill="#fff" d="${QUANH}"/>` + den("dau", DAU)),
    "fill-duo": bangDuo("", nguoi(1)),
  },
};
