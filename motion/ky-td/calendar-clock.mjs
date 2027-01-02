import { spec } from "./_td.mjs";
import goc from "../ky/calendar-clock.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuLich, hinhLich } from "./_lich.mjs";
const DUR = 1030, HAI = thieuLich(10.75, 10.6662), TAM = [18.6667, 18.6667];
// Đồng hồ thụt vào dần trong lúc kim quét, tới giờ thì vọt ra, gật hai cái (ty và r cùng mốc), rồi thụt về.
const dau = { o: "18.6667 18.6667", tx: "90O -.3, 410S -.6, 430L -.6, 530O 3.2, 615S 2.9, 695S 3.2, 725L 3.2, 890G -.25, 980G 0", ty: "90O -.3, 410S -.6, 430L -.6, 530G -1.2, 615S 1.8, 695S -.8, 725L -.8, 890G -.2, 980G 0", r: "430L 0, 530O -16, 615S 15, 695S -9, 725L -9, 890G 0", s: "90O .96, 410S .92, 430L .92, 530O 1.04, 725L 1.04, 890G .97, 980G 1" };
const than = { o: "12 22", tx: "435L 0, 550O -1.5, 730L -1.2, 890G .3, 980G 0", r: "90L 0, 410S 1.2, 435L 1.2, 550O -3, 640S -1.5, 720S -2.4, 890G .8, 980G 0" };
const M = dua(DUR, { ...dau, s: "0L 1" });
const khoen = (d, x) => ({ o: `${x} 4.3333`, up: "than", r: `435L 0, ${525 + d}O 24, ${610 + d}S -18, ${695 + d}S 14, ${785 + d}S -8, ${880 + d}S 0` });
export default {
  y: "Kim quét trọn một vòng trong lúc mặt đồng hồ thụt dần vào góc lịch, đúng giờ thì đồng hồ vọt ra ngoài như chim cúc cu, gật đầu lên xuống, hai khoen rung theo, rồi thụt về chỗ",
  spec: spec(DUR, {
    than, v1: khoen(0, 7.6667), v2: khoen(20, 16.3333), dau,
    phut: { o: "18.6667 18.6667", up: "dau", r: "70O -14, 110F -8, 420L 346, 500O 364, 600G 360" },
    gio: { o: "18.6667 18.6667", up: "dau", r: "80O -30, 420S 4, 590G 0" },
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, TAM); return [[c, c]]; }, { ho: 8.2, v: 1.8 }),
  }, { tron: true }),
  ve: hinhLich(goc.ve, HAI),
};
