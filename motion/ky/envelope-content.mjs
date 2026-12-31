import { spec, track, net, mang, khoet, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { DU, daiDu, mauDuong, netNe, yenDong } from "./chats.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
const THAN = "M21.6667 10.3387V17.6667C21.6667 19.14 20.4733 20.3333 19 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V10.3333L11.42 14.72C11.7867 14.8973 12.2133 14.8973 12.5787 14.72L21.6653 10.3333 21.6667 10.3387Z";
const THANF = "M22.1973 9.4899C21.9053 9.3072 21.5427 9.2872 21.2307 9.4365L12.1427 13.8232C12.052 13.8672 11.9467 13.8672 11.8547 13.8232L2.768 9.4365C2.4587 9.2859 2.0933 9.3099 1.8013 9.4925 1.5093 9.6752 1.332 9.9979 1.332 10.3419L1.332 17.6667C1.332 19.6893 2.976 21.3333 4.9987 21.3333H19C21.0227 21.3333 22.6667 19.6893 22.6667 17.6667V10.3365C22.6667 9.9925 22.4893 9.6725 22.1973 9.4899Z";
const THAND = "M2.7681 9.4328C2.4582 9.2832 2.0932 9.3034 1.8017 9.4864 1.5103 9.6693 1.3333 9.9892 1.3333 10.3333V17.6667C1.3333 19.6923 2.9744 21.3333 5 21.3333H19C21.0256 21.3333 22.6667 19.6923 22.6667 17.6667V10.3387C22.6667 10.257 22.6567 10.1755 22.6368 10.0963L22.6355 10.0909C22.5625 9.799 22.362 9.5554 22.0896 9.4278 21.8171 9.3001 21.5016 9.302 21.2305 9.4328L12.142 13.8204C12.0529 13.8636 11.9475 13.8643 11.8554 13.8197L2.7681 9.4328Z";
const MIENG = mauDuong("M2.3333 10.3333L11.42 14.72C11.7867 14.8973 12.2133 14.8973 12.5787 14.72L21.6653 10.3333", 0.5);
// Tờ thư: hai nét cùng đi từ giữa góc trên phải, chạy xuống hai mép; đầu nét luôn dừng cách miệng phong bì, nên thư tụt xuống hay trồi lên đều không lòi qua thân.
const THU = "M5 7.1789V2.3333C5 1.5973 5.5973 1 6.3333 1H17.6667C18.4027 1 19 1.5973 19 2.3333V7.1784", TRAI = "M18.6095 1.3905C18.3595 1.1405 18.0203 1 17.6667 1H6.3333C5.5973 1 5 1.5973 5 2.3333V15", PHAI = "M18.6095 1.3905C18.8595 1.6405 19 1.9797 19 2.3333V15";
const THUF = "M6.3333 2C6.1496 2 6 2.1496 6 2.3333V7.1789C6 7.7312 5.5523 8.1789 5 8.1789 4.4477 8.1789 4 7.7312 4 7.1789V2.3333C4 1.045 5.0451 0 6.3333 0H17.6667C18.9549 0 20 1.045 20 2.3333V7.1784C20 7.7307 19.5523 8.1784 19 8.1784 18.4477 8.1784 18 7.7307 18 7.1784V2.3333C18 2.1496 17.8504 2 17.6667 2H6.3333Z";
// Bản Fill Duo tờ thư là mảng đặc sau thân: vẽ dài xuống, phần dưới miệng thư khuất hẳn (mặt nạ đi theo thân).
const THUD = "M4 2.3333C4 1.045 5.0451 0 6.3333 0H17.6667C18.9549 0 20 1.045 20 2.3333V26H4Z", CHE = den("than", "M-6 7.2L1.3333 10.2L11.8554 15.28C11.9475 15.32 12.0529 15.32 12.142 15.28L22.6667 10.2L30 7.2V60H-6Z");
const DONG = [["c1", 5], ["c2", 9]].map(([p, y]) => ({ p, d: `M8.3333 ${y}H15.6667`, L: 7.3333 + daiDu([15.6667, y]) }));
const thu = (c, yen = net("t0", THU, c)) => yen + net("t1", chia(TRAI) + DU, c, AN) + net("t2", chia(PHAI) + DU, c, AN);
const dong = (c) => DONG.map(({ p, d }) => net(`${p}0`, d, c) + net(p, d + DU, c, AN)).join("");
/** len: dãy mốc tờ thư tụt xuống (dương) hay trồi lên (âm); c1, c2: hai dòng chữ, phần đã chạy ra (1 đủ, 0 chưa có); than: phong bì. */
export const inThu = (dur, { len, c1, c2, than }) => {
  const op = yenDong(dur), t0 = { o: "12 9", ty: len }, T = theoXien(dur, t0), M = theoXien(dur, than), an = { o: "12 9", up: "thu", op: op.yen };
  const mep = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: T, vat: (t) => MIENG.map(M(t)), khe: 1.7, xa: () => 8, v: 5 }); return { ...khung(dur, "12 9", "thu", (t) => ({ d: kenh(t) })), op: op.dong }; };
  const chu = ({ L }, moc) => {
    const S = track("s", moc, dur), v = (t) => tai(S, t), moc0 = [];
    // Dòng ngắn hơn một chấm thì tắt hẳn.
    for (let t = 1; t < dur; t++) if (v(t) > 0.02 !== v(t - 1) > 0.02) moc0.push([t, v(t) > 0.02 ? 1 : 0]);
    return { ...khung(dur, "12 9", "thu", (t) => ({ d: (1 - (7.3333 * v(t)) / L) / 1.01 })), op: ["0L 0", "1L 1", ...moc0.flatMap(([t, k]) => [`${t - 1}L ${1 - k}`, `${t}L ${k}`]), `${dur - 3}L 1`, `${dur - 2}L 0`].join(", ") };
  };
  return { thu: t0, than, t0: an, c10: an, c20: an, t1: mep(TRAI, [5, 7.1789]), t2: mep(PHAI, [19, 7.1784]), c1: chu(DONG[0], c1), c2: chu(DONG[1], c2) };
};
const DUR = 920;
export default {
  y: "Lá thư bị nuốt xuống miệng phong bì, rồi nhả ra từng nấc như máy in, mỗi nấc thân máy giật nảy một cái, dòng chữ trên rồi dòng dưới lần lượt chạy ra",
  spec: spec(DUR, inThu(DUR, {
    len: "185S 5.2, 235L 5.2, 290O 3.5, 360L 3.5, 415O 1.8, 485L 1.8, 545O .16, 630G .7, 760G .16, 917L .16, 919L 0",
    c1: "20L 1, 150G 0, 265L 0, 430O 1", c2: "75G 0, 500L 0, 660O 1",
    than: { o: "12 21.3333", ty: "185S .8, 235L .8, 275O 1.7, 360G .5, 400O 1.6, 485G .4, 530O 1.8, 680G -.2, 800G 0", sy: "185S .96, 235L .96, 275O .93, 360G .98, 400O .94, 485G .99, 530O .92, 680G 1.015, 800G 1" },
  }), { tron: true }),
  ve: {
    outline: thu(2) + dong(2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + thu(1) + dong(1) + net("than", THAN),
    fill: thu(1, mang("t0", THUF)) + dong(2) + mang("than", THANF),
    "fill-duo": khoet(CHE, mang("thu", THUD, 2, 'opacity=".4"')) + dong(1) + mang("than", THAND),
  },
};
