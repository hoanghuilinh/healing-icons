import { kepGap } from "../ky/border-y.mjs";
const { spec, ve } = kepGap(960, {
  bop: "120S -6, 145L -6, 305S 18.6, 360L 18.6, 560G -13, 740S 2.6, 880S 0", tuot: [292, 470, 11.8], nha: "510L 1, 730G -.06, 880S 0", ve: "375L 1, 580G -1.6, 750S .3, 880S 0", tho: 1.4,
});
export default { y: "Kẹp gắp: hai vạch là hai càng kẹp có bản lề bên trái, hai đầu phải há ra rồi chụm sập lại bóp trúng chấm cuối, chấm trơn tuột về phía bản lề húc cả hàng giữa phóng ra ngoài khung bên trái, rồi càng bật há rộng, hàng chấm lăn giãn về chỗ", spec, ve };
