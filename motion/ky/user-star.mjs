import { spec } from "./_dung.mjs";
import { veSao, hoSao, nhaySao } from "./file-star.mjs";
import { nguoiRut, vaiRut } from "./user-pin.mjs";
const DUR = 880, T = 535;
export default {
  y: "Sao nhún xuống rồi nhảy lên xoay đúng một cánh, hích vai người ngả ra, đầu nghiêng lại ngước nhìn sao, sao đáp xuống thì người gật một cái rồi đứng thẳng",
  spec: spec(DUR, {
    ...nhaySao(DUR, 13.75, 10.818, T),
    than: { o: "9 17", r: `205L 0, 340O -5, ${T - 15}L -5, 680G 1.2, 820G 0`, tx: `205L 0, 340O -.5, ${T - 15}L -.5, 680G 0`, ty: `205L 0, 340O -.4, ${T - 15}L -.4, 660G .15, 790G 0` },
    // Đầu nét vai rụt lại lúc dấu tới gần, khe giữ trên 0,6.
    ...vaiRut(DUR, "150L 0, 250G .65, 500L .65, 620G 0"),
    mat: { o: "9 4.5", up: "than", tx: `205L 0, 290O -.3, 410S 1.3, ${T}L 1.3, 690G -.15, 830G 0`, ty: `205L 0, 410S -.1, ${T}L -.1, 640G .36, 800G 0` },
  }, { tron: true }),
  ve: nguoiRut({
    vai: "M10.7936 10.0298C10.2255 9.85429 9.62639 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.42458 15.8894 6.98919 16.2212 8.82729 16.242",
    than: "M8.5825 9.7642C6.212 9.9208 4.2076 11.4009 3.291 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5154C5.42458 15.8894 6.98919 16.2212 8.82729 16.242",
    dau: "M8.5825 9.7642C8.7205 9.7551 8.8597 9.7505 9 9.7505C9.6264 9.7505 10.2255 9.8543 10.7936 10.0298",
    ho: hoSao(13.75, 10.818) + hoSao(13.75, 10.818, "vai", 0.12) }, (c, s) => veSao(13.75, 10.818, c, s)),
};
