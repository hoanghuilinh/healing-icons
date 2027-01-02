import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Ngoặc là người dang hai tay đón mũi tên =====
// Mỗi tay hai khúc: cánh tay từ vai (góc phải) tới khuỷu, cẳng tay từ khuỷu tới bàn tay. o: 0 là hình nghỉ, -1 dang rộng, 1 quàng ôm.
const T = { chop: [13.6667, 12], canh: [[9, 7.3333], [9, 16.6667]], duoi: [3.6667, 12] }, RAD = Math.PI / 180;
const tay = (H) => ([o]) => {
  const mem = o < 0 ? 1.9 + 0.5 * -o : 1.9, k = Math.abs(o), g = o < 0 ? H.dang : H.om, a = (180 + g[0] * k) * RAD, b = a + g[1] * k * RAD, la = 4.8333 + (g[2] - 4.8333) * k, lb = 2.5 + (g[3] - 2.5) * k, V = [20.3333, 3.6667], K = [V[0] + la * Math.cos(a), V[1] + la * Math.sin(a)], B = [K[0] + lb * Math.cos(b), K[1] + lb * Math.sin(b)], soi = ([x, y]) => [x, 24 - y];
  return boGoc([B, K, V, soi(V), soi(K), soi(B)], [mem, 2.6667, 2.6667, mem], 3.4 + 20 * (mem - 1.9));
};
/** H.om, H.dang: [cánh tay quay, cẳng tay gập thêm (độ, dương là vểnh lên, âm là cụp xuống), dài cánh tay, dài cẳng tay]; moc: o, lung (cả ngoặc dời ngang). */
export const omLay = (dur, H, { o, lung }, ten) => {
  const f = doc("tx", o, dur), P = dangNe(dur, "n", giuNac(dur, (t) => [f(t)], [0.07]), [0.005], { up: "nguoi", tranh: [lung] }), than = (c) => lopDang(P, tay(H), "net", c);
  const X = doc("tx", lung, dur), K = tenNe(dur, T, ten, [{ P, ve: tay(H), dich: (t) => [X(t), 0], moc: lung, loc: ([x]) => x > 19.5 }]);
  return { spec: spec(dur, { ...P.bp, nguoi: { o: "12 12", tx: lung }, ...nhe(K.bp) }, { tron: true }), ve: noi({ outline: than(1) + veTen(T, 2), "outline-duo": than(1) + veTen(T, 1), fill: than(1) + veTen(T, 2), "fill-duo": mo(0.4, than(2)) + veTen(T, 1) }, T) };
};
export default {
  y: "Ngoặc là người dang rộng hai tay đón: mũi tên lùi lại rồi chạy ào vào lòng, húc vào ngực làm ngoặc ngả lùi, hai tay cụp xuống quàng lấy sau lưng mũi tên, siết một cái làm cánh tên co lại, rồi buông tay ra cho mũi tên lùi về",
  ...omLay(960, { dang: [11, 8, 5, 3], om: [-3, -53, 8.4, 5.3] }, { o: "165S -1, 300L -1, 440S 1, 530L 1, 690S -.18, 860S 0", lung: "316.7L 0, 410O 1.7, 500S .9, 580L .9, 740S -.3, 870S 0" }, {
    mui: "165S -2.2, 212L -2.2, 316.7F 4.27, 410O 5.97, 500S 4.75, 590L 4.75, 765G -.5, 890G 0", duoi: "165S -2.2, 215L -2.2, 335F 4, 430O 5.6, 585L 5.2, 770G -.4, 895G 0", cup: "215L 0, 316.7F 5, 400O -4, 430L -4, 500S 4, 590L 4, 700G 0",
  }),
};
