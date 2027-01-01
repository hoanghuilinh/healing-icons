import goc, { phap } from "../ky/arrows-rotate-center.mjs";
export default {
  y: "Tâm co lại hút hai cung vặn ngược vào, rồi đập phập một cái, xung hất hai mũi tên vòng văng ra quay trọn cả vòng, vừa khớp vào chỗ thì tâm nảy đáp một nhịp nhỏ",
  spec: phap(1060, {
    tam: "175S .82, 210L .82, 300O 1.12, 385G 1.18, 430L 1.18, 590G .97, 720L .97, 805O 1.09, 980G 1",
    quay: "175S 20, 245L 20, 735S -368, 880G -359, 1010G -360",
    to: "175S .92, 235L .92, 420G 1.08, 600L 1.08, 760G .99, 900G 1",
    cup: "245L 0, 380G 12, 540L 12, 740G -6, 880G 0",
  }),
  ve: goc.ve,
};
