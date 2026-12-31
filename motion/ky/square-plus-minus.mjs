import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Nét đứng của dấu cộng rơi xuống nét ngang dưới: trên còn trừ, dưới thành cộng (đúng hình nghỉ soi gương lên xuống qua tâm), rồi bật về.
const DUR = 820, KHUNG = "M17.6667 3.6667H6.3333C4.8605 3.6667 3.6667 4.86 3.6667 6.3333V17.6667C3.6667 19.14 4.8605 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.14 20.3333 17.6667V6.3333C20.3333 4.86 19.1395 3.6667 17.6667 3.6667Z",
  O = "M17.6667 2.6667H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const dau3 = (ve) => ve("dung", "M12 7V12.3333") + ve("tren", "M14.6667 9.6667H9.3333") + ve("duoi", "M14.6667 16.3333H9.3333");
const lo = () => netDen("dung", "M12 6.3333V13") + netDen("tren", "M15.3333 9.6667H8.6667") + netDen("duoi", "M15.3333 16.3333H8.6667");
const dayDu = (c) => net("dung", "M12 6.3333V13", c) + net("tren", "M15.3333 9.6667H8.6667", c) + net("duoi", "M15.3333 16.3333H8.6667", c);
export default {
  y: "Nét đứng của dấu cộng nhún lên rồi rơi phập xuống dấu trừ nên cộng trừ đổi vai cho nhau, ô vuông lún theo, rồi nét đứng bật ngược về chỗ cũ và ô vuông nảy lên",
  spec: spec(DUR, {
    o: { o: "12 21.3333", sy: "110O .94, 150L .94, 225S 1.01, 262L 1, 325O .9, 405L .92, 520S 1.015, 640G .99, 760G 1", sx: "110O 1.025, 150L 1.025, 225S 1, 262L 1, 325O 1.035, 405L 1.03, 520S .97, 640G 1.01, 760G 1" },
    dung: { o: "12 9.6667", up: "o", ty: "110O -.7, 145L -.7, 262F 4.6667, 385L 4.6667, 500S -.25, 620G .1, 740G 0", sy: "110O .88, 145L .88, 225L 1.12, 262L 1.1, 310O .9, 385L .94, 450S 1.14, 540G .96, 700G 1" },
    tren: { o: "12 9.6667", up: "o", ty: "190L 0, 300O -2.2, 385L -2, 490S .5, 620G -.15, 740G 0", sx: "190L 1, 300O 1.18, 385L 1.12, 490S .9, 640G 1" },
    duoi: { o: "12 16.3333", up: "o", ty: "215L 0, 262O -1.4, 315O -1.8, 385L -2, 500S .4, 640G 0", sx: "245L 1, 310O .86, 385L 1, 500S 1.16, 660G 1" },
  }, { tron: true }),
  ve: {
    outline: net("o", KHUNG) + dau3((p, d) => net(p, d, 2)),
    "outline-duo": mo(0.3, mang("o", KHUNG, 2)) + net("o", KHUNG) + dau3((p, d) => net(p, d)),
    fill: khoet(lo(), mang("o", O), "a"),
    "fill-duo": mo(0.4, mang("o", O, 2)) + dayDu(1),
  },
};
