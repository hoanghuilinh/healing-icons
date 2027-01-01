import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI, ten, tuyen } from "./arrows-opposite-direction-x.mjs";
// Hai thanh bắt chéo, mỗi thanh hai mũi. cang(dur, { tren, phai, duoi, trai }, { x, y }):
//   mỗi phía { mui, xoe }: mui dương là mũi đi ra ngoài; x: quãng thanh đứng bị lôi ngang; y: quãng thanh nằm bị lôi dọc (chỗ giao nhau chạy theo hai số này); xoay: góc vặn cả hình quanh tâm (bỏ trống thì không vặn).
const H = {
  t: ten("t", [12, 3], [12, 21], [[9, 6], [15, 6]], { them: 11, xoe: true }), p: ten("p", [21, 12], [3, 12], [[18, 9], [18, 15]], { them: 11, xoe: true }),
  d: ten("d", [12, 21], [12, 3], [[15, 18], [9, 18]], { them: 11, xoe: true }), l: ten("l", [3, 12], [21, 12], [[6, 15], [6, 9]], { them: 11, xoe: true }),
};
// Hình gốc hiện lại sớm 3 ms trước khi hết lượt, để khung cuối không còn nét động chồng lên.
export const cang = (T, { tren, phai, duoi, trai }, { x, y, xoay }) => {
  const dur = T - 3;
  const U = xoay ? { up: "ca" } : {}, { dt: _, ...dMui } = H.d.di(dur, { ...duoi, ...U, tx: x }), { lt: __, ...lMui } = H.l.di(dur, { ...trai, ...U, ty: y });
  return spec(T, { ...NGHI(dur), ...(xoay ? { ca: { o: "12 12", r: xoay } } : {}), ...H.t.di(dur, { ...tren, duoi: tuyen(duoi.mui, -1), ...U, tx: x }), ...H.p.di(dur, { ...phai, duoi: tuyen(trai.mui, -1), ...U, ty: y }), ...dMui, ...lMui }, { tron: true });
};
// Thân và ngạnh tách lớp vì bản gốc tô hai màu khác nhau: nét đầu của net() là thân.
const nua = (k, c) => H[k].net(c).split(/(?=<path)/), than = (c) => nua("t", c)[0] + nua("p", c)[0], ngon = (c) => Object.keys(H).map((k) => nua(k, c).slice(1).join("")).join("");
const MUI = "M9 6 12 3 15 6M9 18 12 21 15 18M6 15 3 12 6 9M18 15 21 12 18 9";
const MUI_TO = "M15 7c-.256 0-.512-.0973-.7067-.2933l-2.2933-2.2933-2.2933 2.2933c-.3907.3907-1.024.3907-1.4147 0s-.3907-1.024 0-1.4147l3-3c.3907-.3907 1.024-.3907 1.4147 0l3 3c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933ZM12 22c-.256 0-.512-.0973-.7067-.2933l-3-3c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l2.2933 2.2933 2.2933-2.2933c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-3 3c-.1947.1947-.4507.2933-.7067.2933ZM6 16c-.256 0-.512-.0973-.7067-.2933l-3-3c-.3907-.3907-.3907-1.024 0-1.4147l3-3c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147l-2.2933 2.2933 2.2933 2.2933c.3907.3907.3907 1.024 0 1.4147-.1947.1947-.4507.2933-.7067.2933ZM18 16c-.256 0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024 0-1.4147l2.2933-2.2933-2.2933-2.2933c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3 3c.3907.3907.3907 1.024 0 1.4147l-3 3c-.1947.1947-.4507.2933-.7067.2933Z";
const CHEO = "M21 11H13V3H11V11H3V13H11V21H13V13H21V11Z";
export default {
  y: "Như căng một tấm vải chùng: bốn mũi chùng vào, rồi bị giật lần lượt lên, sang phải, xuống, sang trái, mỗi cú lôi chỗ giao nhau và mũi đối diện chạy theo, cuối cùng bốn phía cùng căng cứng rồi buông ra nảy về",
  spec: cang(1040, {
    tren: { mui: "150S -1, 175L -1, 305S 1.8, 405L 1.8, 530S -1.6, 590L -1.6, 690S 1.8, 725L 1.8, 885S -.35, 995G 0", xoe: "150S -13, 175L -13, 305S -12, 405G 0, 725L 0, 885S 5, 995G 0" },
    phai: { mui: "150S -1, 285L -1, 415S 1.8, 520L 1.8, 645S -1, 725S 1.8, 750L 1.8, 890S -.35, 1000G 0", xoe: "150S -13, 285L -13, 415S -12, 520G 0, 750L 0, 890S 5, 1000G 0" },
    duoi: { mui: "150S -.5, 175L -.5, 305S -3, 400L -3, 530S 1.8, 730L 1.8, 895S -.35, 1005G 0", xoe: "150S -13, 400L -13, 530S -12, 640G 0, 730L 0, 895S 5, 1005G 0" },
    trai: { mui: "150S -.5, 285L -.5, 415S -3, 515L -3, 645S 1.8, 735L 1.8, 900S -.35, 1010G 0", xoe: "150S -13, 515L -13, 645S -12, 735G 0, 900S 5, 1010G 0" },
  }, { x: "150S -.5, 285L -.5, 415S 2.4, 515L 2.4, 645S -1.6, 760S 0, 1010L 0", y: "150S .5, 175L .5, 305S -2.4, 400L -2.4, 530S 1.6, 690S 0, 1010L 0" }),
  ve: {
    outline: net("yen", "M12 3V21M3 12H21", 2) + net("yen", MUI) + than(2) + ngon(1),
    "outline-duo": net("yen", "M12 3V21M3 12H21") + net("yen", MUI) + than(1) + ngon(1),
    fill: mang("yen", CHEO, 2) + mang("yen", MUI_TO) + than(2) + ngon(1),
    "fill-duo": mo(0.4, mang("yen", CHEO, 2), than(2)) + mang("yen", MUI_TO) + ngon(1),
  },
};
