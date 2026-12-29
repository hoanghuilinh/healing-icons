import { spec, net, mang, khoet, den } from "./_dung.mjs";
const LUNG = "M16.213 9.75a2 2 0 0 0-.102-.353l-2.113-5.379a2 2 0 0 0-1.862-1.269H5.863a2 2 0 0 0-1.862 1.269L1.888 9.397a2 2 0 0 0-.102.353", KHAY = "M6.25 9.75H1.787a2 2 0 0 0-.037.379v3.121a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2v-3.121a2 2 0 0 0-.037-.379H11.75", MIENG = "M6.25 3v7.75a1 1 0 0 0 1 1h3.5a1 1 0 0 0 1-1V3";
const NEN = "M1.75 9.75h14.5v3.5a2 2 0 0 1-2 2H3.75a2 2 0 0 1-2-2z", LO = MIENG + "z";
const KHAYT = "M16.213 9h-4.463a.75.75 0 0 0-.75.75v1a.25.25 0 0 1-.25.25h-3.5a.25.25 0 0 1-.25-.25v-1A.75.75 0 0 0 6.25 9H1.787a.75.75 0 0 0-.736.608A2.8 2.8 0 0 0 1 10.129v3.121A2.75 2.75 0 0 0 3.75 16h10.5A2.75 2.75 0 0 0 17 13.25v-3.121a2.8 2.8 0 0 0-.051-.521.75.75 0 0 0-.736-.608", LOT = "M7 5h4v5.75a.25.25 0 0 1-.25.25h-3.5a.25.25 0 0 1-.25-.25z";
const LUNGT = "M16.212 10.5a.75.75 0 0 1-.735-.606 1.3 1.3 0 0 0-.063-.222l-2.113-5.379a1.24 1.24 0 0 0-1.164-.793H5.863c-.518 0-.975.311-1.164.793L2.586 9.672a1.3 1.3 0 0 0-.064.222.75.75 0 1 1-1.473-.287c.032-.165.079-.327.141-.483L3.303 3.744A2.74 2.74 0 0 1 5.863 2h6.273c1.139 0 2.144.685 2.56 1.744l2.113 5.379c.062.157.108.319.14.483a.75.75 0 0 1-.737.894";
const LUNGD = "M3.303 3.744A2.75 2.75 0 0 1 5.863 1.999h6.273a2.75 2.75 0 0 1 2.56 1.744l2.113 5.38c.081.206.191.652.191.877v.3l-.6 1.9h-3.9v1.6H5.5v-1.6H1.6L1 10.3V10c0-.225.11-.672.192-.878z", KHAYD = "M1 10h4.75a.75.75 0 0 1 .75.75v1a.25.25 0 0 0 .25.25h4.5a.25.25 0 0 0 .25-.25v-1a.75.75 0 0 1 .75-.75H17v3.25A2.75 2.75 0 0 1 14.25 16H3.75A2.75 2.75 0 0 1 1 13.25z", LOD = "M6.5 5h5v6.75a.25.25 0 0 1-.25.25h-4.5a.25.25 0 0 1-.25-.25z";
// Miệng khay trượt xuống sau mép khay: đoạn đứng kéo dài thêm, phần trên mép bị che ngay dưới nét mép nên nét luôn liền và đủ dày.
const mieng = khoet(den("khay", "M-20-20h58V9.6h-58z"), net("mieng", MIENG), "m");
// Lưng thụt xuống sau khay: phần dưới mép khay bị khay che.
const lung = (c) => khoet(den("khay", "M-20 10h58v30h-58z"), net("lung", LUNG, c), "l");
export default {
  y: "Khay rướn lên đón, vật rơi vào làm miệng khay võng sâu, cả khay lún xuống, lưng thụt theo rồi bật lên và nằm yên",
  spec: spec(860, {
    khay: { o: "9 16", ty: "190G -.9, 330F 1.6, 400L 1.6, 570G -.45, 760G 0", sx: "190G .98, 330F 1.05, 400L 1.05, 570G .99, 760G 1" },
    mieng: { o: "9 11", up: "khay", ty: "200L 0, 345F 1.3, 410L 1.3, 540G 0" },
    lung: { o: "9 9.75", up: "khay", ty: "190G -.15, 230L -.15, 380F 1.7, 430L 1.7, 610G -.3, 790G 0" },
  }, { tron: true }),
  ve: {
    outline: lung(2) + mieng + net("khay", KHAY),
    "outline-duo": khoet(den("mieng", LO), mang("khay", NEN, 2, 'opacity=".3"'), "n") + lung(1) + mieng + net("khay", KHAY),
    fill: mang("lung", LUNGT) + khoet(den("mieng", LOT), mang("khay", KHAYT)),
    "fill-duo": mang("lung", LUNGD, 2, 'opacity=".4"') + khoet(den("mieng", LOD), mang("khay", KHAYD)),
  },
};
