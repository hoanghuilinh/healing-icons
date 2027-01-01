import { spec } from "./_dung.mjs";
import { NGHI, ten, tuyen, veBo } from "./arrows-opposite-direction-x.mjs";
// Gốc của họ "hai bên ép vào nhau" (arrows-reduce-*, dùng được cho caret-reduce-*, chevron-reduce-*). Cách dùng:
//   const ep = capDoi(A, B);   A, B là kết quả của ten(...) hay vật nào có .di(dur, mốc) trả về các bộ phận.
//   spec: ep(dur, { mui, duoi, xoe }, { mui, duoi, xoe })   mốc dương là đi vào giữa, âm là dang ra ngoài; tre("mốc", ms) để bên kia đi trễ.
// Khe ngang giữa hai đỉnh lúc nghỉ là 2,67: mỗi đỉnh chỉ tiến vào tối đa .3, hơn nữa thì ở 16 px hai mũi dính thành dấu hoa thị. Sức ép đọc ra ở đuôi và ngạnh.
/** Dời mọi mốc giờ thêm n ms (dãy bắt đầu từ 0). */
export const tre = (moc, n) => `${n}L 0, ` + moc.split(",").map((x) => { const [, t, c, v] = /^\s*([\d.]+)([OGFPSL]?)\s+(\S+)/.exec(x); return `${+t + n}${c} ${v}`; }).join(", ");
/** Hai vật rời nhau cùng chạy một lượt. them: bộ phận thêm, ví dụ khớp quay chung để a, b treo vào bằng `up`. */
export const capDoi = (A, B) => (dur, a, b, them = {}) => spec(dur, { ...NGHI(dur), ...them, ...A.di(dur, a), ...B.di(dur, b) }, { tron: true });
/** Đàn xếp: cả hai bên cùng một dãy mốc, bên phải trễ `lech` ms. quat: hai bên xoè như cái quạt quanh tâm, độ, dương là hai đuôi chúc xuống. */
export const dan = (dur, v, { lech = 30, quat } = {}) => {
  const muon = Object.fromEntries(Object.entries(v).map(([k, m]) => [k, tre(m, lech)]));
  if (!quat) return capDoi(A, B)(dur, v, muon);
  return capDoi(A, B)(dur, { ...v, up: "qa" }, { ...muon, up: "qb" }, { qa: { o: "12 12", r: tuyen(quat, -1) }, qb: { o: "12 12", r: tre(quat, lech) } });
};
const A = ten("a", [9.6667, 12], [2.3333, 12], [[5.3333, 7.6667], [5.3333, 16.3333]], { xoe: true });
const B = ten("b", [14.3333, 12], [21.6667, 12], [[18.6667, 16.3333], [18.6667, 7.6667]], { xoe: true });
export default {
  y: "Hai tên là hai nửa cây đàn xếp: kéo dang ra cho nếp gấp duỗi nhọn, rồi hai tay bóp mạnh vào, đuôi dồn tới sát ngạnh, ngạnh bè ra như nếp xếp chồng, hơi bật đàn phồng trở ra",
  spec: dan(860, {
    mui: "170S -2.2, 200L -2.2, 385G .3, 445L .3, 590G -1.3, 730G .1, 820G 0",
    duoi: "170S -1.15, 200L -1.15, 385G 3, 445L 3, 590G -1.05, 730G .25, 820G 0",
    xoe: "170S -11, 200L -11, 385G 8, 445L 8, 590G -8, 730G 1, 820G 0",
  }),
  ve: veBo([
    { net: "M5.3333 7.6667 9.6667 12 5.3333 16.3333M9.6667 12H2.3333", dong: A.net, to: "M6.04 6.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267H2.3333c-.552 0-1 .448-1 1s.448 1 1 1h4.9187l-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4.3333-4.3333c.3907-.3907.3907-1.024 0-1.4147l-4.3333-4.3333Z" },
    { phu: true, net: "M18.6667 16.3333 14.3333 12 18.6667 7.6667M14.3333 12H21.6667", dong: B.net, to: "M21.6667 11h-4.9187l2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-4.3333 4.3333c-.3907.3907-.3907 1.024 0 1.4147l4.3333 4.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267h4.9187c.552 0 1-.448 1-1s-.448-1-1-1Z" },
  ]),
};
