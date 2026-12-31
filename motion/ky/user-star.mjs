import { spec } from "./_dung.mjs";
import { veSao, hoSao, nhaySao } from "./file-star.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 535;
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, hích vai người ngả ra, đầu nghiêng lại ngước nhìn sao, sao đáp xuống thì người gật một cái rồi đứng thẳng",
  spec: spec(DUR, {
    ...nhaySao(DUR, 18.3333, 14.424, T),
    than: { o: "12 22.6667", r: `205L 0, 340O -5, ${T - 15}L -5, 680G 1.2, 820G 0`, tx: `205L 0, 340O -.6667, ${T - 15}L -.6667, 680G 0`, ty: `205L 0, 340O -.5333, ${T - 15}L -.5333, 660G .2, 790G 0` },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "150L 0, 250G .65, 500L .65, 620G 0"),
    mat: { o: "12 6", up: "than", tx: `205L 0, 290O -.4, 410S 1.7333, ${T}L 1.7333, 690G -.2, 830G 0`, ty: `205L 0, 410S -.1333, ${T}L -.1333, 640G .48, 800G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M14.3915 13.3731C13.634 13.1391 12.8352 13.0007 12 13.0007C8.5987 13.0007 5.6813 15.0407 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.2328 21.1859 9.3189 21.6283 11.7697 21.656",
    than: "M11.4433 13.0189C8.2827 13.2277 5.6101 15.2012 4.388 17.9607C3.9013 19.0607 4.504 20.3259 5.6507 20.6872C7.2328 21.1859 9.3189 21.6283 11.7697 21.656",
    dau: "M11.4433 13.0189C11.6273 13.0068 11.8129 13.0007 12 13.0007C12.8352 13.0007 13.634 13.1391 14.3915 13.3731",
    ho: hoSao(18.3333, 14.424) + hoSao(18.3333, 14.424, "vai", 0.16) }, (c, s) => veSao(18.3333, 14.424, c, s)),
};
