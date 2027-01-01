import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { CHAY, ten, tuyen } from "./arrows-opposite-direction-x.mjs";
import { lun } from "./circle-arrow-down.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { vongHe } from "./circle-arrow-in.mjs";
// Gốc của vòng hở miệng trái mà bản tô là ĐĨA ĐẶC, mũi tên xuyên qua mép đĩa (circle-login, circle-logout, circle-open-arrow-*). Cách dùng:
//   const D = diaHo({ tam, V, A, ranh })   V: vongHe(...) của bản nét (r 7.3333 hay 9.6667), A: ten(...), ranh: path rãnh miệng trên đĩa, nằm đúng dưới thân tên lúc nghỉ; thêm loe: true khi rãnh cần loe rộng
//   D.di(dur, { ten, vong, xoay, loe, rut })   ten như ten(...).di, vong như vongHe.di, xoay: góc của cả vòng kèm rãnh, loe: miệng rãnh loe thêm mỗi bên bao nhiêu độ, rut: rãnh trượt dọc hướng ngang, đẩy ra ngoài mép đĩa là khép miệng
//   D.ve({ cung, net, to: [đĩa, phần tên ngoài đĩa], tenDuo, nen })   bốn style; tenSau: bản Outline vẽ tên nằm dưới vòng; ranhDuo: false thì Fill Duo không có rãnh; phần tên ở trong đĩa là lỗ khoét, ra ngoài đĩa thì là nét màu 2
const so = (v) => +v.toFixed(4), cong2 = (a, b, dur) => { const A = doc("x", a, dur), B = doc("x", b, dur); return ghi((t) => A(t) + B(t), dur); };
export const diaHo = ({ tam, r = 7.3333, V, A, ranh, loe = false }) => {
  const [x, y] = tam, R = r + 1, DIA = (q) => `M${so(x - q)} ${y}a${q} ${q} 0 1 0 ${so(2 * q)} 0a${q} ${q} 0 1 0 ${so(-2 * q)} 0Z`;
  const den = (s) => s.replaceAll('"currentColor"', '"#000"'), nen = '<path fill="#fff" d="M-54-54h132v132h-132z"/>';
  const che = (id, trong, hinh) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trong}</mask><g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
  return {
    DIA,
    di: (dur, { ten: t, vong, xoay, loe: L2 = "1L 0", rut }) => {
      const W = V.di(dur, vong), q = xoay ? { r: xoay } : {}, qr = xoay ? { r: xoay.replace(/-[\d.]+/g, "0") } : {}, L = lun(dur, { h: 0, ...vong }, R, tam, r), { sx, sy, ...chi } = L; void sx; void sy;
      for (const k of ["v1", "v2"]) Object.assign(W[k], q);
      return {
        ...W, dd: L, // Rãnh không vặn quá đích: lúc đó nó phải nằm khuất dưới thân tên.
        rk: { ...chi, ...qr, ...(rut ? { tx: cong2(chi.tx, rut, dur) } : {}), ...CHAY(dur) }, ...(loe ? Object.fromEntries([["ra", -1], ["rb", 1], ["rc", -0.5], ["rd", 0.5]].map(([k, s]) => [k, { ...chi, r: cong2(qr.r, tuyen(L2, s), dur), ...CHAY(dur) }])) : {}), ...A.di(dur, t),
        // Lỗ khoét mở trước khi đĩa động hiện và đóng sau khi đĩa tắt, hình nghỉ gối lên hai phía.
        vm: { o: "12 12", op: `0L 0, 1L 0, 2L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, yen: { o: "12 12", op: `0L 1, 2L 1, 3L 0, ${dur - 5}L 0, ${dur - 4}L 1` },
      };
    },
    ve: ({ cung, net: n, to, dia, tenDuo, ranhDuo = true, tenSau = false }) => {
      const ten4 = (c) => n.map((d) => net("yen", d, c)).join("") + A.net(c), rk = (w) => (loe ? ["rk", "ra", "rb", "rc", "rd"] : ["rk"]).map((k) => `<path data-part="${k}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" d="${ranh}" ${AN}/>`).join("");
      return {
        outline: tenSau ? ten4(2) + net("yen", cung) + V.net(1) : net("yen", cung) + V.net(1) + ten4(2),
        "outline-duo": mang("vg", DIA(r), 2, 'opacity=".3"') + net("yen", cung) + V.net(1) + ten4(1),
        fill: mang("yen", to[0]) + che("f", `<path data-part="dd" fill="#fff" d="${DIA(R)}"/>${rk(2)}${den(A.net(1))}`, mang("vm", "M-8-8h40v40h-40z", 1, AN))
          + (to[1] ? mang("yen", to[1], 2) + che("g", `${nen}<path data-part="dd" fill="#000" d="${DIA(R)}"/>`, A.net(2)) : ""),
        "fill-duo": (ranhDuo ? khoet(rk(1.8), mang("dd", dia, 2, 'opacity=".4"'), "d") : mang("dd", dia, 2, 'opacity=".4"')) + mang("yen", tenDuo) + A.net(1),
      };
    },
  };
};
const V = vongHe({ tam: [13, 12], r: 7.3333, h: 180, he: [33.05] });
const A = ten("a", [15, 12], [1, 12], [[11.6667, 15.3333], [11.6667, 8.6667]], { them: 4, xoe: true });
export const D = diaHo({ tam: [13, 12], V, A, ranh: "M4 12H6.3", loe: true });
export const khoa = (dur, k) => spec(dur, D.di(dur, k), { tron: true });
export default {
  y: "Như vào phòng rồi khoá cửa: mũi tên rụt mũi lấy đà, chui tọt cả đuôi vào trong vòng, vòng vừa há vừa vặn miệng lên trên khoá lại sau lưng, giữ một nhịp, rồi vặn về cho đuôi tên duỗi ra",
  spec: khoa(1080, {
    ten: {
      mui: "1L .1, 150S -2, 170L -2, 340S 2.2, 420S 1.9, 800L 1.9, 990S 0",
      duoi: "1L .2, 200L .2, 395S 8.9, 810L 8.9, 1050S .2, 1070L .2, 1080L 0",
      xoe: "150S -10, 170L -10, 340S -6, 420S 0",
    },
    vong: { he: "120S 15, 210L 15, 350S 0", dat: "325L 0, 420S .9, 600S 0", doc: "1L 0" },
    xoay: "380L 0, 590S 98, 630L 98, 890S -4, 980G 0",
    loe: "380L 0, 540S 11, 650L 11, 820S 0",
  }),
  ve: D.ve({
    cung: "M6.853 8a7.333 7.333 0 0 1 13.48 4 7.333 7.333 0 0 1-13.48 4",
    net: ["M11.6667 15.3333 15 12 11.6667 8.6667", "M15 12H1"],
    to: ["M13 3.6667c-4.256 0-7.7707 3.2093-8.268 7.3333h7.8533l-1.6267-1.6267c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.3333 3.3333c.3907.3907.3907 1.024 0 1.4147l-3.3333 3.3333c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933c-.3907-.3907-.3907-1.024 0-1.4147l1.6267-1.6267H4.732c.496 4.124 4.012 7.3333 8.268 7.3333 4.5947 0 8.3333-3.7387 8.3333-8.3333s-3.7387-8.3333-8.3333-8.3333Z", "M4.6667 12c0-.3387.0267-.672.0653-1H1c-.552 0-1 .448-1 1s.448 1 1 1H4.732c-.04-.328-.0653-.6613-.0653-1Z"],
    dia: "M13 3.6667C8.4052 3.6667 4.6667 7.4052 4.6667 12 4.6667 16.5948 8.4052 20.3333 13 20.3333 17.5948 20.3333 21.3333 16.5948 21.3333 12 21.3333 7.4052 17.5948 3.6667 13 3.6667Z",
    tenDuo: "M12.3737 7.9597C11.9831 7.569 11.3503 7.569 10.9597 7.9597 10.5692 8.3503 10.5691 8.9831 10.9597 9.3737L12.586 10.9999H1C.4479 10.9999 0 11.4477 0 11.9999 0 12.552.4479 12.9999 1 12.9999H12.586L10.9597 14.6261C10.5691 15.0168 10.5691 15.6496 10.9597 16.0401 11.1551 16.2355 11.4103 16.3331 11.6668 16.3331 11.9233 16.3331 12.1785 16.2355 12.3739 16.0401L15.7072 12.7068C16.0979 12.3161 16.0979 11.6834 15.7072 11.2928L12.3737 7.9597Z",
  }),
};
