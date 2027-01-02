import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung: khoang trái là cánh cửa có bản lề ở vách (x = 8,3333), mép ngoài quay về phía người xem nên vừa chạy vào vừa cao lên theo phối cảnh =====
// canhCua(dur, { mo: mốc góc mở (độ, dương là về phía người xem), xa: khoảng cách mắt (nhỏ thì mép cao vọt hơn), ca: mốc cả hộp, nac: nấc góc }). Trả { spec, ve }. Dùng cho hình sidebar-left (hộp 19,33 x 16,67, vách ở 8,3333).
const s = (n) => `${+n.toFixed(2) + 0}`, RAD = Math.PI / 180, BL = 8.3333;
const chieu = (g, xa) => { const c = Math.cos(g * RAD), h = Math.sin(g * RAD); return (x, y) => { const u = BL - x, q = xa / (xa - u * h); return `${s(BL - u * c * q)} ${s(12 + (y - 12) * q)}`; }; };
/** no 0: theo đường giữa nét; 1: nở ra mép ngoài, mép phải của khoang đứng yên. */
const canh = (g, xa, no, kin) => {
  const P = chieu(g, xa), a = 3.6667 - no, b = 20.3333 + no, l = 2.3333 - no, r = 2.6667 + no, k = r * 0.4477, p = [P(BL, a), P(5, a), P(l + k, a), P(l, a + k), P(l, a + r), P(l, b - r), P(l, b - k), P(l + k, b), P(5, b), P(BL, b)];
  return `M${no ? `${s(BL + no)} ${s(a)}L` : ""}${p[0]}L${p[1]}C${p[2]} ${p[3]} ${p[4]}L${p[5]}C${p[6]} ${p[7]} ${p[8]}L${p[9]}${no ? `L${s(BL + no)} ${s(b)}` : ""}${kin ? "Z" : ""}`;
};
const CHINH = "M8.3333 3.6667H19C20.4728 3.6667 21.6667 4.8606 21.6667 6.3333V17.6667C21.6667 19.1395 20.4728 20.3333 19 20.3333H8.3333", VACH = "M8.3333 3.6667V20.3333";
const NEN = "M8.6 2.6667H19C21.0251 2.6667 22.6667 4.3083 22.6667 6.3333V17.6667C22.6667 19.6917 21.0251 21.3333 19 21.3333H8.6Z";
export const canhCua = (dur, { mo: moc, xa, ca, nac = 4.5 }) => {
  const f = doc("tx", moc, dur), P = dangNe(dur, "k", (t) => [f(t)], [nac], { o: "8.3333 12", up: "ca", tranh: Object.values(ca) });
  const lop = (kieu, c, no, kin) => lopDang(P, ([g]) => canh(g, xa, no, kin), kieu, c), khung = lop("net", 1, 0, false) + net("ca", CHINH);
  return {
    spec: spec(dur, { ca: { o: "12 12", ...ca }, ...P.bp }, { tron: true }),
    ve: {
      outline: net("ca", VACH, 2) + khung, "outline-duo": mo(0.3, lop("mang", 2, 0, true)) + net("ca", VACH) + khung,
      fill: net("ca", CHINH + "Z") + lop("mang", 1, 1, true), "fill-duo": mo(0.4, mang("ca", NEN, 2)) + lop("mang", 1, 1, true),
    },
  };
};
export default {
  y: "Cánh cửa bản lề: khoang trái là cánh cửa gắn vào vách, hơi thụt vào rồi mở phắt về phía người xem, mép ngoài chạy sát vào vách và cao lên, dừng một nhịp, rồi sập mạnh khép lại làm cả hộp giật sang trái",
  ...canhCua(900, {
    mo: "115S -16, 140L -16, 330G 59, 430L 59, 560F -14, 680S 7, 790S 0", xa: 24.5,
    ca: { tx: "140L 0, 330S .5, 440L .5, 558F 0, 605O -1, 625L -1, 740S .25, 850S 0" },
  }),
};
