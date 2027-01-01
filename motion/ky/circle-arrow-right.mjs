import { spec } from "./_dung.mjs";
import { nhipVong, veVong, tenTron } from "./circle-arrow-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// Mũi tên NGỒI TRONG VÒNG LĂN: vòng dạt thì mũi tên được chở theo và nghiêng quanh tâm vòng. Dùng khi vòng là bên kéo, mũi là bên trễ.
//   nhipLan(T, dur, { mui, duoi, xoe, goc, dat, doc, ngang }, { h, cach })   T lấy từ tenTron(h); vẽ vẫn bằng veVong ở circle-arrow-down.mjs
//     mui, duoi  quãng đi TÍNH TRONG VÒNG (khác nhipTen: ở đó là tính từ khung), dọc theo thân tên đã nghiêng
//     goc        độ nghiêng của mũi tên quanh tâm vòng, dương là theo chiều kim đồng hồ. dat, doc, ngang: như nhipVong
//   Hàm tự đo khe mũi tới vòng mỗi 4 ms. Chỉ có bộ phận `lac` (không có hình) chở mũi tên bằng `up`.
const RAD = Math.PI / 180;
export const nhipLan = (T, dur, { mui, duoi = mui, xoe, goc = "1L 0", dat = "1L 0", ...v }, { h = T.h, cach } = {}) => {
  const f = (m) => doc("x", m, dur), [c, s] = [Math.cos(h * RAD), Math.sin(h * RAD)], [D, G] = [f(dat), f(goc)], u = [Math.cos(T.h * RAD), Math.sin(T.h * RAD)];
  const diem = [[T.mui, mui], [T.duoi, duoi], ...T.ngon.map((n) => [n, mui])].map(([p, m]) => {
    const M = f(m);
    return (t) => { const a = G(t) * RAD, x = p[0] - 12 + u[0] * M(t), y = p[1] - 12 + u[1] * M(t); return [12 + c * D(t) + x * Math.cos(a) - y * Math.sin(a), 12 + s * D(t) + x * Math.sin(a) + y * Math.cos(a)]; };
  });
  const V = nhipVong(dur, { h, dat, ...v, cach, diem });
  return spec(dur, { ...V, lac: { o: "12 12", ...(V.vg.tx ? { tx: V.vg.tx } : {}), ...(V.vg.ty ? { ty: V.vg.ty } : {}), r: goc }, ...T.di(dur, { mui, duoi, xoe, up: "lac" }) }, { tron: true });
};
export const T = tenTron(0);
export default {
  y: "Vòng lăn lùi một chút rồi lăn tới như bánh xe, mũi tên ngồi trong bị bỏ trễ lại và chúi theo vòng quay, vòng phanh thì nó trượt tới trước, ngóc mũi lên rồi giữ lại thăng bằng",
  spec: nhipLan(T, 940, {
    dat: "180S -1.25, 200L -1.25, 400S 1.28, 530L 1.28, 800S -.2, 910G 0",
    goc: "190S -8, 215L -8, 385S 12.5, 400L 12.5, 570S -7, 800S 1.2, 910G 0",
    mui: "180S .7, 210L .7, 335S -1.5, 350L -1.5, 510S 2.4, 560L 2.4, 810S -.3, 910G 0",
    duoi: "180S .7, 210L .7, 335S -1.5, 350L -1.5, 510S 2.9, 560L 2.9, 810S -.3, 910G 0",
  }),
  ve: veVong({ net: T.goc, dong: T.net, to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm5.04 11.3733-3.3333 3.3333c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933c-.3907-.3907-.3907-1.024 0-1.4147l1.6267-1.6267H7.6667c-.552 0-1-.448-1-1s.448-1 1-1h6.252l-1.6267-1.6267c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.3333 3.3333c.3907.3907.3907 1.024 0 1.4147Z", toDuo: "M13.7067 7.96 17.04 11.2933C17.2347 11.488 17.3333 11.744 17.3333 12 17.3333 12.256 17.236 12.5121 17.04 12.7067L13.7067 16.0401C13.316 16.4308 12.6827 16.4308 12.292 16.0401 11.9013 15.6495 11.9013 15.016 12.292 14.6253L13.9187 12.9987H7.6667C7.1147 12.9987 6.6667 12.5507 6.6667 11.9987 6.6667 11.4467 7.1147 10.9987 7.6667 10.9987H13.9187L12.292 9.372C11.9013 8.9814 11.9013 8.3481 12.292 7.9574 12.6827 7.5667 13.316 7.5667 13.7067 7.9574V7.96Z" }),
};
