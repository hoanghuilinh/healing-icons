import goc, { TEN } from "../ky/arrow-door-out-3.mjs";
import { cuaO, gon } from "../ky/arrow-door-out.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 1100;
export default {
  y: "Cánh cửa dạt mở, mũi tên lùi sâu hút vào tận trong nhà, rồi vọt qua khung cửa bay vút ra ngoài lượn một nhịp sóng, luồng gió lôi cả khung chúi theo và quật cánh cửa phành phạch mấy nhịp nhỏ dần",
  spec: gon(spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "260S -8.6, 295L -8.6, 445F 2.7, 500O 3.5, 610L 3.5, 820G -.5, 960G 0", duoi: "235S -6.3, 300L -6.3, 480F 2, 560O 3.2, 615L 3.2, 830G -.4, 970G 0", cup: "70S 14, 130L 14, 230S 0, 300L 0, 375S 14, 450L 14, 530S -3, 760G 0", nghieng: "420L 0, 505S -11, 610S 9, 730S -3, 860G 0", lech: "420L 0, 515S -1.5, 625S 1.1, 740S -.2, 860G 0" }),
    ...cuaO(DUR, -1, { canh: "200S 7.3, 455L 7.3, 610S 12.6, 710S 7, 790S 11.6, 880S 8.2, 965S 10.3, 1045S 9.668", rut: "70S 1.6, 130L 1.6, 250S .6, 320L .6, 390S 1.6, 455L 1.6, 550S 0", dich: { tx: "240S -2, 300L -2, 400S -2.6, 455L -2.6, 610S 2.4, 710S -1, 810S .4, 915S 0", ty: "468L 0, 560O -1.3, 650F 0, 710O -.5, 780F 0" } }),
  }, { tron: true })),
  ve: goc.ve,
};
