import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
import { sauMay, cungGoc } from "./moon-cloud.mjs";
const YEN = "M19.1213 9.5627C19.632 8.9373 20.0027 8.1933 20.1893 7.3787C19.8053 7.4667 19.4107 7.5227 19 7.5227C16.0547 7.5227 13.6667 5.1347 13.6667 2.1893C13.6667 1.7787 13.7227 1.384 13.8107 1C11.44 1.5413 9.6667 3.6547 9.6667 6.1893C9.6667 7.2933 10.0027 8.32 10.5773 9.1707", TRONG = "M20.1893 7.3787C19.8053 7.4667 19.4107 7.5227 19 7.5227C16.0547 7.5227 13.6667 5.1347 13.6667 2.1893C13.6667 1.7787 13.7227 1.384 13.8107 1";
const TAM = [15, 6.1893], R = 5.3333, TRANG = `M13.8107 1A${R} ${R} 0 1 0 20.1893 7.3787C19.8053 7.4667 19.4107 7.5227 19 7.5227C16.0547 7.5227 13.6667 5.1347 13.6667 2.1893C13.6667 1.7787 13.7227 1.384 13.8107 1Z`;
const MAY = "M17.9345 19H18.3333C20.1747 19 21.6667 17.5079 21.6667 15.6667C21.6667 13.8255 20.1747 12.3333 18.3333 12.3333C17.7827 12.3333 17.2707 12.4799 16.8133 12.7161C16.244 10.58 14.3147 9 12 9C9.6853 9 7.7573 10.5813 7.1867 12.7161C6.7293 12.4799 6.2173 12.3333 5.6667 12.3333C3.8253 12.3333 2.3333 13.8252 2.3333 15.6667C2.3333 17.1628 3.3213 18.4255 4.6791 18.8473", GO = "M15.4467 13.9987C15.7653 13.448 16.2387 12.996 16.8067 12.7027";
const LONG = "M18.3333 19C20.1747 19 21.6667 17.5079 21.6667 15.6667C21.6667 13.8255 20.1747 12.3333 18.3333 12.3333C17.7827 12.3333 17.2707 12.4799 16.8133 12.7161C16.244 10.58 14.3147 9 12 9C9.6853 9 7.7573 10.5813 7.1867 12.7161C6.7293 12.4799 6.2173 12.3333 5.6667 12.3333C3.8253 12.3333 2.3333 13.8252 2.3333 15.6667C2.3333 17.508 3.8253 19 5.6667 19Z";
const KHOI = "M6.5935 11.439C7.5503 9.4125 9.5996 8 12 8C14.4011 8 16.4488 9.4139 17.406 11.4391C17.7012 11.3712 18.0111 11.3333 18.3333 11.3333C20.7269 11.3333 22.6667 13.2731 22.6667 15.6667C22.6667 18.0603 20.7269 20 18.3333 20H5.6667C3.2731 20 1.3333 18.0603 1.3333 15.6667C1.3333 13.2731 3.2731 11.3333 5.6667 11.3333C5.9887 11.3333 6.2984 11.3712 6.5935 11.439Z";
const SET = "M12.3333 14.3333L8.6667 19H11.8733L10.3333 23L14 18.3333H10.7933L12.3333 14.3333Z", DIA = [[12, 14, 5], [5.6667, 15.6667, 3.3333], [18.3333, 15.6667, 3.3333]];
// Bản Fill: khoảng hở 2 quanh tia sét đi theo tia sét, mây tự liền lại phía dưới khi sét rút lên.
const HO = `<path data-part="set" fill="#000" stroke="#000" stroke-width="6" stroke-linejoin="round" d="${SET}"/>`;
/** Sét đánh, trăng giật mình ngả bật ra xa. set, may, trang: dãy mốc; khe: đầu nét trái của trăng cách mây (lúc nghỉ chạm hẳn vào mây, trăng bay cao thì phải hở ra); khep: nét phải của trăng chạy thêm về phía mây bao nhiêu (số âm), để trăng bay lên thì viền khép kín đáy. */
export const setDanh = (dur, { set, may, trang, khe, khep }) => {
  const K = khe && track("tx", khe, dur), K2 = khep && track("tx", khep, dur), vat = { o: TAM.join(" "), ...trang }, m = { o: "12 20", ...may };
  return { set: { o: "12.3333 14.3333", ...set }, trang: vat, may: m,
    // Nét gờ của mây rụt đầu lại nhường chỗ cho tia sét rút lên.
    go: { o: "12 20", up: "may", d: "150O -.6, 230L -.6, 320F 0" }, ...sauMay(dur, { tam: TAM, r: R, vat, may: m, dia: DIA, cung: { ngA: { a: -102.9, g: -150, ho: K ? (t) => 0.02 + tai(K, t) : 0.02 }, ngB: { a: 12.9, g: 130, ho: K2 ? (t) => 2.81 + tai(K2, t) : 2.81 } } }) };
};
const tia = (c) => mang("set", SET, c) + net("set", SET, c), trang = (c) => net("yen", YEN, c) + net("dong", TRONG, c, AN) + net("ngA", cungGoc(TAM, R, -102.9, -150), c, AN) + net("ngB", cungGoc(TAM, R, 12.9, 130), c, AN);
const DUR = 940;
export default {
  y: "Mây dồn mình rút tia sét lên, sét giáng một nhát xuống đất, mây nảy lên, trăng đang ghé nhìn thì giật mình ngả bật ra sau rồi mới từ từ về chỗ",
  spec: spec(DUR, setDanh(DUR, {
    set: { ty: "180O -1.5, 220L -1.5, 320F -.15, 430O -1.1, 560G -.15, 840L -.15, 940G 0", sy: "180O .82, 220L .82, 320F 1, 430O .96, 560G 1", tx: "180O -.35, 220L -.35, 320F 0" },
    may: { sx: "180O .91, 220L .91, 325F 1.02, 440O .99, 640G 1", sy: "180O .97, 220L .97, 325F .9, 440O 1.05, 640G .99, 780G 1", ty: "320L 0, 440O -.8, 640G .1, 780G 0" },
    trang: { ty: "180O .2, 322L .2, 440O .15, 850L .15, 940G 0", tx: "180O -.3, 322L -.3, 445O 1.75, 500L 1.75, 720G -.2, 860G 0", r: "180O 4, 322L 4, 445O -22, 500L -22, 720G 2.5, 860G 0" },
  }), { tron: true }),
  ve: {
    outline: trang(2) + tia(2) + net("go", GO) + net("may", MAY),
    "outline-duo": khoet(den("may", LONG), mang("trang", TRANG, 2, 'opacity=".3"')) + trang(1) + tia(1) + net("go", GO) + net("may", MAY),
    fill: trang(2) + khoet(HO, mang("may", KHOI)) + tia(2),
    "fill-duo": mang("may", KHOI, 2, 'opacity=".4"') + khoet(den("may", KHOI), mang("trang", TRANG) + net("trang", TRANG)) + tia(1),
  },
};
