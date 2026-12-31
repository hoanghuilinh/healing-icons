import { spec, net, mang, AN } from "./_dung.mjs";
import { chia } from "./link-2-slash.mjs";
import { neVat, viTri, rac, xa, YEN, DONG } from "./file-pointer.mjs";
const TRUOC = "M14.832 13H19.6667C20.7707 13 21.6667 13.896 21.6667 15V19.6667C21.6667 20.7707 20.7707 21.6667 19.6667 21.6667H9.6667C8.5627 21.6667 7.6667 20.7707 7.6667 19.6667V12.3333C7.6667 11.2293 8.5627 10.3333 9.6667 10.3333H11.468C12.0213 10.3333 12.5493 10.5627 12.928 10.9667L14.832 13Z";
const SAU = "M16.3347 8.7529V7C16.3347 5.8959 15.4385 5 14.3347 5H9.5L7.5947 2.9668C7.216 2.5625 6.688 2.3333 6.1347 2.3333H4.3333C3.2293 2.3333 2.3333 3.2292 2.3333 4.3333V11.6667C2.3333 12.5359 2.8919 13.2685 3.6667 13.5443";
// Bìa sau lúc động là hai nét cùng xuất phát ở mép trên, vòng hai bên xuống đáy; đầu nét né bìa trước, hai bìa rời hẳn nhau thì hai nét gặp nhau thành tấm bìa kín.
const TRAI = "M6 2.3333H4.3333C3.2293 2.3333 2.3333 3.2292 2.3333 4.3333V11.6667C2.3333 12.7707 3.2293 13.6667 4.3333 13.6667H9.4", PHAI = "M5 2.3333H6.1347C6.688 2.3333 7.216 2.5625 7.5947 2.9668L9.5 5H14.3347C15.4385 5 16.3347 5.8959 16.3347 7V11.6667C16.3347 12.7707 15.4385 13.6667 14.3347 13.6667H9.2";
const P = rac(TRUOC + "L14.832 13").P.filter((_, i, a) => i % 5 === 0 || i === a.length - 1), dau = (d, [x, y]) => { const r = rac(d); return r.D[r.P.reduce((m, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(r.P[m][0] - x, r.P[m][1] - y) ? i : m), 0)]; };
/** Hai bìa quanh đáy của mình: sau, truoc là { tx, ty, r, sx, sy }; khe: lúc động đầu nét bìa sau dừng cách bìa trước bao nhiêu (tâm tới tâm); v: nét dài ra nhiều nhất mấy đơn vị mỗi khung hình. */
export const haiBia = (dur, sau, truoc, { khe = 3.2, v = 2.4 } = {}) => {
  const S = { o: "9.3333 14.6667", ...sau }, T = { o: "14.6667 22.6667", ...truoc }, M = viTri(dur, S), W = viTri(dur, T);
  const mot = (duong, e) => { const c = xa(e, P) - 1e-3; return { ...neVat(dur, { o: S.o, up: "sau", M, duong, vat: (t) => [P.map(W(t))], v, nghi: dau(duong, e), cach: (t) => c + (khe - c) * Math.min(1, t / 100, (dur - t) / 100) }), op: DONG(dur) }; };
  return { sau: S, truoc: T, yen: { o: S.o, up: "sau", op: YEN(dur) }, trai: mot(TRAI, [3.6667, 13.5443]), phai: mot(PHAI, [16.3347, 8.7529]) };
};
const sau = (c) => net("yen", SAU, c) + net("trai", chia(TRAI), c, AN) + net("phai", chia(PHAI), c, AN);
export default {
  y: "Hai tấm bìa nhích ra hai bên lấy đà, rồi trượt ngang ngược chiều nhau tới khi thẳng hàng như hồ sơ dựng trong ngăn kéo, cộp một cái, giữ một nhịp rồi trượt tách về hai phía",
  spec: spec(880, haiBia(880,
    { tx: "150S -.95, 180L -.95, 365F 2.6667, 460L 2.6667, 660G -.7, 800G 0", r: "180L 0, 320S 4, 410O 0, 460L 0, 570S -4, 690G 0", sy: "365L 1, 410O .93, 480G 1" },
    { tx: "150S .95, 180L .95, 365F -2.6667, 460L -2.6667, 660G .7, 800G 0", r: "180L 0, 320S -4, 410O 0, 460L 0, 570S 4, 690G 0", sy: "365L 1, 410O .93, 480G 1" }), { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC),
    "outline-duo": sau(1) + mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC),
    fill: sau(2) + mang("truoc", "M19.6667 12H15.2653L13.656 10.2827C13.0907 9.6787 12.2934 9.3333 11.4667 9.3333H9.6654C8.0107 9.3333 6.6654 10.6787 6.6654 12.3333V19.6667C6.6654 21.3213 8.0107 22.6667 9.6654 22.6667H19.6653C21.32 22.6667 22.6653 21.3213 22.6653 19.6667V15C22.6653 13.3453 21.3213 12 19.6667 12Z"),
    "fill-duo": mang("sau", "M9.9334 4 8.3244 2.2829C7.7572 1.6778 6.9652 1.3333 6.1347 1.3333H4.3333C2.6771 1.3333 1.3333 2.6771 1.3333 4.3333V11.6667C1.3333 13.3229 2.6771 14.6667 4.3333 14.6667H14.3333C15.9896 14.6667 17.3333 13.3229 17.3333 11.6667V7C17.3333 5.3437 15.9896 4 14.3333 4H9.9334Z", 2, 'opacity=".4"') + mang("truoc", "M15.2667 12 13.6577 10.2829C13.0905 9.6778 12.2986 9.3333 11.468 9.3333H9.6667C8.0104 9.3333 6.6667 10.6771 6.6667 12.3333V19.6667C6.6667 21.3229 8.0104 22.6667 9.6667 22.6667H19.6667C21.3229 22.6667 22.6667 21.3229 22.6667 19.6667V15C22.6667 13.3437 21.3229 12 19.6667 12H15.2667Z"),
  },
};
