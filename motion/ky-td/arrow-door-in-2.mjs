import goc, { TEN2, cua2 } from "../ky/arrow-door-in-2.mjs";
import { tenKeo } from "../ky/arrow-diagonal-in.mjs";
import { spec } from "./_td.mjs";
const DUR = 960;
export default {
  y: "Mũi tên lùi xa lấy đà rồi lao vào húc mạnh mép cửa, cánh cửa đập văng quanh bản lề, cả khung bị hất nhổm sang trái, rồi cánh cửa dội bật lại đánh mũi tên văng ngược ra ngoài, chúc mũi, chao về chỗ",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN2, {
      mui: "185S -4.3, 215L -4.3, 375F 7.6, 410O 8.4, 460L 8.4, 615G -3.2, 800G 0", duoi: "185S -2.2, 225L -2.2, 395F 6.2, 440O 7.2, 470L 7.2, 635G -3, 820G 0",
      cup: "225L 0, 330S 14, 480L 14, 600S -4, 760G 0", lech: "347L 0, 364S .3, 380S 1, 436O 1.3, 470L 1.3, 640G -.3, 820G 0", nghieng: "470L 0, 625G -9, 800G 0",
    }),
    ...cua2(DUR, { canh: "347L 9.6667, 364S 8.5, 380S 5.85, 434O 5.8, 474L 5.9, 620G 11, 780G 8.8, 910G 9.6667", rut: "235L 0, 320S .95, 500L .95, 620S 0", dich: { tx: "80L 0, 190S .7, 230L .7, 347S .4, 364S -.85, 380S -3, 436O -3.4, 470L -3.4, 645G 1.2, 830G 0", ty: "347L 0, 364S -.3, 380S -1, 436O -1.3, 470L -1.3, 645G .2, 830G 0" } }),
  }, { tron: true }),
  ve: goc.ve,
};
