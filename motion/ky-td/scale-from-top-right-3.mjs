import { tiengVong } from "../ky/scale-from-top-right-3.mjs";
export default {
  y: "Tiếng vọng: lớp góc trong cùng ở góc trên phải rụt lại lấy hơi, rồi bung rộng ra tròn như làn sóng âm, dồn lớp giữa tròn theo bung ra sau một nhịp, lớp giữa dồn góc khung phồng hẳn ra ngoài sau cùng, rồi từng lớp thu về vuông vắn theo đúng thứ tự, sóng tắt dần",
  ...tiengVong(960, {
    e: ["125S -1.9, 155L -1.9, 350G 8.4, 435L 8.4, 655S -.8, 780S 0", "195L 0, 410G 7.2, 500L 7.2, 725S -.7, 850S 0", "255L 0, 465G 5.5, 560L 5.5, 785S -.5, 890S 0"],
    tron: [7, 6.5, 8], nac: 0.6,
  }),
};
