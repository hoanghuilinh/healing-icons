import { cuaSap } from "../ky/border-x.mjs";
const { spec, ve } = cuaSap(940, {
  cua: "120S -1.15, 145L -1.15, 315S 3.33, 360L 3.33, 560G -2.7, 720S .7, 850S 0", bat: "362L 0, 363L 1.66, 580G -2.2, 740S .5, 860S 0",
  cot: ["332L 0, 445O 4.2, 475L 4.2, 650G -.9, 780S .2, 870S 0", "344L 0, 455O 5.9, 485L 5.9, 675G -1.1, 800S .25, 885S 0"],
  giua: { sx: "300L 1, 335S .75, 370L .75, 540G 1.15, 710S 1", sy: "293L 1, 346S 2.4, 370L 2.4, 540G .88, 710S 1" },
});
export default { y: "Cửa thang máy: hai cánh cửa dạt ra lấy đà rồi sập vào, mỗi cánh lùa chấm của nó kẹp cứng chấm giữa, chấm giữa bị bóp phọt dài ra thúc cột chấm vọt khỏi khung cả trên lẫn dưới, cửa vướng nên bật mở ra ngoài khung, chấm văng về rồi yên", spec, ve };
