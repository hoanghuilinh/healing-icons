import { spec } from "./_td.mjs";
import { den } from "../ky/_dung.mjs";
import goc from "../ky/calendar-plus.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuLich, hinhLich } from "./_lich.mjs";
const DUR = 980, HAI = thieuLich(9, 15.31);
const DAU = { o: "19.6667 17", deu: 90, r: "130O -20, 150L -20, 360S 97, 520G 88, 660G 90", tx: "130O 1.1, 150L 1.1, 340G -3.4, 400L -3.4, 600G .3, 720G 0", ty: "150L 0, 340G -1, 400L -1, 600G 0" };
// Tờ lịch trượt ngang phẳng, không nghiêng; khoen vướng đinh nên chóp khoen ở lại, gốc khoen bị kéo đi: khoen ngả rạp rồi giật tờ lịch về.
const than = { o: "12 22", tx: "225L 0, 400O -5.3, 450L -5.3, 640G .9, 760G -.2, 860G 0" };
const M = dua(DUR, DAU), d4 = [[16.3333, 17], [23, 17], [19.6667, 13.6667], [19.6667, 20.3333]];
export default {
  y: "Dấu cộng lùi ra rồi xoay bung to, húc tờ lịch trượt ngang hẳn ra ngoài mép trái, hai khoen vướng đinh ngả rạp ghì lại, rồi giật tờ lịch trở về, khoen quật theo sang bên kia",
  spec: spec(DUR, {
    than,
    v1: { o: "7.6667 4.3333", up: "than", r: "225L 0, 370O 42, 455L 42, 640G -20, 770G 7, 890G 0" },
    v2: { o: "16.3333 4.3333", up: "than", r: "225L 0, 355O 42, 440L 42, 620G -20, 750G 7, 870G 0" },
    dau: { ...DAU, s: "130O .9, 155L .9, 330G 1.15, 400L 1.15, 600G 1" },
    mep: { o: DAU.o, tx: DAU.tx, ty: DAU.ty },
    ho: { ...DAU, s: "130O .95, 155L .95, 330G 1.05, 400L 1.05, 600G 1" },
    ...moc(DUR, HAI, than, null, (t) => { const q = d4.map((p) => M(t, p)); return [[q[0], q[1]], [q[2], q[3]]]; }, { ho: 4.2, v: 1.8 }),
  }, { tron: true }),
  // Fill Duo: phần góc lịch nằm dưới và bên phải dấu cũng khoét luôn, không sót sợi mỏng lúc dấu đang xoay.
  ve: hinhLich({ ...goc.ve, "fill-duo": goc.ve["fill-duo"].replace("</mask>", den("mep", "M17.3 17H36V36H17.3Z") + "</mask>") }, HAI),
};
