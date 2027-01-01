import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { doc } from "../ky-td/_td.mjs";
// Ảnh nở THẬT bằng toạ độ từ góc dưới trái: bốn cạnh dài ra, góc bo giữ nguyên, nét luôn dày 2.
const so = (n) => +n.toFixed(4), X = 3.6667, Y = 20.3333, CANH = 10.6667, DU = 9, CUNG = Math.PI, M = 2 * (1 - Math.SQRT1_2);
/** no: ảnh nở ra bao nhiêu mỗi trục; ten: mũi tên ra xa bao nhiêu mỗi trục; nui: núi nhô thêm (phần của chiều cao); nang: mặt trời nẩy thêm; manh: { tren, phai, goc } quãng bị hất thêm của hai vạch và hai góc khung; anh: ty, r của cả tấm ảnh.
 * Ảnh không bao giờ lấn vào khung: đuôi mũi tên sát nhất là KHE (vừa chạm), hai góc khung luôn cách 0,7. */
const KHE = 0.12;
export const noAnh = (dur, { no, ten, nui, nang, tre = 28, xoay, anh }) => {
  const d = (m, k = "tx") => (m ? doc(k, m, dur) : () => 0), op = yenDong(dur), DOI = [1, 2, dur - 3, dur - 2], e = d(no), a0 = d(ten), h = d(nui), g = d(nang), q = d(xoay), l = d(anh?.ty), up = anh ? "anh" : undefined;
  const A = (t) => Math.max(a0(t), e(t) - 0.8409 + KHE - l(t) / 2), G = (t) => Math.max(a0(Math.max(0, t - tre)), e(t) - 1.3333 + 0.7 - l(t)), K = (o, f, u = up) => khung(dur, o, u, f, DOI), D = { op: op.dong };
  const dai = (c, n) => (t) => (1 - (c + e(t)) / (c + n)) / 1.01, k = (l) => (t) => 1 + e(t) / l;
  const phong = (l, x, y) => K(`${x} ${y}`, (t) => ({ s: k(l)(t) }));
  return {
    ...(anh ? { anh: { o: "2.6667 21.3333", ...anh } } : {}),
    yen: { o: "12 12", up, op: op.yen }, dl: { o: "12 12", up, ...D },
    ...nhe({
      tl: { ...K(`${X} 9.6667`, (t) => ({ ty: -e(t), d: dai(CUNG + CANH - 4, DU)(t) })), ...D }, br: { ...K(`14.3333 ${Y}`, (t) => ({ tx: e(t), d: dai(CUNG + CANH - 4, DU)(t) })), ...D },
      tra: { ...K("14.3333 9.6667", (t) => ({ tx: e(t), ty: -e(t), d: dai(CUNG / 2 + CANH - 4, DU)(t) })), ...D }, trb: { ...K("14.3333 9.6667", (t) => ({ tx: e(t), ty: -e(t), d: dai(CUNG / 2 + CANH - 4, DU)(t) })), ...D },
      nen: phong(CANH, X, Y), khoi: { ...phong(CANH + 2, 2.6667, 21.3333), ...D }, khoid: phong(CANH + 2, 2.6667, 21.3333), nuig: { ...phong(CANH + 2, 2.6667, 21.3333), ...D },
      ...Object.fromEntries([["nui", X, Y, CANH], ["nuit", 4.6667, 19.3333, CANH - 2], ["nuid", 2.6667, 21.3333, CANH + 2]].map(([n, x, y, l]) => [n, K(`${x} ${y}`, (t) => ({ sx: k(l)(t), sy: k(l)(t) * (1 + h(t)) }))])),
      ...Object.fromEntries([["nang", 10.6667, 13.3333], ["nangt", 12, 12, 0.55], ["nangd", 11, 13]].map(([n, x, y, h = 1]) => [n, K(`${x} ${y}`, (t) => ({ tx: ((x - X) * e(t)) / CANH, ty: (-(Y - y) * e(t)) / CANH - h * g(t), s: k(CANH)(t) }))])),
      ten: K("20.3333 3.6667", (t) => ({ tx: A(t), ty: -A(t) }), null),
      v0: K("3.6667 3.6667", (t) => ({ ty: -G(t), r: -q(t) / 2 }), null), v3: K("20.3333 20.3333", (t) => ({ tx: G(t), r: q(t) / 2 }), null),
      v1: K("11 3.6667", (t) => ({ tx: 0.44 * A(t), ty: -A(t), r: q(t) }), null), v2: K("20.3333 13", (t) => ({ tx: A(t), ty: -0.44 * A(t), r: -q(t) }), null),
    }),
  };
};
const m = so(M), P = (x, y) => `${so(x)} ${so(y)}`, R = 14.3333, T = 9.6667;
const ANH = "M5.6667 9.6667H12.3333A2 2 0 0 1 14.3333 11.6667V18.3333A2 2 0 0 1 12.3333 20.3333H5.6667A2 2 0 0 1 3.6667 18.3333V11.6667A2 2 0 0 1 5.6667 9.6667Z";
// Hình gốc vẽ khung ảnh hai lần chồng nhau nên lúc nghỉ cũng vẽ hai lần.
const vien = (c) => net("yen", ANH, c) + net("yen", ANH, c) + net("dl", `M${X} 18.3333A2 2 0 0 0 5.6667 ${Y}`, c, AN) + net("tl", `M5.6667 ${T}A2 2 0 0 0 ${X} 11.6667V${so(18.3333 + DU)}`, c, AN) + net("br", `M${R} 18.3333A2 2 0 0 1 12.3333 ${Y}H${so(5.6667 - DU)}`, c, AN)
  + net("tra", `M${P(R - m, T + m)}A2 2 0 0 0 12.3333 ${T}H${so(5.6667 - DU)}`, c, AN) + net("trb", `M${P(R - m, T + m)}A2 2 0 0 1 ${R} 11.6667V${so(18.3333 + DU)}`, c, AN);
const tron = (x, y, r) => `M${P(x - r, y)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1-${2 * r} 0z`;
const NUI = "M11.2661 20.3333c-.3405-3.5485-3.2952-6.3333-6.9328-6.3333-.2284 0-.4439.0459-.6667.0671v4.2663c0 1.1045.8955 2 2 2h5.5995Z";
const trong = (c = 1) => mang("nui", NUI, c) + mang("nang", tron(10.6667, 13.3333, 1.3333), c);
const MANH = ["M3.6667 6.3333c0-1.4733 1.1933-2.6667 2.6667-2.6667", "M10.3333 3.6667L11.6667 3.6667", "M20.3333 12.3333L20.3333 13.6667", "M20.3333 17.6667c0 1.4733-1.1933 2.6667-2.6667 2.6667"];
const manh = (c) => MANH.map((d, i) => net("v" + i, d, c)).join(""), ten = (c) => net("ten", "M20.3333 8.3333L20.3333 3.6667 15.6667 3.6667M20.3333 3.6667L16 8", c);
const KHOI = "M5.6667 8.6667H12.3333A3 3 0 0 1 15.3333 11.6667V18.3333A3 3 0 0 1 12.3333 21.3333H5.6667A3 3 0 0 1 2.6667 18.3333V11.6667A3 3 0 0 1 5.6667 8.6667Z";
const LO = '<path data-part="nuit" fill="#000" d="M5.6667 19.3333c-.5515 0-1-.4485-1-1v-4.9665c.1103-.014.2192-.0335.3333-.0335 3.5201 0 6.3783 2.6159 6.8692 6z"/><path data-part="nangt" fill="#000" d="' + tron(12, 12, 1.3333) + '"/>';
const DUR = 940;
export default {
  y: "Tấm ảnh co mình về góc rồi phồng phắt lên về phía trên phải, đội vào đuôi mũi tên làm mũi tên bật ra góc kéo khung nét đứt nới rộng theo, núi nhô cao, mặt trời nẩy lên trong ảnh lớn, rồi tất cả xẹp về chỗ",
  spec: spec(DUR, noAnh(DUR, {
    no: "145S -1.4, 160L -1.4, 325O 2.8, 430L 2.65, 640G -.35, 800G 0", ten: "145S -.3, 195L -.3, 335O 2.53, 435L 2.53, 660G -.25, 820G 0",
    nui: "150S -.12, 200L -.12, 375O .2, 440S .12, 640G -.06, 820G 0", nang: "150S -.5, 210L -.5, 385O 1.1, 620S -.2, 800G 0",
  }), { tron: true }),
  ve: {
    outline: trong() + vien(1) + manh(2) + ten(2),
    "outline-duo": mang("nen", ANH, 2, 'opacity=".3"') + trong() + vien(1) + manh(1) + ten(1),
    fill: mang("yen", "M12.3333 8.6667H5.6666c-1.6543 0-3 1.3457-3 3v6.6667c0 1.6543 1.3457 3 3 3h6.6667c1.6543 0 3-1.3457 3-3v-6.6667c0-1.6543-1.3457-3-3-3M5.6666 19.3334c-.5515 0-1-.4485-1-1v-4.9665c.1103-.014.2192-.0335.3333-.0335 3.5201 0 6.3783 2.6159 6.8692 6zm6.3333-6c-.7364 0-1.3333-.5971-1.3333-1.3333s.5969-1.3333 1.3333-1.3333 1.3333.5971 1.3333 1.3333-.5969 1.3333-1.3333 1.3333") + khoet(LO, mang("khoi", KHOI, 1, AN)) + manh(2) + ten(2),
    "fill-duo": mo(0.4, mang("khoid", KHOI, 2), manh(2)) + mang("nuid", "M4 14c-.456 0-.9004.0472-1.3333.1269v4.2064c0 1.6543 1.3457 3 3 3h5.6667c0-4.0501-3.2833-7.3333-7.3333-7.3333Z") + mang("nuig", "M2.6667 17V18.3333A3 3 0 0 0 5.6667 21.3333H7Z", 1, AN) + mang("nangd", tron(11, 13, 1.6667)) + ten(1),
  },
};
