import { keSut } from "../ky/grid-layout-rows.mjs";
export default {
  y: "Hai kệ cùng sút: kệ trên tuột đầu phải rơi gõ bật luôn đinh của kệ dưới, cả hai treo lủng lẳng trên đinh trái đong đưa một nhịp, rồi kệ dưới vung lên hất kệ trên theo, vểnh quá đà rồi lần lượt gài lại",
  ...keSut(1050, {
    tren: { r: "4S -2, 7F 3.2, 10L 3.6, 15F 9, 23O 23.5, 30S 13, 35S 18.5, 37L 18.5, 46S -10, 52F 1.6, 56O -.6, 62S 0" },
    duoi: { r: "15L 0, 23O 24, 30S 12, 35S 17.5, 36L 17.5, 44S -6, 49F 1.4, 54O -.5, 60S 0" }, oan: "15L 0, 18O -.8, 24S .5, 30S 0, 37L 0, 41S .7, 46S -.6, 51S .3, 57S 0",
  }),
};
