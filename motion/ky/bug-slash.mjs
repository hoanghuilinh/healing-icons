import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { VACH } from "./link-2-slash.mjs";
import { CHAN } from "./smoking-ban.mjs";
// "tren": nửa trên trái của con bọ, vẽ đủ thân rồi chặn ngay dưới vạch nên trượt tới đâu mặt cắt cũng áp sát vạch. "duoi": nửa dưới phải. "c1" tới "c4": bốn chân, gốc ở mép thân.
const THAN = "M9 7.6667H15C16.472 7.6667 17.6667 8.8613 17.6667 10.3333V14.6667C17.6667 17.7947 15.128 20.3333 12 20.3333C8.872 20.3333 6.3333 17.7947 6.3333 14.6667V10.3333C6.3333 8.8613 7.528 7.6667 9 7.6667Z";
const THANT = "M15 6.6667H9C6.9779 6.6667 5.3333 8.3112 5.3333 10.3333V14.6667C5.3333 18.3424 8.3243 21.3333 12 21.3333C15.6757 21.3333 18.6667 18.3424 18.6667 14.6667V10.3333C18.6667 8.3112 17.0221 6.6667 15 6.6667Z";
const DUOI = "M17.6667 11.9896V14.6667C17.6667 17.796 15.1294 20.3333 12 20.3333C11.22 20.3333 10.476 20.1758 9.7995 19.8901", DUOIN = "M9.2048 19.5963C10.0297 20.0654 10.9837 20.3334 12 20.3334C15.128 20.3334 17.6667 17.7947 17.6667 14.6667V11.5974L16.9606 11.2821L9.0877 19.2ZM17 11.24";
const DUOID = "M8.1513 20.0908C9.2408 20.8665 10.5639 21.3333 12 21.3333C15.6757 21.3333 18.6667 18.3424 18.6667 14.6667V10.3333C18.6667 10.0976 18.6397 9.8685 18.5971 9.6452Z";
const DAU = "M9 7.6667V6C9 4.3427 10.3427 3 12 3C13.6573 3 15 4.3427 15 6V7.6667", DAUD = "M8 6C8 3.7943 9.7943 2 12 2C14.2057 2 16 3.7943 16 6V11H8Z";
const C1 = "M6.3333 13H2.3333", C2 = "M6.3333 9.6667C4.308 9.6667 2.6667 8.0253 2.6667 6", C3 = "M17.6667 13H21.6667", C4 = "M17.6667 16.3333C19.692 16.3333 21.3333 17.9747 21.3333 20", BUNG = "M12 20.3333V17", BUNGD = "M12 20.3333V17.6667";
// Đầu rụt vào thân: phần chui qua mép thân bị che. Khe dưới vạch ở bản tô là mép cắt của chính nửa dưới.
const CHE = den("tren", "M2 7.6667H22V16H2Z"), KHE = den("duoi", "M40.2424 -12L-12 40.2424V-12Z");
const chanT = net("c1", C1) + net("c2", C2), chanD = net("c3", C3) + net("c4", C4);
const nuaT = (c) => khoet(CHAN + CHE, net("dau", DAU, c), "a") + khoet(CHAN, net("tren", THAN), "b") + chanT, nuaD = (c) => net("duoi", BUNG, c) + net("duoi", DUOI) + chanD;
/** Đưa cùng một dãy mốc cho hai trục: trượt dọc theo vạch (dương là lên góc trên phải). */
export const doc = (s) => ({ tx: s, ty: s.replace(/(-?[\d.]+)(?=,|$)/g, (v) => `${-v}`) });
const LAC = "85O 2.5, 175S -3, 265S 2, 330S 0";
export default {
  y: "Con bọ ngọ nguậy bốn chân lệch nhịp thì vạch lao xuống chém phập, hai nửa trượt lệch nhau dọc mặt cắt, đầu rụt vào thân, chân co quắp lại rồi duỗi về",
  spec: spec(940, {
    vach: { o: "12 12", ...doc("20L 0, 180G 1.5, 250L 1.5, 338F -.8, 385O -1.45, 600G .15, 740G 0") },
    tren: { o: "12 12", r: LAC, ...doc("326L 0, 440O -1.5, 490L -1.5, 660G .2, 800G 0") },
    duoi: { o: "12 12", r: LAC, tx: "330L 0, 445O 1.1, 495L 1.1, 665G -.1, 805G 0", ty: "330L 0, 445O .5, 495L .5, 665G 0", r2: "330L 0, 445O -5, 495L -5, 665G .6, 805G 0" },
    dau: { o: "12 7.6667", up: "tren", ty: "90O -.35, 200S .2, 326G 0, 435O 1.5, 495L 1.5, 670G -.3, 810G 0" },
    c1: { o: "6.3333 13", up: "tren", r: "70O 13, 155S -14, 245S 12, 326S 0, 440O -36, 495L -36, 680G 7, 830G 0" },
    c2: { o: "6.3333 9.6667", up: "tren", r: "95O -9, 185S 13, 270S -8, 326S 0, 445O 28, 500L 28, 690G -6, 840G 0" },
    c3: { o: "17.6667 13", up: "duoi", r: "85O 14, 170S -13, 255S 12, 330S 0, 450O -30, 505L -30, 695G 6, 845G 0" },
    c4: { o: "17.6667 16.3333", up: "duoi", r: "75O -10, 160S 12, 250S -10, 330S 0, 455O 30, 510L 30, 705G -6, 850G 0" },
  }, { tron: true }),
  ve: {
    outline: nuaT(2) + nuaD(2) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(CHAN, mang("tren", THAN, 2), "n"), mang("duoi", DUOIN, 2)) + nuaT(1) + nuaD(1) + net("vach", VACH),
    fill: khoet(CHAN, net("dau", DAU) + mang("tren", THANT) + chanT, "b") + khoet(KHE + den("duoi", "M11 8H13V26H11Z"), mang("duoi", THANT) + chanD, "c") + net("vach", VACH, 2),
    "fill-duo": mo(0.4, khoet(CHAN, mang("tren", THANT, 2), "n"), mang("duoi", DUOID, 2)) + khoet(CHAN + den("tren", THANT), mang("dau", DAUD) + chanT, "a") + khoet(den("duoi", THANT), chanD, "b") + net("duoi", BUNGD) + net("vach", VACH),
  },
};
