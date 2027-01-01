import goc, { cat } from "../ky/caret-reduce-y.mjs";
export default {
  y: "Như cái đồng hồ cát bị xô mạnh: nghiêng hẳn sang trái rồi lật bật qua góc đáy phải chới với, đổ về đập đáy xuống bàn, khối trên văng cao lên rồi đè ập xuống làm khối dưới lún bè ra, cả cặp lắc thêm một nhịp",
  spec: cat(1060, {
    lac: "140S -8, 250F 0, 410S 9.5, 445L 9.5, 555F 0, 710L 0, 820S -4, 975S 0",
    tren: [{ r: "140S -4, 290S -5, 445S 3.5, 590S -6, 740S 3, 920G 0", ty: "505L 0, 598S -3.4, 604L -3.4, 710F .25, 762O .9, 780L .9, 885S -.9, 1020G 0" }, { sau: "706L 0, 762O .9, 860S -.35, 980G 0", xoe: "706L 0, 762O .5, 860S -.15, 980G 0" }, [705, 981]],
    duoi: [{}, { mui: "553L 0, 580O .25, 706L .2, 762O .9, 780L .9, 870S -.4, 980G 0", xoe: "553L 0, 580O .15, 706L .1, 762O .7, 780L .7, 870S -.2, 980G 0" }, [552, 981]],
  }),
  ve: goc.ve,
};
