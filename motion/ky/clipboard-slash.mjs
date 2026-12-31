import { spec, net, den, AN } from "./_dung.mjs";
import { BANG, KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const TREN = "M19.4307 5.236C19.012 4.3107 18.0813 3.6667 17 3.6667H15.6667", TRAI = "M8.3333 3.6667H7C5.5267 3.6667 4.3333 4.86 4.3333 6.3333V19C4.3333 19.3907 4.4173 19.7627 4.5693 20.0973", DUOI = "M8.6563 21.6667H17C18.4733 21.6667 19.6667 20.4733 19.6667 19V10.6563", VACH = "M21.3333 3.3333L3 21.6667";
// Hai đoạn viền bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, và đứt từ chỗ lưỡi chém đi qua lan ra.
const NOI1 = "M19.6667 10.6563V6.3333C19.6667 5.9427 19.5827 5.5707 19.4307 5.236", NOI2 = "M8.6563 21.6667H7C5.9187 21.6667 4.988 21.0227 4.5693 20.0973";
// Khe hở dưới vạch dài ra và rút lại cùng vạch, nên bảng bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="3" d="M22.394 4.394L4.0607 22.7273"/>';
// Hai góc nhỏ hình gốc vạt đi ở nền outline-duo.
const VAT = den("vat", "M7.2 21.7333L7.9396 20.9697L8.5667 21.7333zM19.7333 9.2L18.988 9.9213L19.7333 10.3093z");
// Lúc liền hẳn thì đổi sang một nét liền (lien), để chỗ nối không gồ lên.
const vien = net("manh", TREN) + net("manh", TRAI) + net("manh", DUOI) + net("lien", BANG, 1, AN) + net("noi1", NOI1, 1, AN) + net("noi2", NOI2, 1, AN);
export default {
  y: "Vạch rút về góc và giơ lên cho tấm bảng liền lại, rồi chém phập một đường xẻ đôi, bảng khựng ngả theo nhát chém và kẹp nảy lên",
  spec: spec(790, {
    vach: { o: "12 12", d: "20L 0, 210G .96, 370F 0", tx: "20L 0, 210G 1.2, 370F -.2667, 450O -.8, 610G .1333, 710G 0", ty: "20L 0, 210G -1.2, 370F .2667, 450O .8, 610G -.1333, 710G 0" },
    ...nay(358, -4, { tx: -.6667, ty: .6667 }),
    noi1: { o: "12 22", up: "bang", d: "0L 1, 105L 1, 170O 0, 296L 0, 324L 1", op: "0L 0, 104L 0, 105L 1, 170L 1, 171L 0, 295L 0, 296L 1, 324L 1, 325L 0" },
    noi2: { o: "12 22", up: "bang", d: "0L 1, 42L 1, 100O 0, 364L 0, 378L 1", op: "0L 0, 41L 0, 42L 1, 170L 1, 171L 0, 295L 0, 296L 1, 378L 1, 379L 0" },
    vat: { o: "12 22", up: "bang", op: "0L 1, 42L 1, 90L 0, 364L 0, 378L 1" },
    manh: { o: "12 22", up: "bang", op: "0L 1, 170L 1, 171L 0, 295L 0, 296L 1" },
    lien: { o: "12 22", up: "bang", op: "0L 0, 170L 0, 171L 1, 295L 1, 296L 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP, 2) + net("vach", VACH, 2),
    "outline-duo": nen(KHE + VAT) + vien + net("kep", KEP) + net("vach", VACH),
    fill: bangTo(KHE) + net("vach", VACH, 2),
    "fill-duo": bangDuo(KHE) + net("vach", VACH),
  },
};
