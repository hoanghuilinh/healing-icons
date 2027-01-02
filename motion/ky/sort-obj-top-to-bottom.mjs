import { haiO, veHaiO } from "./sort-obj-bottom-to-top.mjs";
export const HINH = { phu: "duoi", mui: "M9 15.3333 12 18.3333 9 21.3333", than: "M12 18.3333h-3.3333c-3.4973 0-6.3333-2.836-6.3333-6.3333h0c0-3.4973 2.836-6.3333 6.3333-6.3333h2.3333" };
const B = haiO(900, {
  ten: { ty: "8S -2.6, 10L -2.6, 18F 1.3, 24L 1.3, 34S -.6, 46S 0", tx: "8S -.7, 10L -.7, 18S 0", r: "8S -6, 10L -6, 18F 8, 24L 8, 34S -3, 46S 0" },
  tren: { ty: "8S -1.6, 10L -1.6, 19F 3.4, 24L 3.4, 33S -1.6, 46S 0" }, duoi: {},
  ep: "14L 0, 18.4F 1.7, 25L 1.7, 32S -1.3, 40S .2, 49S 0", be: "14L 0, 18.4F 1.9, 25L 1.9, 32S -.6, 40S .1, 49S 0",
});
export default {
  y: "Mũi tên vòng rướn lên ôm lưng ô trên, ghì nó trượt tuột xuống đè ô dưới bẹp bè ra hai bên như đệm hơi, giữ một nhịp, rồi đệm phồng cao trở lại đẩy ô trên nẩy lên về chỗ",
  spec: B.spec, ve: veHaiO(B.nac, HINH),
};
