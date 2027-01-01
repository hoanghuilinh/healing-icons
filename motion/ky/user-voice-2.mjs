import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const DAU = "M12 9.6667a3.6667 3.6667 0 1 0 0-7.3334a3.6667 3.6667 0 1 0 0 7.3334Z", DAUT = "M12 10.0007C14.3936 10.0007 16.3333 8.0606 16.3333 5.6674C16.3333 3.2741 14.3936 1.3341 12 1.3341C9.6064 1.3341 7.6667 3.2741 7.6667 5.6674C7.6667 8.0606 9.6064 10.0007 12 10.0007Z";
const VAI = "M18.3493 20.688C19.496 20.3267 20.0986 19.06 19.612 17.9613C18.3187 15.04 15.4 13 12 13C8.6 13 5.6813 15.04 4.388 17.9613C3.9013 19.0613 4.504 20.3266 5.6507 20.688C7.284 21.2027 9.4454 21.6667 12 21.6667C14.5546 21.6667 16.716 21.2027 18.3493 20.688Z";
const VAIT = "M3.4736 17.5565C4.9208 14.2876 8.1889 12 12 12C15.6845 12 18.8616 14.1383 20.3763 17.2343C20.4752 17.4366 20.5719 17.6435 20.6396 17.8526C21.1532 19.4407 20.2415 21.1403 18.6499 21.6418C16.94 22.1806 14.6763 22.6667 12 22.6667C9.3237 22.6667 7.06 22.1806 5.3501 21.6418C3.659 21.109 2.7354 19.2249 3.4736 17.5566Z";
const P = "M19.2593 3.4073C20.6912 4.8392 20.6912 7.1608 19.2593 8.5928", Q = "M4.7407 8.5927C3.3088 7.1608 3.3088 4.8392 4.7407 3.4072";
const PT = "M19.2591 3.0745C20.6912 4.5062 20.6912 6.8286 19.2591 8.2597", QT = "M4.7409 8.2597C3.3088 6.8286 3.3088 4.5062 4.7409 3.0745";
/** Hét: ra (sóng cũ bay xa rồi tan), moi (sóng mới từ hai bên đầu ra thế chỗ): { x: mốc rời đầu, y: nâng theo đầu, k: chiều cao, m: độ mập }; rung: đầu và sóng cùng rung một chiều nên khe không khép; tan, sinh: lúc sóng cũ tan, sóng mới hiện; an: nét đen trong mặt nạ đuổi theo sóng cũ, ăn dần từ mép trong nên sóng cũ mỏng đi tới hết (0 là chưa chạm, 5 là phủ kín); he: sóng cũ rung theo đầu bao nhiêu. */
export const het = (dur, { ra, moi, tan, sinh, rung, dau, an = "0L 0", he = 0.85, ...bp }) => {
  const e = dur - 4, D = (k, s) => { const T = track(k, s, dur); return (t) => tai(T, t); }, R = D("tx", rung), y0 = D("ty", dau.ty), A = D("tx", an), hai = {};
  for (const [n, h] of [["p", 1], ["q", -1]]) for (const [j, v, op] of [[1, ra, `0L 1, ${tan[0]}L 1, ${tan[1]}L 0, ${e}L 0, ${e + 1}L 1`], [2, moi, `0L 0, ${sinh[0]}L 0, ${sinh[1]}L 1, ${e}L 1, ${e + 1}L 0`]]) {
    const x = D("tx", v.x), y = D("ty", v.y), k = D("sy", v.k), m = D("sx", v.m), f = (t) => ({ tx: h * x(t) + R(t) * (j === 2 ? 1 : he), ty: y(t), sy: k(t), sx: m(t) });
    hai[n + j] = { ...khung(dur, h > 0 ? "20.3333 6" : "3.6667 6", undefined, f), op };
    if (j === 1) hai[n + "x"] = khung(dur, h > 0 ? "20.3333 6" : "3.6667 6", undefined, (t) => ({ ...f(t), tx: f(t).tx + h * A(t) }));
  }
  return spec(dur, { ...bp, dau: khung(dur, "12 10", undefined, (t) => ({ tx: R(t), ty: y0(t) })), ...hai }, { tron: true });
};
// Nét đen dày 4 nằm sẵn cách sóng cũ 5 về phía đầu, chỉ có trong mặt nạ.
const [AN_P, AN_Q] = [["px", "M14.2593 3.4073C15.6912 4.8392 15.6912 7.1608 14.2593 8.5928"], ["qx", "M9.7407 8.5927C8.3088 7.1608 8.3088 4.8392 9.7407 3.4072"]].map(([n, d]) => `<path data-part="${n}" fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" d="${d}"/>`);
const song = (p, q, c, them = "") => khoet(AN_P + AN_Q, net("p1", p, c, them) + net("q1", q, c, them), "w") + net("p2", p, c, AN) + net("q2", q, c, AN);
export default {
  y: "Hít sâu thụp cả người xuống lấy hơi, hai làn sóng bị hút sát vào đầu, rồi bật dậy ngửa mặt hét thật to, đầu rung bần bật, sóng hai bên cùng bung ra lớp nối lớp",
  spec: het(960, {
    dau: { ty: "190G 1.25, 240L 1.25, 380O -1.1, 640L -1.1, 790G .25, 890G 0" },
    // Cả người, sóng cũ, sóng mới cùng rung một chiều nên các khe giữ nguyên.
    rung: "370L 0, 410S .7, 465S -.7, 520S .7, 575S -.6, 625S .35, 675S 0", he: 1,
    vai: { o: "12 22.6667", tx: "370L 0, 410S .5, 465S -.5, 520S .5, 575S -.4, 625S .2, 675S 0", sy: "190G .87, 240L .87, 380O 1.12, 640L 1.12, 790G .97, 890G 1", sx: "190G 1.03, 240L 1.03, 380O .97, 640L .97, 790G 1" },
    ra: { x: "190G -.7, 250L -.7, 400O 1.6, 520L 1.8, 620L 2.2, 700L 2.2, 740L 0", y: "190G .8, 250L .8, 410O -.5, 700L -.5, 740L 0", k: "190G .75, 250L .75, 410O 1.3, 700L 1.3, 740L 1", m: "0L 1" },
    moi: { x: "330L -1.52, 520O -.9, 620G -.9, 770G .3, 870G 0", y: "330L -.9, 640L -.9, 790G .2, 890G 0", k: "330L .4, 520O .74, 620G .74, 770G 1.06, 870G 1", m: "330L .6, 480O 1" },
    an: "305L 0, 368L 2.42, 385L 2.5, 480L 2.7, 640S 3.8, 700L 3.8, 740L 0", tan: [640, 641], sinh: [345, 385],
  }),
  ve: {
    outline: net("dau", DAU) + song(P, Q, 2) + net("vai", VAI),
    "outline-duo": mang("dau", DAU, 2, 'opacity=".3"') + mang("vai", VAI, 2, 'opacity=".3"') + net("dau", DAU) + song(P, Q, 1) + net("vai", VAI),
    fill: song(PT, QT, 2) + mang("vai", VAIT) + mang("dau", DAUT),
    "fill-duo": mo(0.4, song(PT, QT, 2)) + mang("vai", VAIT, 2, 'opacity=".4"') + mang("dau", DAUT),
  },
};
