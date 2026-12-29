import { spec, net, den, AN } from "./_dung.mjs";
import { BANG, KEP, nay, nen, bangTo, bangDuo } from "./clipboard-user.mjs";
const TREN = "M14.573 3.927C14.259 3.233 13.561 2.75 12.75 2.75H11.75", TRAI = "M6.25 2.75H5.25C4.145 2.75 3.25 3.645 3.25 4.75V14.25C3.25 14.543 3.313 14.822 3.427 15.073", DUOI = "M6.4922 16.25H12.75C13.855 16.25 14.75 15.355 14.75 14.25V7.99219", VACH = "M16 2.5L2.25 16.25";
// Hai đoạn viền bị vạch cắt đứt: chỉ liền lại lúc vạch rút đi, và đứt từ chỗ lưỡi chém đi qua lan ra.
const NOI1 = "M14.75 7.99219V4.75C14.75 4.457 14.687 4.178 14.573 3.927", NOI2 = "M6.4922 16.25H5.25C4.439 16.25 3.741 15.767 3.427 15.073";
// Khe hở dưới vạch dài ra và rút lại cùng vạch, nên bảng bị xẻ đúng lúc lưỡi chém đi qua.
const KHE = '<path data-part="vach" fill="none" stroke="#000" stroke-width="2.25" d="M16.7955 3.2955L3.0455 17.0455"/>';
// Hai góc nhỏ hình gốc vạt đi ở nền outline-duo.
const VAT = den("vat", "M5.4 16.3L5.9547 15.7273L6.425 16.3zM14.8 6.9L14.241 7.441L14.8 7.732z");
// Lúc liền hẳn thì đổi sang một nét liền (lien), để chỗ nối không gồ lên.
const vien = net("manh", TREN) + net("manh", TRAI) + net("manh", DUOI) + net("lien", BANG, 1, AN) + net("noi1", NOI1, 1, AN) + net("noi2", NOI2, 1, AN);
export default {
  y: "Vạch rút về góc và giơ lên cho tấm bảng liền lại, rồi chém phập một đường xẻ đôi, bảng khựng ngả theo nhát chém và kẹp nảy lên",
  spec: spec(790, {
    vach: { o: "9 9", d: "20L 0, 210G .96, 370F 0", tx: "20L 0, 210G .9, 370F -.2, 450O -.6, 610G .1, 710G 0", ty: "20L 0, 210G -.9, 370F .2, 450O .6, 610G -.1, 710G 0" },
    ...nay(358, -4, { tx: -.5, ty: .5 }),
    noi1: { o: "9 16.5", up: "bang", d: "0L 1, 105L 1, 170O 0, 296L 0, 324L 1", op: "0L 0, 104L 0, 105L 1, 170L 1, 171L 0, 295L 0, 296L 1, 324L 1, 325L 0" },
    noi2: { o: "9 16.5", up: "bang", d: "0L 1, 42L 1, 100O 0, 364L 0, 378L 1", op: "0L 0, 41L 0, 42L 1, 170L 1, 171L 0, 295L 0, 296L 1, 378L 1, 379L 0" },
    vat: { o: "9 16.5", up: "bang", op: "0L 1, 42L 1, 90L 0, 364L 0, 378L 1" },
    manh: { o: "9 16.5", up: "bang", op: "0L 1, 170L 1, 171L 0, 295L 0, 296L 1" },
    lien: { o: "9 16.5", up: "bang", op: "0L 0, 170L 0, 171L 1, 295L 1, 296L 0" },
  }, { tron: true }),
  ve: {
    outline: vien + net("kep", KEP, 2) + net("vach", VACH, 2),
    "outline-duo": nen(KHE + VAT) + vien + net("kep", KEP) + net("vach", VACH),
    fill: bangTo(KHE) + net("vach", VACH, 2),
    "fill-duo": bangDuo(KHE) + net("vach", VACH),
  },
};
