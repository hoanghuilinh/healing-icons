import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
// Trang chính xô bằng xiên ngang quanh mép trên nên hai mép trên dưới luôn nằm đúng đường của khoang trái. Lúc động, khoang trái nối thêm một đoạn (`keo`) nằm dưới mép trang cho khỏi hở khi hai bên rời nhau.
const C = "M10.6667 20.3333H5C3.5267 20.3333 2.3333 19.14 2.3333 17.6667V6.3333C2.3333 4.86 3.5267 3.6667 5 3.6667H10.6667";
const KEO = "M10 3.6667H14M10 20.3333H14", KEO_TO = "M8 2.6667H14V4.6667H8ZM8 19.3333H14V21.3333H8Z", KEO_DAC = "M8 2.6667H14V21.3333H8Z";
const TRANG = "M19 3.6667H11C9.5272 3.6667 8.3333 4.8606 8.3333 6.3333V17.6667C8.3333 19.1395 9.5272 20.3333 11 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const C_TO = "M10.6667 21.3333H5C2.9773 21.3333 1.3333 19.6893 1.3333 17.6667V6.3333C1.3333 4.3107 2.9773 2.6667 5 2.6667H10.6667V4.6667H5C4.0813 4.6667 3.3333 5.4147 3.3333 6.3333V17.6667C3.3333 18.5853 4.0813 19.3333 5 19.3333H10.6667Z";
const C_DAC = "M5 2.6667C2.978 2.6667 1.3333 4.3112 1.3333 6.3333V17.6667C1.3333 19.6888 2.978 21.3333 5 21.3333H11.6667V2.6667Z";
const TO = "M19 2.6667H11C8.975 2.6667 7.3333 4.3083 7.3333 6.3333V17.6667C7.3333 19.6917 8.975 21.3333 11 21.3333H19C21.025 21.3333 22.6667 19.6917 22.6667 17.6667V6.3333C22.6667 4.3083 21.025 2.6667 19 2.6667Z";
// ===== Dùng chung cho bản tự do: trang chính hích khoang trái. Khoang chỉ bị xô khi khe trong lòng nó còn HEP, tính riêng mép trên và mép dưới nên không bao giờ hai bên đè nhau. =====
const CAO = 16.6667, HEP = 1.55, RAD = Math.PI / 180;
export const hich = (dur, trang, khoang) => {
  const mep = (m) => { const x = doc("tx", m.tx, dur), k = doc("tx", m.k, dur); return (t, h) => x(t) + h * Math.tan(k(t) * RAD); }, P = mep(trang), Q = mep(khoang), c = (t, h) => Math.min(Q(t, h), P(t, h) + 4 - HEP);
  return spec(dur, { trang: { o: "15 3.6667", ...trang }, keo: { o: "12 12", up: "khoang", op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` }, ...nhe({ khoang: { o: "3.6667 3.6667", tx: ghi((t) => c(t, 0), dur), k: ghi((t) => Math.atan((c(t, CAO) - c(t, 0)) / CAO) / RAD, dur) } }) }, { tron: true });
};
export default {
  y: "Chen chỗ trên ghế: trang chính là người to ngồi bên phải, nhích ra rồi hích hông sang trái, khoang nhỏ bị ép dẹp sát vách, chịu một nhịp rồi gồng mình thẳng người đẩy trả, trang bật về chỗ",
  spec: hich(880, {
    tx: "160S .6, 195L .6, 285F -1.7, 365O -3.45, 430L -3.45, 555G .6, 690S -.3, 830S 0", k: "160S 2, 195L 2, 285F -3.6, 385O 0, 430L 0, 490S 2.2, 620S -1.8, 760S .6, 850S 0",
  }, {
    tx: "425L 0, 530S .4, 650S -.2, 790S 0", k: "425L 0, 485S 3, 610S -2, 750S 0",
  }),
  ve: {
    outline: net("khoang", C) + net("keo", KEO, 1, AN) + net("trang", TRANG, 2), "outline-duo": mang("trang", TRANG, 2, 'opacity=".3"') + net("khoang", C) + net("keo", KEO, 1, AN) + net("trang", TRANG),
    fill: mang("khoang", C_TO, 2) + mang("keo", KEO_TO, 2, AN) + mang("trang", TO), "fill-duo": mo(0.4, mang("khoang", C_DAC, 2), mang("keo", KEO_DAC, 2, AN)) + mang("trang", TO),
  },
};
