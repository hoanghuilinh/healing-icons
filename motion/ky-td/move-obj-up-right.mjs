import goc, { dieu } from "../ky/move-obj-up-right.mjs";
export default {
  y: "Thả diều: mũi tên chùng xuống rồi vọt ra ngoài góc, ô vuông bị giật nhấc bổng lên giữa khung như cái đuôi diều, đu văng hẳn xuống dưới, quật ngược lên trên, lúc lắc nhỏ dần, rồi cả diều lẫn đuôi chao hạ về chỗ",
  spec: dieu(1180, {
    mui: "165S -2, 200L -2, 340O 6.8, 680L 6.6, 930G -.6, 1090G 0", duoi: "165S -1.6, 200L -1.6, 355O 7.2, 680L 7, 940G -.6, 1100G 0", nghieng: "200L 0, 340O -9, 490S 7, 660S -5, 850S 0", cup: "200L 0, 325O 11, 500S 0",
  }, { chung: "165S .6, 200L .6, 290S -2, 385S .5, 520S 0", treo: "200L 0, 290S 7, 460S -42, 640S 28, 820S -11, 1000S 0", tre: "200L 0, 300S 10, 490S -14, 670S 10, 850S -4, 1010S 0" }),
  ve: goc.ve,
};
