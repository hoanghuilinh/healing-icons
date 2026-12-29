import { spec, net, mang, khoet, den } from "./_dung.mjs";
const BIEN = "M7.63796 3.48996L2.21295 12.89C1.60795 13.9399 2.36395 15.25 3.57495 15.25H14.425C15.636 15.25 16.392 13.9399 15.787 12.89L10.362 3.48996C9.75696 2.44996 8.24296 2.44996 7.63796 3.48996Z";
const BIENT = "M16.4364 12.5151L11.0101 3.11316C10.5902 2.39096 9.83872 1.96045 8.99982 1.96045C8.16092 1.96045 7.40952 2.39106 6.98952 3.11316C6.98902 3.11366 6.98902 3.11473 6.98852 3.11523L1.56272 12.5156C1.14332 13.2436 1.14332 14.1128 1.56372 14.8398C1.98362 15.5664 2.73562 16 3.57492 16H14.4245C15.2639 16 16.0158 15.5664 16.4357 14.8398C16.8561 14.1127 16.8563 13.2436 16.4364 12.5151Z";
const GACH = "M9 6.75V9.75", GACHT = "M9 10.5C8.5859 10.5 8.25 10.1641 8.25 9.75V6.75C8.25 6.3359 8.5859 6 9 6C9.4141 6 9.75 6.3359 9.75 6.75V9.75C9.75 10.1641 9.4141 10.5 9 10.5Z", CHAM = "M9 13.5C8.448 13.5 8 13.05 8 12.5C8 11.95 8.448 11.5 9 11.5C9.552 11.5 10 11.9501 10 12.5C10 13.0499 9.552 13.5 9 13.5Z";
// Biển đứng trên hai góc đáy: ngả trái thì tựa góc trái (root), ngả phải thì tựa góc phải (bien), nên không lún qua mặt đất.
export default {
  y: "Biển cảnh báo chao nhẹ sang trái rồi ngả mạnh sang phải tựa một góc đáy, sập phẳng xuống và dấu than gõ mạnh, chao lại một cái nhỏ rồi yên",
  spec: spec(880, {
    root: { o: "3.6 16", r: "130O -5, 220F 0, 510L 0, 610O -3, 710F 0", sy: "505L 1, 550O .95, 700G 1" },
    bien: { o: "14.4 16", r: "220L 0, 360O 13, 400L 13, 510F 0" },
    gach: { o: "9 10.5", up: "bien", ty: "220L 0, 380O -.6, 430L -.6, 535F .12, 580L .12, 740G 0", sx: "500L 1, 545F 1.18, 720G 1" },
    cham: { o: "9 13.5", up: "bien", ty: "525L 0, 575O .15, 740G 0" },
  }),
  ve: {
    outline: net("bien", BIEN) + net("gach", GACH, 2) + mang("cham", CHAM, 2),
    "outline-duo": mang("bien", BIEN, 2, 'opacity=".3"') + net("bien", BIEN) + net("gach", GACH) + mang("cham", CHAM),
    fill: khoet(den("gach", GACHT) + den("cham", CHAM), mang("bien", BIENT)),
    "fill-duo": mang("bien", BIENT, 2, 'opacity=".4"') + mang("gach", GACHT) + mang("cham", CHAM),
  },
};
