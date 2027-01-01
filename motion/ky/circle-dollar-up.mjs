import { spec, net, mang, khoet } from "./_dung.mjs";
import { ten } from "./arrows-opposite-direction-x.mjs";
import { DIA9 } from "./circle-coin-in.mjs";
import { DOLA, DOLA_NET, DOLA_TO, ep, khuyet, nghiSom, soi } from "./circle-dollar-down.mjs";
// Vòng cũng là sợi nét đốt ngắn nên nở, xẹp bao nhiêu nét vẫn dày 2.
const G = [55.85, 302.94], RAD = Math.PI / 180, R = 9.6667, DAY = 21.6667;
const doi = (x) => DOLA.map((m) => m.map((d) => (d.tu ? { tu: [d.tu[0] - x, d.tu[1]], den: [d.den[0] - x, d.den[1]] } : { ...d, tam: [d.tam[0] - x, d.tam[1]] })));
const S = soi("s", DOLA), E = soi("e", doi(4 / 3).map((m) => m.map((d) => (d.n ? { ...d, n: 4 } : d)))), V = soi("v", [[{ tam: [12, 12], r: R, g: G, n: 16 }]]);
const A = ten("a", [20.3333, 6.3333], [20.3333, 17.6667], [[23, 9], [17.6667, 9]], { them: 2, xoe: true });
/** Đồng tiền nở quanh đáy. vong: cỡ cả vòng; cao: kéo cao thêm; dola: cỡ riêng của ký hiệu; x, y: dời; mep: đầu trên của vòng rút lại nhường ngạnh mũi tên, độ; lech: dời ngang riêng của Fill Duo (hình gốc vẽ sát mép trái). */
const dang = ({ vong = 1, cao = 1, dola = 1, x = 0, y = 0, mep = 0, lech = x }) => {
  const h = vong * cao, tam = DAY - R * h, K = ep({ o: [12, DAY], doc: h, ngang: vong, dat: [x, y] }), nen = { sx: vong, sy: h, ty: y };
  const chu = (o, dx) => ep({ o: [o, 12], doc: dola * cao, ngang: dola, dat: [dx, tam - 12 + y] });
  // Cả cung dồn đều về phía đầu dưới khi đầu trên rút.
  const rut = ([a, b]) => { const g = (Math.atan2(b - 12, a - 12) / RAD + 360) % 360, q = (G[0] + ((g - G[0]) * (G[1] - G[0] - mep)) / (G[1] - G[0])) * RAD; return K([12 + R * Math.cos(q), 12 + R * Math.sin(q)]); };
  return { v: rut, s: chu(12, x), e: chu(32 / 3, lech), nen: { ...nen, tx: x }, nenF: { ...nen, tx: lech } };
};
const TEN = ["M23 9 20.3333 6.3333 17.6667 9", "M20.3333 6.3333V17.6667"];
export const no = (dur, t, moc) => {
  const D = moc.map(([m, d]) => [m, dang(d)]), di = (X, k) => X.di(dur, D.map(([m, d]) => [m, d[k]]));
  const nen = (k, o) => ({ o, ...Object.fromEntries(Object.keys(D[0][1][k]).map((n) => [n, D.map(([m, d]) => `${m} ${+d[k][n].toFixed(4)}`).join(", ")])) });
  return spec(dur, { ...nghiSom(dur), ...A.di(dur, t), ...di(V, "v"), ...di(S, "s"), ...di(E, "e"), vg: nen("nen", `12 ${DAY}`), vf: nen("nenF", "10.6667 22.6667"), kh: { o: "12 12", ty: A.doc(t.mui).ty } }, { tron: true });
};
const a = { vong: 0.83, cao: 0.95, dola: 0.82, mep: 9, lech: 0.6 }, b = { vong: 0.92, dola: 1, x: -0.4, mep: 15, lech: 0.5 }, c = { vong: 1.015, dola: 1.2, x: -0.95, mep: 20, lech: 0.25 };
const CUNG = "m17.4267 20.0013c-1.5467 1.052-3.4147 1.6653-5.4267 1.6653-5.3387 0-9.6667-4.328-9.6667-9.6667S6.6613 2.3333 12 2.3333c1.9387 0 3.744.5707 5.2573 1.5533";
export default {
  y: "Giá lên: mũi tên nhún xuống làm đồng tiền xẹp lại dưới đáy, rồi leo hai bậc, mỗi bậc đồng tiền nở phồng lên một nấc như bánh trong lò, ký hiệu đô la to dần theo, căng đầy một nhịp rồi xì nhẹ về cỡ cũ",
  spec: no(960, {
    mui: "170S -1.7, 190L -1.7, 305S 1.6, 370L 1.6, 500S 4.3, 610L 4.3, 830S -.25, 930G 0",
    duoi: "170S -1.7, 190L -1.7, 305S .9, 370L 1.6, 500S 3.4, 610L 4.3, 830S -.25, 930G 0",
    xoe: "170S 0, 190L 0, 305S -5, 370L 0, 500S -6, 610L 0, 830L 0, 930L 0",
  }, [["180S", a], ["235L", a], ["345S", b], ["415L", b], ["545S", c], ["595L", c], ["840S", { vong: 0.985, dola: 0.97, mep: 3, lech: 0.07 }], ["935G", {}]]),
  ve: {
    outline: net("yen", CUNG) + V.net(1) + TEN.map((d) => net("yen", d, 2)).join("") + A.net(2) + net("yen", DOLA_NET) + S.net(1),
    "outline-duo": khoet('<path fill="#000" d="M20.3333-8h20v40h-20z"/>', mang("vg", DIA9, 2, 'opacity=".3"'), "n") + net("yen", CUNG) + V.net(1) + TEN.map((d) => net("yen", d)).join("") + A.net(1) + net("yen", DOLA_NET) + S.net(1),
    fill: mang("yen", "m16.8653 19.1733c-1.4387.9773-3.1213 1.4933-4.8653 1.4933-4.7787 0-8.6667-3.888-8.6667-8.6667s3.888-8.6667 8.6667-8.6667c1.6813 0 3.3093.4813 4.712 1.3907.4653.3027 1.0827.1693 1.3827-.2947.3013-.4627.1693-1.0827-.2947-1.3827-1.7267-1.1213-3.7333-1.7147-5.8013-1.7147-5.88.0013-10.6653 4.7867-10.6653 10.668s4.7853 10.6667 10.6667 10.6667c2.1467 0 4.2173-.636 5.988-1.8387.4573-.3107.5773-.932.2653-1.3893-.308-.456-.9307-.5773-1.388-.2653Z") + V.net(1) + mang("yen", "m21.04 5.6267c-.3907-.3907-1.024-.3907-1.4147 0l-2.6667 2.6667c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l.96-.96v8.9187c0 .552.448 1 1 1s1-.448 1-1v-8.9187l.96.96c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6667-2.6667Z", 2) + A.net(2) + mang("yen", DOLA_TO) + S.net(1),
    // Bản này ở hình gốc vẽ lệch trái 1,3333: bộ phận riêng (e*, vf), chỗ khuyết `kh` đi theo tên.
    "fill-duo": khoet(khuyet(TEN.join("")), mang("vf", "M0 12a10.6667 10.6667 0 1 0 21.3333 0a10.6667 10.6667 0 1 0 -21.3333 0Z", 2, 'opacity=".4"'), "n") + mang("yen", "M21.04 5.6267C20.6493 5.236 20.016 5.236 19.6253 5.6267L16.9587 8.2933C16.568 8.684 16.568 9.3174 16.9587 9.708 17.3493 10.0987 17.9827 10.0987 18.3733 9.708L19.3333 8.748V17.6667C19.3333 18.2187 19.7813 18.6667 20.3333 18.6667 20.8853 18.6667 21.3333 18.2187 21.3333 17.6667V8.748L22.2933 9.708C22.488 9.9027 22.744 10.0013 23 10.0013 23.256 10.0013 23.512 9.904 23.7067 9.708 24.0973 9.3174 24.0973 8.684 23.7067 8.2933L21.04 5.6267Z") + A.net(1) + mang("yen", "M10.6667 18C10.1145 18 9.6667 17.5521 9.6667 17V16.6667H8.3333C7.7812 16.6667 7.3333 16.2188 7.3333 15.6667 7.3333 15.1145 7.7812 14.6667 8.3333 14.6667H11.5C11.9596 14.6667 12.3333 14.2929 12.3333 13.8333 12.3333 13.3737 11.9596 13 11.5 13H9.8333C8.2708 13 7 11.7292 7 10.1673 7 8.6608 8.1816 7.4246 9.6667 7.3379V7C9.6667 6.4479 10.1145 6 10.6667 6 11.2188 6 11.6667 6.4479 11.6667 7V7.3333H13C13.5521 7.3333 14 7.7812 14 8.3333 14 8.8855 13.5521 9.3333 13 9.3333H9.8333C9.3737 9.3333 9 9.7071 9 10.1667 9 10.6263 9.3737 11 9.8333 11H11.5C13.0625 11 14.3333 12.2708 14.3333 13.8333 14.3333 15.3399 13.1517 16.5755 11.6667 16.6621V17C11.6667 17.5521 11.2188 18 10.6667 18Z") + E.net(1),
  },
};
