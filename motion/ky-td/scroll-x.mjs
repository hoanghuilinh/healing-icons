import { cuon, veCuon, thanh, nang, TO } from "../ky/scroll-x.mjs";
const DUR = 1050;
const B = cuon(DUR, "x", {
  vong: thanh(DUR, "150S 1.6, 183.333L 1.6, 333.333O -7.6, 433.333L -7.6, 583.333S 1.5, 633.333L 1.5, 766.667S -.3, 900S 0", "150S -1.6, 183.333L -1.6, 333.333O 7.6, 433.333L 7.6, 583.333S -1.5, 633.333L -1.5, 766.667S .3, 900S 0", "150S .9, 183.333L .9, 316.667O -.8, 433.333L -.8, 583.333S .8, 633.333L .8, 766.667S -.2, 900S 0"),
  dau: { t: "150S .8, 191L .8, 333.333O -4.4, 450L -4.4, 616.667S .9, 650L .9, 783.333S -.4, 916.667S 0", gap: "150S 5, 183.333L 5, 333.333O -16, 450L -16, 616.667S 5, 650L 5, 783.333S -4, 916.667S 0" },
  cuoi: { t: "150S -.8, 191L -.8, 333.333O 4.4, 450L 4.4, 616.667S -.9, 650L -.9, 783.333S .4, 916.667S 0", gap: "150S 5, 183.333L 5, 333.333O -16, 450L -16, 616.667S 5, 650L 5, 783.333S -4, 916.667S 0" },
});
export default {
  y: "Hai mũi bóp vòng tròn thành viên đứng hẹp, vòng bung phắt ra cả hai phía thành thanh cuộn dài hất văng hai mũi cùng lúc, rồi hai mũi dội về ép thanh lùn lại thành viên đứng, vòng phồng tròn trở lại",
  spec: B.spec, ve: veCuon("x", B.nac, TO, nang),
};
