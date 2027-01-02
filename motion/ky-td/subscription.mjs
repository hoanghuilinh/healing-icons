import { chuKy, quayVot } from "../ky/subscription.mjs";
export default {
  y: "Gia hạn: vòng kỳ hạn lùi lại lấy đà rồi vọt trọn một chu kỳ cỡ lớn, vừa chạy đuôi vừa vơi đi, cả vòng bật nhảy lên khi mũi lướt qua đỉnh, đồng đô la bị quệt nảy cao lật một cái như tung đồng xu, rơi xuống làm vòng lún, rồi vòng đầy lại",
  ...chuKy(1040, {
    r: `155S -40, 178L -40, ${quayVot(178, -40, 660, 372)}, 850S 357, 980S 360`, rut: "178L 0, 340S 46, 490L 46, 740S -5, 900S 0",
    d: { lat: "482L 0, 675S 180, 676L 0", to: "482L 1, 580O 1.15, 770S .93, 920S 1" }, nay: "482L 0, 590O -1.1, 720F .8, 880S 0",
    h: { ty: "155S .7, 178L .7, 480S -2, 560L -2, 715F .9, 760O 1.1, 930S 0" },
  }),
};
