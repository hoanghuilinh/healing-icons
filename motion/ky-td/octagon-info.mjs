import { lacVong } from "../ky/octagon-info.mjs";
export default {
  y: "Lắc vòng: chữ i là người, biển tám cạnh là cái vòng quanh eo, người đẩy hông làm vòng văng hẳn sang trái, lượn phía trên sang hẳn bên phải, rồi lượn phía dưới về, vòng chao nghiêng theo từng bên, đầu người ngả ngược lại giữ thăng bằng, vòng chậm dần rồi đứng yên",
  ...lacVong(1040, {
    vong: { tx: "140S 1.1, 170L 1.1, 340S -4.4, 545S 4.4, 725S -2, 880S .6, 995S 0", ty: "170L 0, 245S 1.1, 442S -1.9, 640S 1.9, 805S -.6, 960S 0", r: "140S -3, 170L -3, 340S 13, 545S -13, 725S 6, 880S -1.5, 995S 0" },
    nguoi: { ty: "245S 0, 420S -1, 625S 1, 805S 0", tx: "140S -.3, 170L -.3, 310S -1.7, 515S 1.7, 700S -.7, 860S 0", r: "140S -4, 170L -4, 320S 8, 525S -8, 705S 4, 865S -1, 980S 0" },
  }),
};
