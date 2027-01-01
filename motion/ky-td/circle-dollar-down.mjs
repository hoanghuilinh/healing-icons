import goc, { xep } from "../ky/circle-dollar-down.mjs";
const n1 = { vong: 0.93, dola: 0.94, be: 1.03, ha: 0.5, dat: [-0.5, 0.3], mep: 10 }, n2 = { vong: 0.86, dola: 0.9, be: 1.07, ha: 0.9, dat: [-1, 0.9], mep: 22 }, n3 = { vong: 0.78, dola: 0.85, be: 1.12, ha: 1, dat: [-1.5, 1.8], mep: 34 };
export default {
  y: "Giá rơi ba bậc: mũi tên rướn lên rồi tụt từng bậc mỗi lúc một sâu, rơi hẳn qua đáy, mỗi bậc đồng tiền xẹp thêm một nấc và sụt xuống theo, ký hiệu đô la bẹp dí, rồi tất cả chậm rãi căng lại và leo về",
  spec: xep(1200, {
    mui: "125S -2.2, 135L -2.2, 240S 1.4, 295L 1.4, 400S 4.6, 455L 4.6, 570S 8.3, 630L 8.3, 1060S -.35, 1170G 0",
    duoi: "125S -2.2, 135L -2.2, 240S .9, 295L 1.4, 400S 4, 455L 4.6, 570S 7.5, 630L 8.3, 1060S -.35, 1170G 0",
    xoe: "125S 0, 135L 0, 240S -5, 295L 0, 400S -5, 455L 0, 570S -6, 630L 0, 1060S 0, 1170G 0",
  }, [["175L", {}], ["275S", n1], ["335L", n1], ["440S", n2], ["495L", n2], ["610S", n3], ["650L", n3], ["1070S", { vong: 1.03, dola: 1.05, be: 0.99 }], ["1175G", {}]]),
  ve: goc.ve,
};
