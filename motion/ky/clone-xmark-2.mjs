import { spec, net } from "./_dung.mjs";
import { chong, to } from "./clone.mjs";
// Hai lưỡi kéo quay quanh đinh ở giữa tờ trước. Tờ sau ở bản Outline Duo cao hơn 0,3333 như hình gốc.
const MOT = "M17 17 11.6667 11.6667", HAI = "M11.6667 17 17 11.6667", keo = (c) => net("mot", MOT, c) + net("hai", HAI, c);
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
const ve = (h) => chong([to("truoc", 7.6667, 7.6667), to("sau", 3, 3, 13.3333, h)], { khe: 2, lo: ranh("mot", MOT) + ranh("hai", HAI), tren: { outline: keo(2), "outline-duo": keo(1), "fill-duo": keo(1) } });
/** Lưỡi trái và phải quay ngược nhau. */
export const luoi = (s) => ({ mot: { o: "14.3333 14.3333", up: "truoc", r: s }, hai: { o: "14.3333 14.3333", up: "truoc", r: s.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => (+b ? (a ? ` ${b}` : ` -${b}`) : " 0")) } });
export default {
  y: "Cái kéo: hai nét chéo há ra rồi khép nhọn cắt hai nhát, mỗi nhát tờ trước chồm tới, tờ sau đứt thêm một đoạn nên tụt xuống và nghiêng đi, rồi được kéo trả về chỗ",
  spec: spec(1000, {
    ...luoi("120O -12, 220F 27, 250L 27, 370G -8, 470F 29, 510L 29, 720G -3, 860G 0"),
    truoc: { o: "14.3333 21", ty: "120O .6, 220F -.8, 370G .3, 470F -.7, 640G 0", r: "120O 2, 220F -3, 370G 1.5, 470F -4, 680G .6, 820G 0" },
    sau: { o: "7.6667 16.3333", ty: "205L 0, 310F 1, 455L 1, 580F 5, 640L 5, 810G -.3, 930G 0", tx: "455L 0, 580F .6, 640L .6, 810G 0", r: "205L 0, 310F -5, 455L -5, 580F -12, 640L -12, 810G 1.5, 930G 0" },
  }),
  ve: { ...ve(13.3333), "outline-duo": ve(13.6667)["outline-duo"] },
};
