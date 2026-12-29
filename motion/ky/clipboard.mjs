import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const BANG = "M6.25 2.75h-1c-1.105 0-2 .895-2 2V14.25c0 1.105.895 2 2 2h7.5c1.105 0 2-.895 2-2V4.75c0-1.105-.895-2-2-2h-1", KEP = "M10.75 1.25H7.25a1 1 0 0 0-1 1V3.25a1 1 0 0 0 1 1H10.75a1 1 0 0 0 1-1V2.25a1 1 0 0 0-1-1Z";
const NEN = "M6.25 2.75V3.25C6.25 3.80228 6.69772 4.25 7.25 4.25H10.75C11.3023 4.25 11.75 3.80228 11.75 3.25V2.75H12.75C13.855 2.75 14.75 3.645 14.75 4.75V14.25C14.75 15.355 13.855 16.25 12.75 16.25H5.25C4.145 16.25 3.25 15.355 3.25 14.25V4.75C3.25 3.645 4.145 2.75 5.25 2.75H6.25Z";
const KHOI = "M5.25 2C3.73079 2 2.5 3.23079 2.5 4.75V14.25C2.5 15.7692 3.73079 17 5.25 17H12.75C14.2692 17 15.5 15.7692 15.5 14.25V4.75C15.5 3.23079 14.2692 2 12.75 2H5.25Z", KEPD = "M5.5 2.25C5.5 1.28379 6.28379.5 7.25.5H10.75C11.7162.5 12.5 1.28379 12.5 2.25C12.5 3.21621 11.7162 4 10.75 4H7.25C6.28379 4 5.5 3.21621 5.5 2.25Z";
// Outline Duo: dải lót nằm khuất dưới cạnh kẹp, để kẹp nhấc lên không hở vệt trắng.
const LOT = "M6.6 3.6H11.4V4.6H6.6z";
// Fill: kẹp là một vòng riêng, lúc nghỉ liền khối với bảng; khe quanh kẹp (ho) nằm gọn dưới vòng, nở ra một đơn vị khi kẹp nhấc.
const LO = "M7 2.25c0-.138.112-.25.25-.25h3.5c.138 0 .25.112.25.25v1c0 .138-.112.25-.25.25h-3.5c-.138 0-.25-.112-.25-.25z", VONG = `M5.5 2.25A1.75 1.75 0 0 1 7.25.5h3.5a1.75 1.75 0 0 1 1.75 1.75v1A1.75 1.75 0 0 1 10.75 5h-3.5A1.75 1.75 0 0 1 5.5 3.25z${LO}`, HO = "M7.9 1.3h2.2a1.6 1.2 0 0 1 1.6 1.2v.5a1.6 1.2 0 0 1-1.6 1.2H7.9a1.6 1.2 0 0 1-1.6-1.2V2.5A1.6 1.2 0 0 1 7.9 1.3Z";
export default {
  y: "Kẹp bị nhấn xuống rồi bật mở, tờ bảng tuột nghiêng ra, kẹp sập cắn lại làm bảng giật thẳng về chỗ",
  spec: spec(880, {
    root: { o: "9 17", ty: "120O .35, 480G .35, 660G 0" },
    kep: { o: "9 2.75", ty: "110O .5, 270O -.5, 420G -.5, 490F .35, 640G 0", r: "110G 0, 290O 9, 420G 8, 490F 0", sy: "110O .86, 270O 1, 490F .86, 640P 1" },
    bang: { o: "9 2.75", r: "110G 0, 150G 1, 385G -8, 484L -8, 590O 1.8, 740G 0", ty: "110O .3, 180G 0" },
    ho: { o: "9 2.75", up: "kep", sx: "120L 1, 160L 1.667, 470L 1.667, 495L 1", sy: "120L 1, 160L 2.24, 470L 2.24, 495L 1" },
  }, { tron: true }),
  ve: {
    outline: net("bang", BANG) + net("kep", KEP, 2),
    "outline-duo": mo(.3, mang("bang", NEN, 2), mang("bang", LOT, 2)) + net("bang", BANG) + net("kep", KEP),
    fill: khoet(den("ho", HO) + den("kep", LO), mang("bang", KHOI)) + mang("kep", VONG, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("bang", KHOI, 2, 'opacity=".4"') + mang("kep", KEPD),
  },
};
