import goc, { gatO } from "../ky/organize-objs.mjs";
const DUR = 1050;
const sp = gatO(DUR, {
  tren: "166.667S 8.6, 216.667L 8.8, 416.667S -5.6, 500L -5.6, 700S .5, 866.667S 0", duoi: "166.667S 2.6, 233.333L 2.6, 433.333S -8.6, 500L -8.6, 666.667F 2.6, 733.333L 2.6, 916.667S 0", ngang: "166.667S 3, 233.333L 3, 333.333S 1.7, 366.667L 1.7, 466.667S .5, 666.667S 0",
  o2: { tx: "180S 2.6, 283L 2.6, 400O -1.3, 660G 0", ty: "180S .4, 283L .4, 380O .8, 600G 0", r: "180S 15, 275L 15, 475S -98, 650G -90" }, o1: { tx: "210S 2.2, 360L 2.2, 480O -.9, 740G 0", ty: "180S -.5, 360L -.5, 460O -1.1, 690G 0", r: "210S 10, 352L 10, 552S -98, 730G -90" },
});
for (const k of ["o1", "o2", "t1", "t2"]) sp.parts[k].deu = "90";
export default {
  y: "Hai ô văng xộc xệch khỏi hàng, mũi tên hai đầu thu ngắn rồi phóng vuốt ngược lên như thanh răng, ngạnh quệt vào ô nào thì ô đó lăn trọn một phần tư vòng rồi ngồi khít vào hàng, mũi vọt quá nóc rồi thả đầu dưới đập xuống",
  spec: sp, ve: goc.ve,
};
