import { spec } from "./_td.mjs";
import goc from "../ky/calendar-clock.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuLich, hinhLich } from "./_lich.mjs";
const DUR = 1080, HAI = thieuLich(10.75, 10.6662), TAM = [18.6667, 18.6667];
// Đồng hồ thụt vào dần trong lúc kim quét, tới giờ thì vọt ra, gật hai cái (ty và r cùng mốc), rồi thụt về.
const dau = { o: "18.6667 18.6667", tx: "90O -.3, 460S -.6, 480L -.6, 580O 3.2, 665S 2.9, 745S 3.2, 775L 3.2, 940G -.25, 1030G 0", ty: "90O -.3, 460S -.6, 480L -.6, 580O -1.2, 665S 1.8, 745S -.8, 775L -.8, 940G -.2, 1030G 0", r: "480L 0, 580O -16, 665S 15, 745S -9, 775L -9, 940G 0", s: "90O .96, 460S .92, 480L .92, 580O 1.04, 775L 1.04, 940G .97, 1030G 1" };
const than = { o: "12 22", tx: "485L 0, 600O -1.5, 780L -1.2, 940G .3, 1030G 0", r: "90L 0, 460S 1.2, 485L 1.2, 600O -5, 690S -2.5, 770S -4, 940G .8, 1030G 0" };
const M = dua(DUR, { ...dau, s: "0L 1" });
const khoen = (d, x) => ({ o: `${x} 4.3333`, up: "than", r: `485L 0, ${575 + d}O 24, ${660 + d}S -18, ${745 + d}S 14, ${835 + d}S -8, ${930 + d}S 0` });
export default {
  y: "Kim quét trọn một vòng trong lúc mặt đồng hồ thụt dần vào góc lịch, đúng giờ thì đồng hồ vọt ra ngoài như chim cúc cu, gật đầu lên xuống, hai khoen rung theo, rồi thụt về chỗ",
  spec: spec(DUR, {
    than, v1: khoen(0, 7.6667), v2: khoen(20, 16.3333), dau,
    phut: { o: "18.6667 18.6667", up: "dau", r: "70O -14, 120F -8, 470L 346, 530O 364, 650G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "80O -30, 470S 4, 640G 0" },
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, TAM); return [[c, c]]; }, { ho: 8.2, v: 1.8 }),
  }, { tron: true }),
  ve: hinhLich(goc.ve, HAI),
};
