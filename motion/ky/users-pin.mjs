import { spec, net } from "./_dung.mjs";
import { haiNguoi, DAU5 } from "./users-bookmark.mjs";
import { veGhim, hoGhim, camGhim } from "./user-pin.mjs";
// Nét vai của hai bản Outline mang tên riêng: chỉ nét mới rụt lại nhường chỗ dấu, mảng vai ở bản tô giữ nguyên.
const net2 = (ve) => ({ ...ve, ...Object.fromEntries(["outline", "outline-duo"].map((s) => [s, ve[s].replaceAll('"vai"', '"vain"')])) });
const DUR = 900, T = 330, X = 14, Y = 16.5, YT = 16.5137;
export default {
  y: "Ghim nhấc lên ngả ra rồi cắm phập sâu xuống, đất rung hất người trước nảy thẳng lên, người sau nảy theo trễ hơn và thấp hơn, ghim còn rung quanh mũi một lúc rồi đứng yên",
  spec: spec(DUR, {
    // Trên ghim là đầu người sau nên chỉ nhấc cao 1,35, đầu ấy cũng né lên một chút; dưới mũi còn trống nên cắm sâu quá chỗ nghỉ rồi mới trồi về.
    ghim: { ...camGhim(DUR, X, Y, T, { cao: 1.35 }), up: "lun" },
    lun: { o: "14 16.5", ty: `${T - 60}L 0, ${T}L .55, ${T + 60}L .55, ${T + 210}G 0` },
    truoc: { o: "7 16", ty: `${T}L 0, 425O -1, 465L -1, 600F .15, 730G 0` },
    vai: { o: "7 16", up: "truoc", sy: `600L 1, 655O .955, 800G 1` },
    vain: { o: "7 16", up: "truoc", sy: `600L 1, 655O .955, 800G 1`, d: `${T - 40}L 0, ${T + 40}G .06, 470L .06, 640G 0` },
    // Hai lỗ khoét đi giữa vai và ghim, để mép khe liền một đường cong lúc ghim lún xuống còn vai nảy lên.
    noi1: { o: "14 16.5", up: "truoc", ty: `${T - 30}L 0, ${T}L .2, 380O .7, 430L .62, 470L .5, 600G 0`, tx: `${T}L 0, 380O -.24, 430L -.16, 480L 0` },
    noi2: { o: "14 16.5", up: "truoc", ty: `${T - 30}L 0, ${T}L .4, 380O 1.4, 430L 1.25, 470L 1, 600G 0`, tx: `${T}L 0, 380O -.48, 430L -.32, 480L 0` },
    dau1: { o: "7 4.75", up: "truoc", ty: `${T}L 0, 395O .3, 500G -.4, 530L -.4, 660G .3, 810G 0` },
    dau2: { o: "12 4.75", ty: `20L 0, 150G -.17, 235L -.17, ${T}G 0, ${T + 70}L 0, 500O -1, 535L -1, 680F .3, 830G 0` },
  }, { tron: true }),
  ve: net2(haiNguoi({
    dau: DAU5,
    vai: "M9.0143 9.8979C8.39 9.6472 7.7146 9.5004 7 9.5004C4.855 9.5004 3 10.7294 2.094 12.5204C1.694 13.3114 2.12201 14.2772 2.96001 14.5683C3.99101 14.9265 5.368 15.2514 7 15.2514C7.6298 15.2514 8.20731 15.1928 8.75571 15.1125",
    nen2: "M12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.9187 2.5 10.9495 2.57311 11.0702 2.8282C11.3458 3.41099 11.5 4.06249 11.5 4.75C11.5 5.43744 11.3458 6.08888 11.0702 6.67163C10.9767 6.86944 11.9175 7 12 7Z",
    khe: hoGhim(X, YT) + ["vai", "noi1", "noi2"].map((p) => hoGhim(X, YT, p, 0.12)).join(""),
    phu: (c, s) => veGhim(X, /fill/.test(s) ? YT : Y, c, s),
  })),
};
