import { spec, net, mang, AN } from "./_dung.mjs";
import { ten, tuyen } from "./arrows-opposite-direction-x.mjs";
import { doc } from "../ky-td/_td.mjs";
// Gốc của họ vòng tròn kín có mũi bên trong (circle-arrow-*, circle-caret-*, circle-chevron-*, circle-arrows-*). Vòng hở miệng: xem vongHe ở circle-arrow-in.mjs.
// VÒNG: nét luôn dày 2 kể cả lúc lún, vì là đĩa ngoài trừ đĩa trong, mỗi đĩa một tỉ lệ. Fill là đĩa khoét lỗ, lỗ đi theo mũi chứ không méo theo đĩa. Fill Duo ở hình gốc KHÔNG khoét: đĩa mờ .4, mũi đen nằm trên.
//   nhipVong(dur, { h, dat, doc, ngang, diem, cach })   các bộ phận vn, vl, vg, vm cho spec và cả `yen` (hình nghỉ), nên đừng thêm NGHI
//     h      hướng lực, độ: 0 phải, 90 xuống, 180 trái, 270 lên (hướng chéo cũng được)
//     dat    dạt theo h, đơn vị ("325L 0, 430S 1.7, ..."). Trong khung: dat + 9.6667 * doc không quá 1,3
//     doc    đổi bán kính dọc h, 0 là nghỉ: -.07 là bẹp còn .93. Giữ từ -.08 trở lên. ngang: như doc nhưng vuông góc h (bẹp dọc thì phình ngang khoảng .6 lần)
//     diem   các điểm của mũi phải nằm trong vòng: [x, y] cùng mốc dạt theo h, tức [[x, y], mốc], hoặc hàm (ms) => [x, y]. Hàm đo khe từ nét mũi (bán kính 1) tới mép trong của vòng mỗi 4 ms, hẹp hơn `cach` (mặc định .8) là báo lỗi
//   veVong({ net, to, tron, dong, toDuo })   bốn style
//     net    path nét của mũi trong Outline; to: cả path Fill gốc (đĩa đã khoét); toDuo: path mũi của Fill Duo (mặc định vẽ nét `net`)
//     dong   (màu 1 | 2) => các mảnh động của mũi (net, mang có AN, tự bật tắt bằng CHAY); hàm tự đổi sang mực đen trong lỗ khoét
//     netTo  true khi mũi ở Outline là mảng tô (caret)
//   Mũi viết toạ độ tuyệt đối, không lồng vào vòng: muốn mũi dạt theo vòng thì cộng thẳng vào mốc của mũi. Mũi tới trước, vòng bắt đầu lún lúc chạm bằng S (thấy rõ sau khoảng 45 ms).
// MŨI TÊN sẵn cho bốn hướng (circle-arrow-down, -left, -right, -up cùng một hình xoay đi):
//   const T = tenTron(180);   spec: nhipTen(T, dur, { mui, duoi, xoe, dat, doc, ngang }, { h, cach })   ve: veVong({ net: T.goc, dong: T.net, to, toDuo })
const R = 9.6667, so = (v) => +v.toFixed(4), RAD = Math.PI / 180;
const VONG = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const TRONG = `M${so(13 - R)} 12a${so(R - 1)} ${so(R - 1)} 0 1 0 ${so(2 * R - 2)} 0a${so(R - 1)} ${so(R - 1)} 0 1 0 ${so(2 - 2 * R)} 0Z`;
/** Dạt và co giãn theo hướng h cho một đĩa có bán kính ngoài r (r = R + 1, R hoặc R - 1), tâm o. */
export const lun = (dur, { h = 90, dat = "1L 0", doc: d = "1L 0", ngang = "1L 0" }, r = R, o = [12, 12], r0 = R) => {
  const c = Math.cos(h * RAD), s = Math.sin(h * RAD), dung = Math.abs(c) < 1e-6, D = tuyen(d, r0 / r, 1), N = tuyen(ngang, r0 / r, 1);
  return { o: o.join(" "), ...(dung ? {} : { tx: tuyen(dat, c) }), ...(Math.abs(s) < 1e-6 ? {} : { ty: tuyen(dat, s) }), ...(h % 90 ? { r: `0L ${h}, ${dur}L ${h}` } : {}), sx: dung ? N : D, sy: dung ? D : N };
};
// Lỗ khoét phải mở sẵn trước khi đĩa động hiện và đóng sau khi đĩa tắt, hình nghỉ gối lên cả hai phía, nếu không lỗ bị lấp nửa chừng 1 ms ở hai đầu lượt.
const MO = (dur) => ({ vm: { o: "12 12", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` } });
export const nhipVong = (dur, { diem = [], cach = 0.8, ...v }) => {
  const h = (v.h ?? 90) * RAD, u = [Math.cos(h), Math.sin(h)], f = (k) => doc("x", v[k] ?? "1L 0", dur), A = f("dat"), D = f("doc"), N = f("ngang");
  const P = diem.map((p) => (typeof p === "function" ? p : ((m) => (t) => p[0].map((x, i) => x + u[i] * m(t)))(doc("x", p[1], dur))));
  let it = 99, luc = 0;
  for (let t = 0; t <= dur; t += 4) for (const p of P) {
    const [x, y] = p(t).map((w, i) => w - 12 - u[i] * A(t)), a = x * u[0] + y * u[1], b = y * u[0] - x * u[1], l = Math.hypot(a, b) || 1e-6;
    const mep = 1 / Math.hypot(a / l / (R * (1 + D(t)) - 1), b / l / (R * (1 + N(t)) - 1)), k = mep - l - 1;
    if (k < it) { it = k; luc = t; }
  }
  if (it < cach) throw Error(`mũi cách mép trong của vòng ${it.toFixed(2)} lúc ${luc} ms, cần từ ${cach}`);
  return { vn: lun(dur, v, R + 1), vl: lun(dur, v, R - 1), vg: lun(dur, v), ...MO(dur) };
};
const che = (id, trong, c) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="vn" fill="#fff" d="${DIA}"/>${trong}</mask><g data-lop="" mask="url(#ID${id})">${mang("vm", "M-8-8h40v40h-40z", c, AN)}</g>`;
export const veVong = ({ net: n, to, toDuo, dong, netTo }) => {
  const vong = net("yen", VONG) + che("v", `<path data-part="vl" fill="#000" d="${TRONG}"/>`, 1), mui = (c) => (netTo ? mang : net)("yen", n, c) + dong(c);
  const muc = dong(1).replaceAll('"currentColor"', '"#000"');
  return {
    outline: vong + mui(2),
    "outline-duo": mang("vg", VONG, 2, 'opacity=".3"') + vong + mui(1),
    fill: mang("yen", to) + che("f", muc, 1),
    "fill-duo": mang("vn", DIA, 2, 'opacity=".4"') + (toDuo ? mang("yen", toDuo) + dong(1) : mui(1)),
  };
};
/** Mũi tên 8,67 dài trong vòng, chỉ hướng h (bội số 90). */
export const tenTron = (h, them = 2) => {
  const c = Math.round(Math.cos(h * RAD)), s = Math.round(Math.sin(h * RAD)), q = (a, b) => [so(12 + a * c - b * s), so(12 + a * s + b * c)];
  const mui = q(4.3333, 0), duoi = q(-4.3333, 0), n = [q(1, -3.3333), q(1, 3.3333)];
  return { h, mui, duoi, ngon: n, goc: `M${n[0].join(" ")}L${mui.join(" ")}L${n[1].join(" ")}M${mui.join(" ")}L${duoi.join(" ")}`, ...ten("m", mui, duoi, n, { them, xoe: true }) };
};
export const nhipTen = (T, dur, { mui, duoi = mui, xoe, ...v }, { h = T.h, cach } = {}) => spec(dur, {
  ...nhipVong(dur, { h, ...v, cach, diem: h === T.h ? [[T.mui, mui], [T.duoi, duoi], ...T.ngon.map((n) => [n, mui])] : [] }), ...T.di(dur, { mui, duoi, xoe }),
}, { tron: true });
export const T = tenTron(90);
export default {
  y: "Mũi tên nhấc lên rồi rơi bịch xuống đáy vòng, đáy lún bẹp như nệm, tên lún theo dồn đuôi lại, rồi nệm bật trả hất tên lên",
  spec: nhipTen(T, 860, {
    mui: "150S -1.9, 175L -1.9, 330F 2.1, 445S 3.25, 480L 3.25, 625S -.8, 790G 0",
    duoi: "150S -1.7, 175L -1.7, 330F 2.1, 445S 4.2, 480L 4.2, 625S -1, 790G 0",
    xoe: "150S 0, 175L 0, 330F -6, 445S 9, 480L 9, 625S -4, 790G 0",
    dat: "328L 0, 445S 1.75, 480L 1.75, 620S -.5, 790G 0",
    doc: "328L 0, 445S -.075, 480L -.075, 620S .025, 790G 0",
    ngang: "328L 0, 445S .05, 480L .05, 620S -.02, 790G 0",
  }),
  ve: veVong({ net: T.goc, dong: T.net, to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm4.04 12.3733-3.3333 3.3333c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-3.3333-3.3333c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l1.6267 1.6267V7.6667c0-.552.448-1 1-1s1 .448 1 1v6.252l1.6267-1.6267c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147Z", toDuo: "M16.04 13.7067 12.7067 17.04C12.512 17.2347 12.256 17.3333 12 17.3333 11.744 17.3333 11.488 17.236 11.2933 17.04L7.96 13.7067C7.5693 13.316 7.5693 12.6827 7.96 12.292 8.3507 11.9013 8.984 11.9013 9.3747 12.292L11.0013 13.9187V7.6667C11.0013 7.1147 11.4493 6.6667 12.0013 6.6667 12.5533 6.6667 13.0013 7.1147 13.0013 7.6667V13.9187L14.628 12.292C15.0187 11.9013 15.652 11.9013 16.0427 12.292 16.4333 12.6827 16.4333 13.316 16.0427 13.7067H16.04Z" }),
};
