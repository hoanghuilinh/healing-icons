import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const A1 = "M7.6667 15.6667L5 18.3333L7.6667 21", A2 = "M16.3333 15.6667L19 18.3333L16.3333 21", THAN = "M6 18.3333H18", NGHI = "M5 18.3333H19";
const V1 = "M10.0723 12.476C9.2208 11.5676 8.01 11 6.6667 11C4.0893 11 2 13.0893 2 15.6667", V2 = "M22 15.6667C22 13.0893 19.9107 11 17.3333 11C15.99 11 14.7792 11.5676 13.9277 12.476";
// Hình gốc của Fill và Fill Duo dính hai vai làm một: ở đây mỗi người một vai trọn, lúc nghỉ chồng lên nhau ra đúng hình gốc.
const T1 = "M7.005 9.332C3.9717 9.332 1.4347 11.4624 .8124 14.3077C.5508 15.5076 1.3065 16.5871 2.3343 16.9553C3.8 17.42 5.4 17.665 7.005 17.665C8.61 17.665 10.21 17.42 11.6757 16.9553C12.7035 16.5871 13.4592 15.5076 13.1976 14.3077C12.5753 11.4624 10.0383 9.332 7.005 9.332Z", T2 = "M16.995 9.332C20.0283 9.332 22.5653 11.4624 23.1876 14.3077C23.4492 15.5076 22.6935 16.5871 21.6657 16.9553C20.2 17.42 18.6 17.665 16.995 17.665C15.39 17.665 13.79 17.42 12.3243 16.9553C11.2965 16.5871 10.5408 15.5076 10.8024 14.3077C11.4247 11.4624 13.9617 9.332 16.995 9.332Z";
const D1 = "M7 9.332C3.9667 9.332 1.4347 11.4624 .8124 14.3077C.5415 15.5503 1.3616 16.6639 2.4452 16.9919C2.9189 17.1351 3.4552 17.2733 4.048 17.3868L4.3152 17.4332C6.0917 17.7423 7.9082 17.7423 9.6848 17.4332L12 17.6C13 16.9 13.4585 15.5503 13.1876 14.3077C12.5653 11.4624 10.0333 9.332 7 9.332Z", D2 = "M17 9.332C20.0333 9.332 22.5653 11.4624 23.1876 14.3077C23.4585 15.5503 22.6384 16.6639 21.5548 16.9919C21.0811 17.1351 20.5448 17.2733 19.952 17.3868L19.6848 17.4332C17.9083 17.7423 16.0918 17.7423 14.3152 17.4332L12 17.6C11 16.9 10.5415 15.5503 10.8124 14.3077C11.4347 11.4624 13.9667 9.332 17 9.332Z";
export const DUR = 920;
const am = (s) => s.replace(/([OGFPSL]) (-?)([\d.]+)/g, (_, c, d, v) => `${c} ${+v && !d ? "-" : ""}${v}`);
const guong = (b, o) => ({ ...b, o, ...Object.fromEntries(["r", "tx", "k"].filter((k) => b[k]).map((k) => [k, am(b[k])])) });
/** ten: quãng đầu mũi tên đi (dương là co vào giữa). Đầu mũi tên chỉ dời, thân giãn dọc theo chính nó nên nét luôn dày 2. vai, dau: người bên trái, người bên phải soi gương. vaiDac: vai của bản tô, xô quanh đáy. */
export const giuCach = ({ ten, vai, vaiDac, dau, dauDac }) => {
  const X = track("tx", ten, DUR), a = (h) => khung(DUR, "12 18.3333", undefined, (t) => ({ tx: h * tai(X, t) }));
  const than = khung(DUR, "12 18.3333", undefined, (t) => ({ sx: (12 - 2 * tai(X, t)) / 12 }));
  return spec(DUR, {
    a1: a(1), a2: a(-1), ho: than, than: { ...than, op: `0L 0, 1L 1, ${DUR - 2}L 1, ${DUR - 1}L 0` }, yen: { o: "12 18.3333", op: `0L 1, 1L 0, ${DUR - 2}L 0, ${DUR - 1}L 1` },
    vai1: { o: "2 15.6667", ...vai }, vai2: guong(vai, "22 15.6667"), dau1: { o: "6.6667 5.3333", ...dau }, dau2: guong(dau, "17.3333 5.3333"),
    vd1: { o: "7 17.4", ...vaiDac }, vd2: guong(vaiDac, "17 17.4"), dd1: { o: "6.6667 4.6667", ...dauDac }, dd2: guong(dauDac, "17.3333 4.6667"),
  }, { tron: true });
};
const ten = (c) => net("a1", A1, c) + net("a2", A2, c) + net("yen", NGHI, c) + net("than", THAN, c, AN), HO = netDen("a1", A1, 6) + netDen("a2", A2, 6) + netDen("ho", THAN, 6);
const H1 = tron(6.6667, 5.3333, 2.3333), H2 = tron(17.3333, 5.3333, 2.3333), nguoi = net("dau1", H1) + net("vai1", V1) + net("dau2", H2) + net("vai2", V2);
export default {
  y: "Mũi tên hai đầu co ngắn lại, hai người nghiêng sát vào nhau, rồi mũi tên duỗi phắt ra hai bên đẩy hai người dạt ngả ra xa",
  spec: giuCach({
    ten: "160O 2.4, 220L 2.4, 420O -2.1, 520L -2.1, 700G .3, 840G 0",
    vai: { r: "160O 3.5, 265L 3.5, 450O -8, 530L -8, 720G 1.5, 860G 0", tx: "160O .2, 265L .2, 450O -.6, 530L -.6, 720G .1, 860G 0", ty: "160O -.35, 265L -.35, 450O -.5, 530L -.5, 720G 0" },
    dau: { tx: "160O 1.1, 265L 1.1, 460O -2, 530L -2, 720G .3, 860G 0", ty: "160O -.1, 265L -.1, 460O -.9, 530L -.8, 720G 0" },
    vaiDac: { k: "160O -6, 265L -6, 450O 10, 530L 10, 720G -2, 860G 0", tx: "160O .2, 265L .2, 450O -1.05, 530L -1.05, 720G .1, 860G 0", sx: "265L 1, 450O .84, 530L .84, 720G 1" },
    dauDac: { tx: "160O 1.1, 265L 1.1, 460O -2, 530L -2, 720G .3, 860G 0", ty: "160O .3, 265L .3, 460O 0, 720G 0" },
  }),
  ve: {
    outline: ten(2) + nguoi,
    "outline-duo": mo(0.3, mang("dau1", H1, 2), mang("dau2", H2, 2)) + ten(1) + nguoi,
    fill: khoet(HO, mang("vd1", T1) + mang("vd2", T2), "h") + mang("dd1", tron(6.6667, 4.6667, 3)) + mang("dd2", tron(17.3333, 4.6667, 3)) + ten(2),
    "fill-duo": mo(0.4, mang("vd1", D1, 2), mang("vd2", D2, 2), mang("dd1", tron(7, 4.3333, 3), 2), mang("dd2", tron(17, 4.3333, 3), 2)) + ten(1),
  },
};
