import { spec, net, mang, khoet, den } from "./_dung.mjs";
const s4 = (n) => +n.toFixed(4);
/** Khay hồ sơ có miệng võng và tờ giấy cắm trong khay, bốn style (họ archive-*).
 * mep: y của mép khay ở bản nét (archive-content 13.6667, archive-content-2 13); long: nửa bề rộng lòng miệng ở Fill; mepD, longD, dayD: mép, nửa bề rộng, đáy miệng ở Fill Duo.
 * giay: nét tờ giấy (mặc định vòm đủ hai chân; chân kéo dài xuống trong khay, phần dưới mép khay tự ẩn); giayD: mảng giấy Fill Duo; dau(màu, style): chữ hoặc dấu vẽ trên cùng.
 * Bộ phận: "khay" thân khay, "mieng" miệng võng (đặt up: "khay", ty dương là võng xuống), "giay" tờ giấy (nhấc tới 10 đơn vị, nghiêng quanh giữa mép khay, chân giấy vẫn liền khay). */
export const GIAY = "M20.3333 27V6.3333C20.3333 4.8613 19.14 3.6667 17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.8613 3.6667 6.3333V27";
export const GIAYD = "M2.6667 30V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V30Z";
export const veKhay = ({ mep = 13.6667, long = 2.6667, mepD = 14.6667, longD = 3, dayD = 18, giay = GIAY, giayD = GIAYD } = {}, dau = () => "") => {
  const m = (n) => s4(mep + n), day = "V17.6667C3.6667 19.1387 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.1387 20.3333 17.6667V";
  const KHUNG = `M9 ${mep}H3.6667${day}${mep}H15`, MIENG = `M9 ${m(-6)}V${m(1.3333)}C9 ${m(2.0693)} 9.5973 ${m(2.6667)} 10.3333 ${m(2.6667)}H13.6667C14.4027 ${m(2.6667)} 15 ${m(2.0693)} 15 ${m(1.3333)}V${m(-6)}`;
  // Phần giấy nằm dưới mép khay thì khuất sau khay; ở Fill Duo vẫn thấy giấy qua lỗ miệng.
  const sau = (y) => den("khay", `M-40 ${y}H64V60H-40Z`), to = khoet(sau(mep), net("giay", giay), "g");
  const mieng = khoet(den("khay", `M-40-40H64V${mep}H-40Z`), net("mieng", MIENG), "m");
  // Khối khay đặc: hai môi bo tròn đứng yên theo khay, lòng miệng là lỗ riêng nên võng mà môi không gãy.
  const lo = (y, w, d) => den("khay", `M${s4(11 - w)} ${y}a1 1 0 0 1 1 1v1.2H${s4(12 + w)}v-1.2a1 1 0 0 1 1-1V${y - 1}H${s4(11 - w)}Z`) + den("mieng", `M${s4(12 - w)} ${s4(y + 0.6)}V${s4(d - 0.3333)}a.3333.3333 0 0 0 .3333.3333H${s4(11.6667 + w)}a.3333.3333 0 0 0 .3333-.3333V${s4(y + 0.6)}Z`);
  const khoi = (y, bo) => `M${2.6667 + bo} ${y}H${21.3333 - bo}a${bo} ${bo} 0 0 1 ${bo} ${bo}V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V${s4(y + bo)}a${bo} ${bo} 0 0 1 ${bo}-${bo}Z`;
  const net2 = mieng + net("khay", KHUNG);
  return {
    outline: to + net2 + dau(2, "outline"),
    "outline-duo": khoet(den("mieng", MIENG + "Z"), mang("khay", `M3.6667 ${mep}${day}${mep}Z`, 2, 'opacity=".3"'), "n") + to + net2 + dau(1, "outline-duo"),
    fill: to + khoet(lo(m(-1), long, m(2.3333)), mang("khay", khoi(m(-1), 1)), "k") + dau(2, "fill"),
    "fill-duo": khoet(sau(mepD + 0.6) + `<path data-part="mieng" fill="#fff" d="M${s4(11.4 - longD)} ${mepD - 1}H${s4(12.6 + longD)}V${s4(dayD + 0.4)}H${s4(11.4 - longD)}Z"/>`, mang("giay", giayD, 2, 'opacity=".4"'), "g") + khoet(lo(mepD, longD, dayD), mang("khay", khoi(mepD, 0)), "k") + dau(1, "fill-duo"),
  };
};
const DONG = (y) => `M7.6667 ${y}H16.3333`, dong = (c, s) => { const d = s === "fill-duo" ? [7, 11] : [7, 10.3333]; return net("d1", DONG(d[0]), c) + net("d2", DONG(d[1]), c); };
export default {
  y: "Khay lún xuống, hai dòng chữ thụt ngắn, rồi tờ giấy được kéo khỏi khay từng nấc: nấc đầu dòng trên chạy ra, nấc sau dòng dưới chạy ra; giấy rơi tuột về làm miệng khay võng sâu và khay lún bẹp",
  spec: spec(960, {
    root: { o: "12 21.3333", ty: "150O 2.25, 520L 2.25, 760G 0" },
    khay: { o: "12 21.3333", sy: "150O .95, 290O 1, 610L 1, 670O .9, 780G 1.02, 890G 1" },
    mieng: { o: "12 15", up: "khay", ty: "150O .4, 290O -.5, 520L -.5, 615F .3, 680O 1.1, 800G -.2, 900G 0" },
    giay: { o: "12 13.6667", ty: "150O .6, 180L .6, 300O -2.4, 325L -2.4, 450O -4.6, 500L -4.6, 615F 0, 670O .8, 780G -.2, 890G 0" },
    d1: { o: "7.6667 7", up: "giay", d: "150S .55, 195L .55, 330G 0" },
    d2: { o: "7.6667 10.3333", up: "giay", d: "150S .7, 325L .7, 460G 0" },
  }, { tron: true }),
  ve: veKhay({}, dong),
};
