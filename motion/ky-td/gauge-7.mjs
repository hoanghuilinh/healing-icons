import { canBi, veBi } from "../ky/gauge-7.mjs";
const VO = "150S .6, 233.333L .6, 316.667S 1.5, 383.333L 1.6, 450F .4, 533.333L -.9, 666.667G -2.7, 716.667L -2.6, 833.333F .5, 933.333S 0";
export default {
  y: "Cần bắn bi sắt bản tự do: cả đồng hồ chùng xuống theo cần bị kéo, buông thì kim phóng dài hẳn ra ngoài như mũi lao cắm vào không trung, trục giữ đó rồi lôi cả đồng hồ nhảy lên góc trái theo kim, nhả ra thì rơi phịch về",
  spec: canBi(1050, {
    keo: "150S 1.4, 233.333L 1.4, 316.667S 2.55, 383.333L 2.6, 450F -2.6, 533.333L -2.6, 666.667G .6, 783.333S -.3, 883.333S 0",
    tho: "416.667L 0, 500O -4.3, 550L -4.25, 666.667G 0",
    vo: { tx: VO, ty: VO, r: "383.333S 4, 450F 0, 550L 0, 666.667G 13, 833.333F -3, 950S 0" }, hien: [414, 670],
  }),
  ve: veBi,
};
