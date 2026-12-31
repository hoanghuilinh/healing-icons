import { spec } from "./_td.mjs";
import goc, { PHAI, DAY, quayBanh } from "../ky/map-settings.mjs";
import { tatNep } from "../ky/map-refresh.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 1040, T0 = 130, T1 = 640;
export default {
  y: "Bánh răng vặn ngược lấy đà đẩy tờ bản đồ giãn ra, rồi phồng to quay trọn một vòng, răng ngoạm mép giấy cuốn cả tờ vào từng nấc dài, các nếp gấp dồn sâu như đàn xếp, bánh khớp lại thì nhả giấy bung vọt ra quá đà rồi phẳng lại",
  spec: spec(DUR, {
    ...tatNep(giay(DUR, { gap: 0.7, sau: 0.75, neo: 1, tre: 9, keo: [1.2, 0], cho: 0, rut: { day: "270L 0, 470O 1.7, 650L 1.7, 800G 0", phai: "165L 0, 390O 1.4, 650L 1.4, 800G 0" }, phai: PHAI, day: DAY, nhip: [[T0, "O", -0.16], [165, "L", -0.16], [240, "O", 0.24], [290, "G", 0.18], [355, "O", 0.54], [405, "G", 0.47], [470, "O", 0.82], [520, "G", 0.75], [590, "O", 1], [T1, "L", 1], [765, "F", -0.08], [830, "O", -0.2], [955, "G", 0]] }), DUR),
    rang: { o: "18.6667 18.6667", r: quayBanh(T0, T1, 800), s: "130O .84, 165L .84, 370G 1.17, 570G 1.17, 730G .95, 880G 1", tx: "165L 0, 370G 1.8, 650G 1.8, 810G 0", ty: "165L 0, 370G 1.8, 650G 1.8, 810G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
