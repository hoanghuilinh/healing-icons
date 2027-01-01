import goc, { xep } from "../ky/circle-dollar-down.mjs";
const n1 = { vong: 0.93, dola: 0.94, be: 1.03, ha: 0.5, dat: [-0.5, 0.3], mep: 10 }, n2 = { vong: 0.86, dola: 0.87, be: 1.07, ha: 0.9, dat: [-1, 0.9], mep: 22 }, n3 = { vong: 0.78, dola: 0.8, be: 1.12, ha: 1, dat: [-1.5, 1.8], mep: 34 };
export default {
  y: "Giá rơi ba bậc: mũi tên rướn lên rồi tụt từng bậc mỗi lúc một sâu, rơi hẳn qua đáy, mỗi bậc đồng tiền xẹp thêm một nấc và sụt xuống theo, ký hiệu đô la bẹp dí, rồi tất cả chậm rãi căng lại và leo về",
  spec: xep(1200, {
    mui: "140S -2.2, 155L -2.2, 275S 1.4, 335L 1.4, 455S 4.6, 515L 4.6, 650S 8.3, 715L 8.3, 1060S -.35, 1170G 0",
    duoi: "140S -2.2, 155L -2.2, 275S .9, 335L 1.4, 455S 4, 515L 4.6, 650S 7.5, 715L 8.3, 1060S -.35, 1170G 0",
    xoe: "140S 0, 155L 0, 275S -5, 335L 0, 455S -5, 515L 0, 650S -6, 715L 0, 1060S 0, 1170G 0",
  }, [["200L", {}], ["315S", n1], ["380L", n1], ["500S", n2], ["560L", n2], ["695S", n3], ["740L", n3], ["1070S", { vong: 1.03, dola: 1.05, be: 0.99 }], ["1175G", {}]]),
  ve: goc.ve,
};
