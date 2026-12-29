import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const BANG = "M6.25 2.75h-1c-1.105 0-2 .895-2 2V14.25c0 1.105.895 2 2 2h7.5c1.105 0 2-.895 2-2V4.75c0-1.105-.895-2-2-2h-1", KEP = "M10.75 1.25H7.25a1 1 0 0 0-1 1V3.25a1 1 0 0 0 1 1H10.75a1 1 0 0 0 1-1V2.25a1 1 0 0 0-1-1Z", TICH = "M6.25 10.25L8 12.25L11.75 7.25";
const NEN = "M6.25 2.75V3.25C6.25 3.80228 6.69772 4.25 7.25 4.25H10.75C11.3023 4.25 11.75 3.80228 11.75 3.25V2.75H12.75C13.855 2.75 14.75 3.645 14.75 4.75V14.25C14.75 15.355 13.855 16.25 12.75 16.25H5.25C4.145 16.25 3.25 15.355 3.25 14.25V4.75C3.25 3.645 4.145 2.75 5.25 2.75H6.25Z";
const KHOI = "M5.25 2C3.73079 2 2.5 3.23079 2.5 4.75V14.25C2.5 15.7692 3.73079 17 5.25 17H12.75C14.2692 17 15.5 15.7692 15.5 14.25V4.75C15.5 3.23079 14.2692 2 12.75 2H5.25Z", KEPD = "M5.5 2.25C5.5 1.28379 6.28379.5 7.25.5H10.75C11.7162.5 12.5 1.28379 12.5 2.25C12.5 3.21621 11.7162 4 10.75 4H7.25C6.28379 4 5.5 3.21621 5.5 2.25Z";
// Outline Duo: dải lót nằm khuất dưới cạnh kẹp, để kẹp nhấc lên không hở vệt trắng.
const LOT = "M6.6 3.6H11.4V4.6H6.6z";
// Fill: kẹp là một vòng riêng như ở clipboard; khe quanh kẹp (ho) chỉ nở ra lúc kẹp nảy.
const LO = "M7 2.25c0-.138.112-.25.25-.25h3.5c.138 0 .25.112.25.25v1c0 .138-.112.25-.25.25h-3.5c-.138 0-.25-.112-.25-.25z", VONG = `M5.5 2.25A1.75 1.75 0 0 1 7.25.5h3.5a1.75 1.75 0 0 1 1.75 1.75v1A1.75 1.75 0 0 1 10.75 5h-3.5A1.75 1.75 0 0 1 5.5 3.25z${LO}`, HO = "M7.9 1.3h2.2a1.6 1.2 0 0 1 1.6 1.2v.5a1.6 1.2 0 0 1-1.6 1.2H7.9a1.6 1.2 0 0 1-1.6-1.2V2.5A1.6 1.2 0 0 1 7.9 1.3Z";
const RANH = `<path data-part="tich" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${TICH}"/>`;
export default {
  y: "Nét tích rút ngắn rồi vẽ vụt ra, nhấc lên và đóng xuống bảng, bảng lún nghiêng một cái và kẹp nảy lên",
  spec: spec(880, {
    tich: { o: "9 10", up: "bang", d: "130O .46, 175G .46, 380G 0", s: "130O .9, 175G .9, 370O 1.15, 400G 1.15, 480F .96, 620G 1", r: "130O -10, 175G -10, 370O 5, 400G 5, 480F -2, 620G 0", tx: "175G 0, 370O -.25, 400G -.25, 480F 0", ty: "130O .4, 175G .4, 370O -.95, 400G -.95, 480F .2, 620G 0" },
    bang: { o: "9 16.5", ty: "476L 0, 560O .62, 720G -.1, 820G 0", r: "476L 0, 560O 4, 720G -.8, 820G 0" },
    kep: { o: "9 2.75", up: "bang", ty: "476L 0, 560O -.88, 690G .08, 790G 0" },
    ho: { o: "9 2.75", up: "bang", sx: "480L 1, 510L 1.667, 640L 1.667, 675L 1", sy: "480L 1, 510L 1.85, 640L 1.85, 675L 1" },
  }, { tron: true }),
  ve: {
    outline: net("bang", BANG) + net("kep", KEP, 2) + net("tich", TICH, 2),
    "outline-duo": mo(.3, mang("bang", NEN, 2), mang("bang", LOT, 2)) + net("bang", BANG) + net("kep", KEP) + net("tich", TICH),
    fill: khoet(den("ho", HO) + den("kep", LO) + RANH, mang("bang", KHOI)) + mang("kep", VONG, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("bang", KHOI, 2, 'opacity=".4"') + net("tich", TICH) + mang("kep", KEPD),
  },
};
