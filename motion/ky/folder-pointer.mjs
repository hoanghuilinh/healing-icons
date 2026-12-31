import { spec, net, mang, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { viTri, neVat, xa, YEN, DONG } from "./file-pointer.mjs";
import { LUNG, LUNGT, NL, NP, ND, veBia } from "./folder-feather.mjs";
const TRO = "M14.8347 14.3573 22.7547 17.2507C23.088 17.372 23.0787 17.848 22.74 17.956L19.1147 19.116 17.9547 22.7413C17.8467 23.08 17.3707 23.0893 17.2493 22.756L14.356 14.836C14.2467 14.5387 14.536 14.2493 14.8347 14.3573Z";
const TROF = "M23.0987 16.3107L15.1787 13.4174C14.672 13.2321 14.1187 13.3547 13.736 13.7374C13.3547 14.1201 13.2334 14.6734 13.42 15.1787L16.3133 23.1C16.512 23.6413 17.028 24 17.6026 24H17.632C18.2173 23.9867 18.732 23.604 18.9093 23.0453L19.9133 19.9107L23.0493 18.908C23.608 18.7293 23.9907 18.2147 24.0027 17.628C24.0147 17.0413 23.648 16.512 23.0987 16.3107Z";
// Hai cạnh con trỏ kéo dài mãi ra góc dưới phải: phần bìa phía sau con trỏ luôn để trống, không sót mẩu góc.
const NEM = [[25.86, 46.33], [14.356, 14.836], [14.42, 14.42], [14.8347, 14.3573], [46.33, 25.86]];
// Chân trái của lưng kéo dài xuống sau mặt trước, để lúc há miệng mép trái bìa vẫn liền.
const NLD = NL.replace("M3 11.6667", "M3 14.5"), LUNGTD = LUNGT.replace("v5.3333a1 1 0 0 1-2 0v-5.3333", "v8a1 1 0 0 1-2 0v-8");
const HO = netDen("con", "M25.86 46.33L14.356 14.836C14.2467 14.5387 14.536 14.2493 14.8347 14.3573L46.33 25.86", 6) + den("con", "M25.86 46.33L14.356 14.836L14.8347 14.3573L46.33 25.86Z");
/** con: con trỏ; than: cả bìa bị ấn; lung, truoc: lưng và mặt trước hé miệng riêng (nằm trong than). */
export const troBia = (dur, { con, than, lung, truoc }) => {
  const C = viTri(dur, con), Mt = viTri(dur, than), vat = (t) => [NEM.map(C(t))], op = DONG(dur), L = { o: "12 12", up: "than", ...lung }, T = { o: "12 21.3333", up: "than", ...truoc };
  const mot = (p, duong, dau, nghi) => { const Mp = viTri(dur, p), M = (t) => { const a = Mt(t), b = Mp(t); return (q) => a(b(q)); }, c = xa(dau, NEM); return { ...p, ...neVat(dur, { o: p.o, up: "than", M, duong, vat, cach: (t) => c - 1e-3 + (Math.min(c, 3.05) - c) * Math.min(1, t / 100, (dur - t) / 100), nghi }), op }; };
  return { con, than, lung: L, truoc: T, yen: { o: than.o, up: "than", op: YEN(dur) }, lungp: mot(L, NLD, [21, 12.1253]), phai: mot(T, NP, [21, 12.3512]), duoi: mot(T, ND, [12.1057, 20.3333]) };
};
const DUR = 900;
// Con trỏ sát mép 24 nên lấy đà bằng cách thu mũi về phía góc như file-pointer.
export default {
  y: "Con trỏ lùi mũi về góc rồi lao vào bấm một nhát, cả tấm bìa lún xuống dưới mũi trỏ, nhả ra thì bìa bật lên há miệng như vừa được mở rồi khép lại",
  spec: spec(DUR, troBia(DUR, {
    con: { o: "14.4 14.4", tx: `2L -.13, 165S .8, 205L .8, 335F -2.1, 410O -2.4, 440L -2.4, 600G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, ty: `2L -.13, 165S .8, 205L .8, 335F -.8, 410O -.95, 440L -.95, 600G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, s: "165S .87, 205L .87, 335F 1.06, 410O .92, 440L .92, 600G 1", r: "165S 3, 205L 3, 335F -3, 640G 0" },
    than: { o: "11 10", s: "322L 1, 405O .9, 440L .9, 570G 1.02, 700G 1", ty: "322L 0, 405O 0, 440L 0, 580G -.6, 740G 0", r: "322L 0, 405O 2, 440L 2, 590G -1, 740G 0" },
    lung: { sy: "450L 1, 600O 1.17, 630L 1.17, 755F .98, 850G 1" },
    truoc: { sy: "490L 1, 610O .88, 635L .88, 755F 1.03, 850G 1" },
  }), { tron: true }),
  ve: veBia({ goc: [LUNG + "V12.1253", "M21 12.3512V11.6667C21 10.1947 19.8067 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H12.1057"], ho: HO, L: "lung", T: "truoc", nl: NLD, lungT: LUNGTD }, (c, s) => (/fill/.test(s) ? mang("con", TROF, c) : (c === 1 ? mang("con", TRO, 2, 'opacity=".3"') : "") + net("con", TRO, c))),
};
