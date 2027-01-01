import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Gốc của caret nhỏ đi thành cặp (expand, reduce, maximize). NHO là ba góc ở hướng xuống; hinhNho(H) xoay ra hướng cần.
// cap(D, [[ten, H, cung, { sau, mui, xoe }, quang], ...]): mỗi tam giác một tên, một bộ dời (ở trục màn hình) và độ bẹp theo trục mũi của nó.
// veCap([[ten, H, path, mau], ...]): mau 2 là tam giác phụ (màu 2, mờ ở Fill Duo).
export const NHO = [[8.8693, 15.0014], [15.1307, 15.0014], [12, 19.625]], hinhNho = (H) => hinhTam(H, NHO, 0.6667);
export const cap = (D, ds) => spec(D, Object.assign({}, ...ds.map(([ten, H, cung, bep, quang]) => tamGiac(D, hinhNho(H), ten, cung, bepMui(Object.fromEntries(Object.entries(bep).map(([k, s]) => [k, hamMoc(s, D)]))), quang))), { tron: true });
export const veCap = (ds) => { const v = ds.map(([ten, H, P, c]) => veTam(P, ten, { T: hinhNho(H), c, mo: c === 2 })); return Object.fromEntries(["outline", "outline-duo", "fill", "fill-duo"].map((s) => [s, v.map((k) => k[s]).join("")])); };
export const TRAI = {
  net: "M4.0013 11.448 8.6253 8.3173C9.068 8.0173 9.6653 8.3347 9.6653 8.8693V15.1307C9.6653 15.6653 9.068 15.9827 8.6253 15.6827L4.0013 12.552C3.6107 12.288 3.6107 11.712 4.0013 11.448Z",
  to: "M9.7813 7.3973c-.5467-.2893-1.2013-.2547-1.716.092l-4.6253 3.1307c-.4587.3107-.7307.8267-.7307 1.38s.272 1.0693.7307 1.38l4.6267 3.1307c.2813.1907.6067.2867.9333.2867.2667 0 .5347-.0653.7813-.1947.5467-.2893.8853-.8547.8853-1.472V8.8693c0-.6173-.3387-1.1827-.8853-1.472Z",
}, PHAI = {
  net: "M19.9987 11.448 15.3747 8.3173C14.932 8.0173 14.3347 8.3347 14.3347 8.8693V15.1307C14.3347 15.6653 14.932 15.9827 15.3747 15.6827L19.9987 12.552C20.3893 12.288 20.3893 11.712 19.9987 11.448Z",
  to: "M20.56 10.62l-4.6267-3.132c-.5107-.3467-1.168-.3813-1.7147-.092s-.8853.8547-.8853 1.472v6.2613c0 .6173.3387 1.1827.8853 1.472.2467.1307.5147.1947.7813.1947.3267 0 .652-.096.9347-.2867l4.6253-3.132c.4587-.3107.7307-.8267.7307-1.38s-.272-1.0693-.7307-1.38Z",
};
export default {
  y: "Hai tam giác tựa lưng vào nhau gồng đẩy, cả cặp bập bênh sang phải rồi sang trái bất phân thắng bại, rồi bật văng nhau ra hai phía",
  spec: cap(900, [
    ["a", 90, { o: "12 12", r: "130L 0, 255S 5, 375S -5, 500G 0", tx: "140S .9, 255S 2, 375S -.1, 410S .6, 545O -2.3, 590L -2.3, 750S .4, 870G 0" }, { sau: "120L 0, 230S .6, 400L .8, 470S -.5, 610G 0", xoe: "120L 0, 230S .2, 400L .25, 470S -.2, 610G 0" }, [119, 611]],
    ["b", 270, { o: "12 12", r: "130L 0, 255S 5, 375S -5, 500G 0", tx: "140S -.9, 255S .2, 375S -1.9, 410S -1.2, 565O 2.3, 610L 2.3, 770S -.4, 885G 0" }, { sau: "120L 0, 230S .6, 400L .8, 480S -.5, 620G 0", xoe: "120L 0, 230S .2, 400L .25, 480S -.2, 620G 0" }, [119, 621]],
  ]),
  ve: veCap([["b", 270, PHAI, 2], ["a", 90, TRAI, 1]]),
};
