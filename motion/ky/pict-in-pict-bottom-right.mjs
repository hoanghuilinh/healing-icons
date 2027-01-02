import { spec } from "./_dung.mjs";
import { pip, vePip } from "./pict-in-pict-bottom-left.mjs";
export const G = [1, 1];
const DUR = 950;
export default {
  y: "Mũi tên thu mình rồi nhảy phốc lên lưng cửa sổ nhỏ, cửa sổ bẹp xuống, cả khung trĩu nghiêng về góc phải như khay lệch cân, rồi khay cân lại nghiêng ngược, mũi tên trượt dốc về chỗ, cửa sổ phồng lên",
  spec: spec(DUR, pip(DUR, G, {
    cao: "133.33S -.4, 333.33L -.4, 400O -1.65, 566.67L -1.65, 716.67G .5, 866.67G 0", rong: "333.33L 0, 400O .7, 566.67L .7, 716.67G -.2, 866.67G 0", heDoc: null, heNgang: null,
    ten: {
      x: "133.33S -.5, 150L -.5, 333.33S 4.4, 533.33L 4.4, 700G -.5, 850G 0", y: "133.33S .5, 150L .5, 216.67O -.6, 283.33L -.6, 333.33F -.35, 400O .8, 533.33L .8, 616.67S .2, 700S .4, 850G 0",
      ngan: "133.33S 1.6, 150L 1.6, 250O .3, 333.33L .3, 383.33O 1.7, 533.33L 1.5, 700G -.3, 850G 0", r: "150L 0, 250S -10, 350F 0, 700G 0", cup: "133.33S -6, 150L -6, 250O 8, 333.33L 8, 383.33O -7, 533.33L -7, 700G 0",
    },
    root: { o: "12 12", r: "133.33S -3, 333.33L -3, 466.67O 14, 550L 14, 716.67G -5, 866.67G 0", ty: "333.33L 0, 466.67O .9, 550L .9, 716.67G -.3, 866.67G 0", tx: "333.33L 0, 466.67O .5, 550L .5, 716.67G -.2, 866.67G 0" },
    tam: { o: "21.3333 21.3333", sx: "333.33L 1, 416.67O 1.045, 566.67L 1.045, 716.67G .985, 866.67G 1", sy: "333.33L 1, 416.67O .95, 566.67L .95, 716.67G 1.015, 866.67G 1" },
  }), { tron: true }),
  ve: vePip(G, { hep: false }),
};
