import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { cuaO, gon, veCuaO } from "./arrow-door-out.mjs";
export const TEN = { chop: [23, 12], canh: [[19.3333, 8.3333], [19.3333, 15.6667]], duoi: [15, 12] };
const DUR = 1000;
export default {
  y: "Cánh cửa dạt mở nhường chỗ, mũi tên lùi sâu hút hẳn vào trong nhà, rồi vọt thẳng ra qua khung cửa, luồng gió kéo cánh cửa sập theo rồi phành phạch qua lại nhỏ dần",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "260S -7.7, 295L -7.7, 440F -.6, 475O -.13, 590L -.13, 760G -.6, 890G 0", duoi: "235S -5.5, 300L -5.5, 470F 1.2, 530O 2.4, 595L 2.4, 770G -.3, 900G 0", cup: "70S 13, 130L 13, 230S 0, 300L 0, 375S 13, 450L 13, 530S 0" }),
    ...cuaO(DUR, -1, { canh: "200S 7.2, 450L 7.2, 595S 12.3, 690S 7.6, 775S 11, 865S 8.9, 950S 9.668", rut: "70S 1.5, 130L 1.5, 250S .6, 320L .6, 390S 1.5, 445L 1.5, 540S 0", dich: { tx: "240S -.5, 300L -.5, 400S -1.1, 450L -1.1, 595S .9, 690S -.5, 775S .2, 865S 0" } }),
  }, { tron: true })),
  ve: veCuaO(-1, TEN),
};
