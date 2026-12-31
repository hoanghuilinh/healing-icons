import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai, khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { dauNet, diemTheo, rai } from "./file-clip.mjs";
import { hien, nghi } from "./folder-4.mjs";
// ===== Bìa: lúc nghỉ là nét gốc hở quanh kẹp, lúc động mỗi nét dài hết cỡ và đầu nét né kẹp =====
const LUNG = "M3 11.6667V6.3333C3 4.86 4.1933 3.6667 5.6667 3.6667H8.268C9.0773 3.6667 9.8413 4.0333 10.348 4.664L11.152 5.6667H18.3333C19.8067 5.6667 21 6.86 21 8.3333", LUNGO = LUNG + "V12.1253", LUNGD0 = LUNG + "V12.0162";
const matHo = (y) => `M21 ${y}V11.6667C21 10.1947 19.8067 9 18.3333 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H11.698`;
const PHAI = "M12 9H18.3333C19.8067 9 21 10.1947 21 11.6667V17.6667C21 19.1387 19.8067 20.3333 18.3333 20.3333H15", DUOI = "M12 9H5.6667C4.1933 9 3 10.1947 3 11.6667V17.6667C3 19.1387 4.1933 20.3333 5.6667 20.3333H18.3333";
const KIN = "M5.6667 9H18.3333A2.6667 2.6667 0 0 1 21 11.6667V17.6667A2.6667 2.6667 0 0 1 18.3333 20.3333H5.6667A2.6667 2.6667 0 0 1 3 17.6667V11.6667A2.6667 2.6667 0 0 1 5.6667 9Z";
const KHE = "V8.4187C4.5027 8.16 5.064 8 5.6667 8H18.3333C18.936 8 19.4973 8.16 20 8.4187V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152C10.848 6.6667 10.5613 6.528 10.372 6.292L9.568 5.2893C9.2507 4.8933 8.776 4.6667 8.268 4.6667H5.6667C4.748 4.6667 4 5.4147 4 6.3333Z";
const BIAT = "M22 8.3333C22 6.312 20.356 4.6667 18.3333 4.6667H11.632L11.128 4.0387C10.428 3.1667 9.3853 2.6667 8.268 2.6667H5.6667C3.644 2.6667 2 4.312 2 6.3333V17.6667C2 19.6893 3.644 21.3333 5.6667 21.3333H18.3333C20.356 21.3333 22 19.6893 22 17.6667ZM4 6.3333" + KHE;
const LUNGD = "M5.6667 2.6667C3.6411 2.6667 2 4.3077 2 6.3333V8.6667H22V8.3333C22 6.3077 20.3589 4.6667 18.3333 4.6667H11.6319L11.1276 4.0377C10.4313 3.171 9.3807 2.6667 8.268 2.6667H5.6667Z", MATD = "M22 8.6667H2V17.6667C2 19.6923 3.6411 21.3333 5.6667 21.3333H18.3333C20.3589 21.3333 22 19.6923 22 17.6667Z";
// ===== Kẹp giấy ba khúc như file-clip: vòng trên, chân nối đổi độ dài thật, vòng ngoài =====
const VONG = "M19 19V16.3333C19 15.4133 18.2533 14.6667 17.3333 14.6667 16.4133 14.6667 15.6667 15.4133 15.6667 16.3333V17.6", NGOAI = "M15.6667 18.4V19.6667C15.6667 21.508 17.1587 23 19 23C20.8413 23 22.3333 21.508 22.3333 19.6667V17", CHAN = "M15.6667 16.3333V19.6667";
const phang = (s) => s.replace('linecap="round"', 'linecap="butt"');
const kep = (c) => phang(net("chan", CHAN, c)) + phang(net("vong", VONG, c)) + phang(net("kep", NGOAI, c)) + net("vong", "M19 19V17", c) + net("kep", "M22.3333 19V17", c);
const HO = den("vong", "M12.6667 18.9V16.3333A4.6667 4.6667 0 0 1 21.4487 14.1327C21.626 14.078 21.8103 14.0393 22 14.0183H31V18.9Z") + den("kep", "M12.6667 19.6667V17.6A4.6667 4.6667 0 0 1 22 17.6H31V26H19A6.3333 6.3333 0 0 1 12.6667 19.6667Z");
const TIM_V = rai("M19 16.3333C19 15.4133 18.2533 14.6667 17.3333 14.6667C16.4133 14.6667 15.6667 15.4133 15.6667 16.3333", 0.4), TIM_N = rai("M15.6667 17.3V19.6667C15.6667 21.508 17.1587 23 19 23", 0.4);
/** kep: động tác cả kẹp { tx, ty, r }; ha: vòng trên tách khỏi vòng ngoài, dương là há miệng (vươn lên); bia: động tác cả bìa cứng. */
export const canBia = (dur, { kep: g, ha, bia, tam = "3 21.3333" }) => {
  const H = track("ty", ha, dur), K = { o: "19 19.6667", ...g }, B = { o: tam, ...bia }, mk = diemTheo(dur, K), mv = (t) => ([x, y]) => mk(t)([x, y - tai(H, t)]), op = hien(dur);
  const ho = (t) => [{ d: TIM_V.map(mv(t)), r: 3 }, { d: TIM_N.map(mk(t)), r: 3 }, { d: [[22.3333, 19.6667], [22.3333, 17]].map(mk(t)), r: 2.25 }], net1 = (duong, dau) => ({ ...dauNet(dur, { than: B, duong, dau, ho }), op });
  return {
    than: B, yen: { o: B.o, up: "than", op: nghi(dur) }, lungp: net1(LUNG + "V17", [21, 12.1253]), phai: net1(PHAI, [21, 12.3373]), duoi: net1(DUOI, [11.698, 20.3333]),
    kep: K, vong: { ...khung(dur, "19 19.6667", "kep", (t) => ({ ty: -tai(H, t) })) }, chan: khung(dur, "15.6667 19.6667", "kep", (t) => ({ sy: (3.3333 + tai(H, t)) / 3.3333 })),
  };
};
const vien = (y, lung) => net("yen", lung) + net("yen", matHo(y)) + net("lungp", chia(LUNG + "V17"), 1, AN) + net("phai", chia(PHAI), 1, AN) + net("duoi", chia(DUOI), 1, AN);
const DUR = 920;
export default {
  y: "Kẹp giấy há miệng ngả ra sau, chồm lên cắn phập vào mép bìa làm bìa khựng lại, rồi giật mạnh về phía mình lôi cả tấm bìa cứng nghiêng theo, nhả ra, bìa bật về đứng yên",
  spec: spec(DUR, canBia(DUR, {
    kep: { tx: `150O -.6, 190L -.6, 330F -2.6, 375L -2.6, 510S -.35, 560L -.35, 740G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, ty: `150O -.13, 190L -.13, 330F -2.4, 375L -2.4, 510S -.2, 560L -.2, 740G -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, r: "150O 7, 190L 7, 330F -9, 375L -9, 510S 9, 560L 9, 740G -1.5, 850G 0" },
    ha: "150O .7, 200L .7, 325F -.9, 375L -.9, 560L -.5, 700G 0",
    bia: { r: "318L 0, 365O -2, 385L -2, 515S 5, 565L 5, 720G -1, 830G 0", tx: "318L 0, 365O -.5, 385L -.5, 515S .5, 565L .5, 720G 0", ty: "385L 0, 515S -.6, 565L -.6, 720G 0" },
  }), { tron: true }),
  ve: {
    outline: vien(12.3373, LUNGO) + kep(2),
    "outline-duo": khoet(HO, mang("than", KIN, 2, 'opacity=".3"')) + vien(12.0208, LUNGD0) + kep(1),
    fill: khoet(HO, mang("than", BIAT, 1, 'fill-rule="evenodd"')) + kep(2),
    "fill-duo": khoet(HO, mang("than", MATD, 2, 'opacity=".4"')) + mang("than", LUNGD) + kep(1),
  },
};
