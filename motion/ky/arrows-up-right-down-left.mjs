import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI, ten, tuyen } from "./arrows-opposite-direction-x.mjs";
// Hai thanh bắt chéo, mỗi thanh hai mũi. cang(dur, { tren, phai, duoi, trai }, { x, y }):
//   mỗi phía { mui, xoe }: mui dương là mũi đi ra ngoài; x: quãng thanh đứng bị lôi ngang; y: quãng thanh nằm bị lôi dọc (chỗ giao nhau chạy theo hai số này).
const H = {
  t: ten("t", [12, 3], [12, 21], [[9, 6], [15, 6]], { them: 11, xoe: true }), p: ten("p", [21, 12], [3, 12], [[18, 9], [18, 15]], { them: 11, xoe: true }),
  d: ten("d", [12, 21], [12, 3], [[15, 18], [9, 18]], { them: 11, xoe: true }), l: ten("l", [3, 12], [21, 12], [[6, 15], [6, 9]], { them: 11, xoe: true }),
};
// Hình gốc hiện lại sớm 3 ms trước khi hết lượt, để khung cuối không còn nét động chồng lên.
export const cang = (T, { tren, phai, duoi, trai }, { x, y }) => {
  const dur = T - 3;
  const { dt: _, ...dMui } = H.d.di(dur, { ...duoi, tx: x }), { lt: __, ...lMui } = H.l.di(dur, { ...trai, ty: y });
  return spec(T, { ...NGHI(dur), ...H.t.di(dur, { ...tren, duoi: tuyen(duoi.mui, -1), tx: x }), ...H.p.di(dur, { ...phai, duoi: tuyen(trai.mui, -1), ty: y }), ...dMui, ...lMui }, { tron: true });
};
// Thân và ngạnh tách lớp vì bản gốc tô hai màu khác nhau: nét đầu của net() là thân.
const nua = (k, c) => H[k].net(c).split(/(?=<path)/), than = (c) => nua("t", c)[0] + nua("p", c)[0], ngon = (c) => Object.keys(H).map((k) => nua(k, c).slice(1).join("")).join("");
const MUI = "M9 6 12 3 15 6M9 18 12 21 15 18M6 15 3 12 6 9M18 15 21 12 18 9";
const MUI_TO = "M15 7c-.256 0-.512-.0973-.7067-.2933l-2.2933-2.2933-2.2933 2.2933c-.3907.3907-1.024.3907-1.4147 0s-.3907-1.024 0-1.4147l3-3c.3907-.3907 1.024-.3907 1.4147 0l3 3c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933ZM12 22c-.256 0-.512-.0973-.7067-.2933l-3-3c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l2.2933 2.2933 2.2933-2.2933c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-3 3c-.1947.1947-.4507.2933-.7067.2933ZM6 16c-.256 0-.512-.0973-.7067-.2933l-3-3c-.3907-.3907-.3907-1.024 0-1.4147l3-3c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-2.2933 2.2933 2.2933 2.2933c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933ZM18 16c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l2.2933-2.2933-2.2933-2.2933c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3 3c.3907.3907.3907 1.024 0 1.4147l-3 3c-.1947.1947-.4507.2933-.7067.2933Z";
const CHEO = "M21 11H13V3H11V11H3V13H11V21H13V13H21V11Z";
export default {
  y: "Như căng một tấm vải chùng: cả bốn mũi chùng vào, rồi lần lượt trên, phải, dưới, trái bị kéo thẳng ra, mỗi cú kéo lôi chỗ giao nhau ở giữa chạy theo, kéo đủ bốn phía thì tâm về giữa và cả tấm căng cứng, buông ra là nảy về",
  spec: cang(1000, {
    tren: { mui: "150S -1, 175L -1, 278S 1.8, 680L 1.8, 855S -.35, 950G 0", xoe: "150S -13, 175L -13, 278S -12, 400G 0, 680L 0, 855S 5, 950G 0" },
    phai: { mui: "150S -1, 285L -1, 388S 1.8, 685L 1.8, 860S -.35, 955G 0", xoe: "150S -13, 285L -13, 388S -12, 510G 0, 685L 0, 860S 5, 955G 0" },
    duoi: { mui: "150S -.5, 395L -.5, 498S 1.8, 690L 1.8, 865S -.35, 960G 0", xoe: "150S -13, 395L -13, 498S -12, 620G 0, 690L 0, 865S 5, 960G 0" },
    trai: { mui: "150S -.5, 505L -.5, 608S 1.8, 695L 1.8, 870S -.35, 965G 0", xoe: "150S -13, 505L -13, 608S -12, 695G 0, 870S 5, 965G 0" },
  }, { x: "150S -.5, 300L -.5, 410S 1.5, 520L 1.5, 645S 0, 965L 0", y: "150S .5, 190L .5, 300S -1.5, 410L -1.5, 535S 0, 965L 0" }),
  ve: {
    outline: net("yen", "M12 3V21M3 12H21", 2) + net("yen", MUI) + than(2) + ngon(1),
    "outline-duo": net("yen", "M12 3V21M3 12H21") + net("yen", MUI) + than(1) + ngon(1),
    fill: mang("yen", CHEO, 2) + mang("yen", MUI_TO) + than(2) + ngon(1),
    "fill-duo": mo(0.4, mang("yen", CHEO, 2), than(2)) + mang("yen", MUI_TO) + ngon(1),
  },
};
