import { spec, net } from "./_dung.mjs";
import { haiNguoi, DAU5 } from "./users-bookmark.mjs";
import { veGhim, hoGhim, camGhim } from "./user-pin.mjs";
// Nét vai của hai bản Outline mang tên riêng: chỉ nét mới rụt lại nhường chỗ dấu, mảng vai ở bản tô giữ nguyên.
const net2 = (ve) => ({ ...ve, ...Object.fromEntries(["outline", "outline-duo"].map((s) => [s, ve[s].replaceAll('"vai"', '"vain"')])) });
const DUR = 900, T = 330, X = 18.6667, Y = 22, YT = 22.0183;
export default {
  y: "Ghim nhấc lên ngả ra rồi cắm phập sâu xuống, đất rung hất người trước nảy thẳng lên, người sau nảy theo trễ hơn và thấp hơn, ghim còn rung quanh mũi một lúc rồi đứng yên",
  spec: spec(DUR, {
    // Trên ghim là đầu người sau nên chỉ nhấc cao 1,35, đầu ấy cũng né lên một chút; dưới mũi còn trống nên cắm sâu quá chỗ nghỉ rồi mới trồi về.
    ghim: { ...camGhim(DUR, X, Y, T, { cao: 1.8 }), up: "lun" },
    lun: { o: "18.6667 22", ty: `${T - 60}L 0, ${T}L .7333, ${T + 60}L .7333, ${T + 210}G 0` },
    truoc: { o: "9.3333 21.3333", ty: `${T}L 0, 425O -1.3333, 465L -1.3333, 600F .2, 730G 0` },
    vai: { o: "9.3333 21.3333", up: "truoc", sy: `600L 1, 655O .955, 800G 1` },
    vain: { o: "9.3333 21.3333", up: "truoc", sy: `600L 1, 655O .955, 800G 1`, d: `${T - 40}L 0, ${T + 40}G .06, 470L .06, 640G 0` },
    // Hai lỗ khoét đi giữa vai và ghim, để mép khe liền một đường cong lúc ghim lún xuống còn vai nảy lên.
    noi1: { o: "18.6667 22", up: "truoc", ty: `${T - 30}L 0, ${T}L .2667, 380O .9333, 430L .8267, 470L .6667, 600G 0`, tx: `${T}L 0, 380O -.32, 430L -.2133, 480L 0` },
    noi2: { o: "18.6667 22", up: "truoc", ty: `${T - 30}L 0, ${T}L .5333, 380O 1.8667, 430L 1.6667, 470L 1.3333, 600G 0`, tx: `${T}L 0, 380O -.64, 430L -.4267, 480L 0` },
    dau1: { o: "9.3333 6.3333", up: "truoc", ty: `${T}L 0, 395O .4, 500G -.5333, 530L -.5333, 660G .4, 810G 0` },
    dau2: { o: "16 6.3333", ty: `20L 0, 150G -.2267, 235L -.2267, ${T}G 0, ${T + 70}L 0, 500O -1.3333, 535L -1.3333, 680F .4, 830G 0` },
  }, { tron: true }),
  ve: net2(haiNguoi({
    dau: DAU5,
    vai: "M12.0191 13.1972C11.1867 12.8629 10.2861 12.6672 9.3333 12.6672C6.4733 12.6672 4 14.3059 2.792 16.6939C2.2587 17.7485 2.8293 19.0363 3.9467 19.4244C5.3213 19.902 7.1573 20.3352 9.3333 20.3352C10.1731 20.3352 10.9431 20.2571 11.6743 20.15",
    nen2: "M16 9.3333C17.6569 9.3333 19 7.9902 19 6.3333C19 4.6765 17.6569 3.3333 16 3.3333C15.8916 3.3333 14.5993 3.4308 14.7603 3.7709C15.1277 4.548 15.3333 5.4167 15.3333 6.3333C15.3333 7.2499 15.1277 8.1185 14.7603 8.8955C14.6356 9.1593 15.89 9.3333 16 9.3333Z",
    khe: hoGhim(X, YT) + ["vai", "noi1", "noi2"].map((p) => hoGhim(X, YT, p, 0.16)).join(""),
    phu: (c, s) => veGhim(X, /fill/.test(s) ? YT : Y, c, s),
  })),
};
