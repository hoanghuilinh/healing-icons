import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { viTri, neVat, rac, xa, YEN, DONG } from "./file-pointer.mjs";
import { LUNG, LUNGT, NL, NP, ND, veBia } from "./folder-feather.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { doc } from "../ky-td/_td.mjs";
import { doi } from "./focus.mjs";
import { nhe } from "./download-2.mjs";
const T = { chop: [16.3333, 19.6667], canh: [[19.6667, 23], [19.6667, 16.3333]], duoi: [23, 19.6667] }, DO = Math.PI / 180;
// Chân trái của lưng kéo dài xuống sau mặt trước, để lúc há miệng mép trái bìa vẫn liền.
const NLD = NL.replace("M3 11.6667", "M3 14.5"), LUNGTD = LUNGT.replace("v5.3333a1 1 0 0 1-2 0v-5.3333", "v8a1 1 0 0 1-2 0v-8");
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
// Mép phải và mép đáy của bản tô khi góc khuyết: xoá dải mép (mepx) rồi vẽ lại bằng hai nét né mũi tên, nên chỗ mép đứt luôn bo tròn bán kính 1 như đầu nét bản Outline. Bản Fill Duo rộng hơn nên có đường riêng.
const NPD = "M12 7.6667H19C20.4728 7.6667 21.6667 8.8606 21.6667 10.3333V17.6667C21.6667 19.1394 20.4728 20.3333 19 20.3333H15", NDD = "M12 7.6667H5C3.5272 7.6667 2.3333 8.8606 2.3333 10.3333V17.6667C2.3333 19.1394 3.5272 20.3333 5 20.3333H19";
/** Mũi tên bay vào lòng bìa, viền và khoảng hở của bìa né theo. ten: mốc của tenKeo; than: cả bìa; lung, truoc: lưng và mặt trước há riêng; goc: miếng trống ở góc đáy phải đi ngang theo mũi tên, tụt xuống khỏi bìa chừng ấy đơn vị để bìa lành lại; khep: lúc mũi tên ở trong lòng bìa [bắt đầu, xong, hết, trả xong], mép bản tô được khép sát hơn. */
export const bayVao = (dur, { ten, than, lung, truoc, goc, khep }) => {
  const K = Object.fromEntries(["mui", "duoi", "lech", "cup", "nghieng"].map((k) => [k, ten[k] ? doc("tx", ten[k], dur) : () => 0])), Mt = viTri(dur, than), op = DONG(dur), L = { o: "12 12", up: "than", ...lung }, M2 = { o: "12 21.3333", up: "than", ...truoc };
  const vat = (t) => {
    const c = [T.chop[0] - K.mui(t), T.chop[1] - K.lech(t)], tia = (g, l) => { const a = (g + K.nghieng(t)) * DO; return [c[0] + l * Math.cos(a), c[1] + l * Math.sin(a)]; };
    return [[tia(45 - K.cup(t), 4.714), c, tia(-45 + K.cup(t), 4.714)], [c, tia(0, 6.6667 + K.mui(t) - K.duoi(t))]];
  };
  const gan = doc("tx", `100L 1, ${khep[0]}L 1, ${khep[1]}L -.3, ${khep[2]}L -.3, ${khep[3]}L 1, ${dur - 100}L 1, ${dur}L 0`, dur);
  const ne = (p, duong, cach, nghi) => { const Mp = viTri(dur, p); return { ...p, ...nhe({ n: neVat(dur, { o: p.o, up: "than", duong, vat, v: 2.6, nghi, M: (t) => { const a = Mt(t), b = Mp(t); return (q) => a(b(q)); }, cach }) }).n, op }; };
  const mep = (duong) => ne(M2, duong, (t) => 2.6 + gan(t));
  const mot = (p, duong, dau) => {
    const { P, D } = rac(duong), c = Math.min(...vat(0).map((d) => xa(dau, d))) - 1e-3, xd = P.map((q) => Math.hypot(q[0] - dau[0], q[1] - dau[1]));
    return ne(p, duong, (t) => c + (Math.min(c, 2.3 + Math.max(0, gan(t)) * 0.35) - c) * Math.min(1, t / 100, (dur - t) / 100), D[xd.indexOf(Math.min(...xd))]);
  };
  return spec(dur, { ...nhe(tenKeo(dur, T, ten)), goc: { o: "19.6667 16.3333", tx: doi(ten.mui, (v) => -v), ty: goc }, than, lung: L, truoc: M2, yen: { o: than.o, up: "than", op: YEN(dur) }, lungp: mot(L, NLD, [21, 12.1253]), phai: mot(M2, NP, [21, 12.5644]), duoi: mot(M2, ND, [12.3923, 20.3333]), mepx: { ...M2, op: `0L 0, 4L 0, 5L 1, ${dur - 7}L 1, ${dur - 6}L 0` }, mp: mep(NP), md: mep(ND), mpd: mep(NPD), mdd: mep(NDD) }, { tron: true });
};
const hoTen = veTen(T, 1, (p, d, t = "") => netDen(p, d, 6, t)), GOCD = den("goc", "M19.6667 16.3333L21.788 14.212L22 14.47H46V46H19.6667Z"), HO = hoTen + GOCD;
// Nét mép vẽ thẳng (không qua mặt nạ) nên rìa ngoài sắc như lúc nghỉ; trong mặt nạ chỉ mở một dải thụt vào 0,3 để mảng tô nối liền với nét.
const vien = (a, b, c) => { const y = c + 0.3, d = 20.0333, r = 2.3667, e = r * 0.4477, nua = (x, h) => `M12 ${y}H${x - h * r}C${x - h * e} ${y} ${x} ${y + e} ${x} ${y + r}V${d - r}C${x} ${d - e} ${x - h * e} ${d} ${x - h * r} ${d}H`; return [nua(b - 0.3, 1) + 15, nua(a + 0.3, -1) + (b - 2.6667)]; };
const hoMep = (x, goc, p, d, [vp, vd]) => goc + den("mepx", `M26 9.5H${x - 0.9}V17.6667C${x - 0.9} 18.64 ${x - 1.7} 19.4333 ${x - 2.6667} 19.4333H8V26H26Z`, AN) + [[p, vp], [d, vd]].map(([n, v]) => netDen(n, chia(v), 1.8, AN).replace('stroke="#000"', 'stroke="#fff"')).join("") + hoTen;
const THAND = "M5 6.6667H19C21.0256 6.6667 22.6667 8.3077 22.6667 10.3333V17.6667C22.6667 19.6923 21.0256 21.3333 19 21.3333H5C2.9744 21.3333 1.3333 19.6923 1.3333 17.6667V10.3333C1.3333 8.3077 2.9744 6.6667 5 6.6667Z", TABD = "M13.2872 6.6667H5C2.9744 6.6667 1.3333 8.3078 1.3333 10.3334V5C1.3333 3.7117 2.3784 2.6667 3.6666 2.6667H8.7293C9.4024 2.6667 10.043 2.9584 10.4857 3.4639Z";
const VE = veBia({ goc: [LUNG + "V12.1253", "M21 12.5644V11.6667C21 10.1947 19.8067 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H12.3923"], ho: HO, L: "lung", T: "truoc", nl: NLD, lungT: LUNGTD }, (c) => veTen(T, c));
const DUR = 960;
export default {
  y: "Mũi tên co đầu lấy đà ở góc ngoài, bay vòng lên rồi chụm cánh lao vào giữa bìa, bìa há miệng đón rồi ngậm phập lại và lùi theo đà như găng bắt bóng, góc đáy khuyết khép kín sau đuôi nó, rồi bìa ưỡn ra trả mũi tên về góc",
  spec: bayVao(DUR, {
    ten: {
      mui: `165O -1.5, 190L -1.5, 395S 7.9, 520L 7.9, 775G .13, ${DUR - 3}L .13, ${DUR - 1}L 0`, duoi: `2L .13, 110L .13, 165S .35, 195L .35, 405S 8, 520L 8, 765G .13, ${DUR - 3}L .13, ${DUR - 1}L 0`,
      lech: `2L .13, 145L .13, 355S 4.5, 430S 5, 520L 5, 765S .13, ${DUR - 3}L .13, ${DUR - 1}L 0`, cup: "165L 0, 285S 4, 325L 4, 395S 11, 530L 11, 600S 4, 740S 0", nghieng: "180L 0, 265S 30, 400S 0, 530L 0, 640S 12, 770S 0",
    },
    than: { o: "3 21.3333", tx: "385L 0, 445O -.95, 520L -.95, 690G .5, 830S 0", sx: "385L 1, 445O .96, 520L .96, 690G 1.015, 830S 1" },
    lung: { ty: "120L 0, 300S -1.5, 360L -1.5, 430F .2, 520S 0" }, truoc: { ty: "120L 0, 300S .5, 360L .5, 430F -.2, 520S 0" },
    khep: [290, 335, 545, 600],
    goc: "302L 0, 338S 9, 557L 9, 597S 0",
  }),
  ve: {
    ...VE, fill: khoet(hoMep(21, GOCD, "mp", "md", vien(3, 21, 9)), mang("truoc", TRUOCT)) + khoet(hoTen, mang("lung", LUNGTD) + net("mp", chia(NP), 1, AN) + net("md", chia(ND), 1, AN), "b") + veTen(T, 2),
    "fill-duo": mo(0.4, khoet(hoMep(21.6667, GOCD.replace("L22 14.47H46", "C22.2 14.63 22.56 15.3 22.6667 16.003H46"), "mpd", "mdd", vien(2.3333, 21.6667, 7.6667)), mang("truoc", THAND, 2)), khoet(hoTen, net("mpd", chia(NPD), 2, AN) + net("mdd", chia(NDD), 2, AN), "b")) + mang("lung", TABD) + veTen(T, 1),
  },
};
