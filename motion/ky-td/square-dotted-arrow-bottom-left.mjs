import { roi } from "../ky/square-caret-down.mjs";
import { pitTong } from "../ky/square-dotted-arrow-bottom-left.mjs";
export default {
  y: "Pít tông bơm hết cỡ: mũi tên rút ra ngoài góc lấy hơi rồi thọc sâu vào ô, dồn hơi làm hai hàng hạt đối diện phồng văng ra khỏi khung, mũi rút phắt lại thì hạt bị hút lõm vào đuổi theo, rồi xếp về hàng",
  ...pitTong(1000, { mui: `175S -2.5, 210L -2.5, ${roi(210, -2.5, 340, 6.2)}, 395O 7.6, 440L 7.6, 640S -1.6, 850G 0`, duoi: "175S -2.3, 222L -2.3, 395S 2.4, 440L 2.4, 660S -1, 860G 0", cup: "210L 0, 338S 8, 410O -4, 640S 0" }, { day: 4.6, hut: 1.5, nac: [0.8, 0.55], moc: [290, 405, 455, 660, 870] }),
};
