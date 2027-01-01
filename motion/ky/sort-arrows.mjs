import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// ===== sort-arrows: hai tam giác ở hai đầu một lò xo vô hình. Ba góc bo viết cho hướng xuống (tam giác dưới), tam giác trên là hình xoay 180 độ. =====
const BO = [[7.8233, 15.668], [16.1767, 15.668], [12, 20.3333]], hinh = (H) => hinhTam(H, BO, 0.6667);
/** a: tam giác trên, b: tam giác dưới; mỗi cái [kênh dời, { sau, mui, xoe }, quãng bẹp]. Gốc nghiêng mặc định là giữa đáy của chính nó. */
export const loXo = (dur, { a, b }) => spec(dur, Object.assign({}, ...[["a", 180, "12 9", a], ["b", 0, "12 15", b]].map(([t, H, o, [cung, bep, quang]]) => tamGiac(dur, hinh(H), t, { o, ...cung }, bepMui(Object.fromEntries(Object.entries(bep).map(([k, s]) => [k, hamMoc(s, dur)]))), quang))), { tron: true });
const TREN = {
  net: "M11.5027 3.2213 7.3267 7.888C6.9427 8.3173 7.2467 8.9987 7.824 8.9987H16.1747C16.7507 8.9987 17.056 8.3173 16.672 7.888L12.496 3.2213C12.2307 2.9253 11.768 2.9253 11.5027 3.2213Z",
  to: "M13.2427 2.5547C12.6093 1.8494 11.3907 1.8494 10.7587 2.5547L6.584 7.2214C6.1387 7.7187 6.032 8.404 6.3027 9.0134 6.5747 9.6227 7.1587 10.0013 7.8253 10.0013H16.1773C16.844 10.0013 17.428 9.6227 17.7 9.0134 17.9707 8.404 17.864 7.7187 17.4187 7.2227L13.244 2.556Z",
}, DUOI = {
  net: "M11.5027 20.7787 7.3267 16.112C6.9427 15.6827 7.2467 15.0013 7.824 15.0013H16.1747C16.7507 15.0013 17.056 15.6827 16.672 16.112L12.496 20.7787C12.2307 21.0747 11.768 21.0747 11.5027 20.7787Z",
  to: "M16.176 14H7.824C7.1573 14 6.5733 14.3787 6.3013 14.988 6.0307 15.5973 6.1373 16.2827 6.5827 16.7787L10.7573 21.4453C11.0733 21.7987 11.5267 22.0013 12 22.0013 12.4733 22.0013 12.9253 21.8 13.2427 21.4453L17.4173 16.78C17.8627 16.2827 17.9693 15.5973 17.6987 14.988 17.4267 14.3787 16.8427 14 16.176 14Z",
};
const A = veTam(TREN, "a", { T: hinh(180) }), B = veTam(DUOI, "b", { T: hinh(0), c: 2, mo: false });
export const VE = Object.fromEntries(Object.keys(A).map((s) => [s, A[s] + B[s]]));
export default {
  y: "Hai tam giác buộc vào hai đầu một lò xo vô hình: cái trên thụp xuống rồi giật vọt lên, cái dưới bị lôi lên theo trễ một nhịp, rồi sức nặng của nó rơi ghì xuống đáy lôi cái trên tụt về, lò xo co lại",
  spec: loXo(900, {
    a: [{ ty: "133.333S 1.8, 166.667L 1.8, 300O -1.4, 383.333L -1.4, 566.667S 2, 616.667L 2, 766.667S -.3, 866.667S 0", r: "166.667L 0, 300S 4, 400L 4, 566.667S -3, 750S 0" }, { mui: "133.333S .5, 166.667L .5, 250S -.15, 350L -.15, 433.333S 0", sau: "400L 0, 500S -.7, 616.667S .2, 733.333S 0" }, [1, 735]],
    b: [{ ty: "133.333S .3, 200L .3, 366.667O -2.3, 400L -2.3, 533.333F 1.7, 616.667L 1.7, 783.333S -.3, 883.333S 0", r: "200L 0, 350S -6, 400L -6, 533.333S 4, 750S 0" }, { sau: "200L 0, 283.333S -.7, 383.333S .2, 516.667S 0, 566.667O .55, 750S 0", xoe: "516.667L 0, 566.667O .5, 750S 0", mui: "516.667L 0, 566.667O .35, 750S 0" }, [199, 755]],
  }),
  ve: VE,
};
