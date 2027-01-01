import { spec } from "./_dung.mjs";
import { bepMui, hamMoc, hinhTam, tamGiac, veTam } from "./caret-down.mjs";
// Gốc của cặp caret nhỏ quay mũi vào nhau (reduce-x, reduce-y). trong(H): tam giác ở phía đối diện hướng chỉ, mũi cách tâm icon.
// capTrong(D, [[ten, H, cung, { sau, mui, xoe }, quang], ...], them): như `cap` của caret-expand-x; them: { root: {...} } để cả cặp cùng dời, lắc.
// veTrong([[ten, H, path, mau], ...]): mau 2 là tam giác phụ.
export const trong = (H) => hinhTam(H, [[8.8693, 5.0014], [15.1307, 5.0014], [12, 9.625]], 0.6667);
export const capTrong = (D, ds, them = {}) => spec(D, Object.assign({}, them, ...ds.map(([ten, H, cung, bep, quang]) => tamGiac(D, trong(H), ten, cung, bepMui(Object.fromEntries(Object.entries(bep).map(([k, s]) => [k, hamMoc(s, D)]))), quang))), { tron: true });
export const veTrong = (ds) => { const v = ds.map(([ten, H, P, c]) => veTam(P, ten, { T: trong(H), c, mo: c === 2 })); return Object.fromEntries(["outline", "outline-duo", "fill", "fill-duo"].map((s) => [s, v.map((k) => k[s]).join("")])); };
const P = {
  TRAI: { net: "m9.9987 12.552-4.624 3.1307c-.4427.3-1.04-.0173-1.04-.552V8.8693c0-.5347.5973-.852 1.04-.552l4.624 3.1307c.3907.264.3907.84 0 1.104Z", to: "m10.56 10.62-4.6267-3.1307c-.5107-.3467-1.168-.3813-1.7147-.092s-.8853.8547-.8853 1.472v6.2613c0 .6173.3387 1.1827.8853 1.472.2467.1307.5147.1947.7813.1947.3267 0 .652-.096.9347-.2867l4.6253-3.1307h0c.4587-.3107.7307-.8267.7307-1.38s-.272-1.0693-.7307-1.38Z" },
  PHAI: { net: "m14.0013 12.552 4.624 3.1307c.4427.3 1.04-.0173 1.04-.552V8.8693c0-.5347-.5973-.852-1.04-.552l-4.624 3.1307c-.3907.264-.3907.84 0 1.104Z", to: "M19.7813 7.3973c-.5453-.2893-1.2013-.2547-1.716.092l-4.6253 3.132c-.4587.3107-.7307.8267-.7307 1.38s.272 1.0693.7307 1.38h0s4.6267 3.132 4.6267 3.132c.2813.1907.6067.2867.9333.2867.2667 0 .5347-.0653.7813-.1947.5467-.2893.8853-.8547.8853-1.472V8.8693c0-.6173-.3387-1.1827-.8853-1.472Z" },
};
const doi = (m) => m.replace(/(\s)(-?)([\d.]+)\s*(?=,|$)/g, (_, c, d, v) => `${c}${d || +v === 0 ? "" : "-" }${v}`);
/** Kẹp quả hạch: hai hàm quay quanh chốt ở dưới (12, 22). r âm là há, mo (nếu có) là quãng dạt thêm ra ngoài của mỗi hàm. bep chung cho hai hàm. */
export const kep = (D, r, bep, quang, mo = "") => capTrong(D, [
  ["b", 90, { o: "12 22", r: doi(r), ...(mo && { tx: mo }) }, bep, quang],
  ["a", 270, { o: "12 22", r, ...(mo && { tx: doi(mo) }) }, bep, quang],
]);
export default {
  y: "Như cái kẹp quả hạch: hai hàm há ra quanh chốt ở dưới, kẹp vào thì vướng hạt cứng, gồng bóp tới dồn cả thân, hạt vỡ cái rắc thì hai mũi sập vào nhau rồi bật hé ra",
  spec: kep(900, "165S -10.5, 190L -10.5, 285F -7, 405L -6.2, 470S .4, 495L .4, 640S -5, 800S .35, 885G 0",
    { sau: "280L 0, 330O .4, 405L .6, 475S -.3, 600G 0", xoe: "280L 0, 330O .15, 405L .35, 475S -.15, 600G 0", mui: "280L 0, 325O .15, 405L .15, 465S 0" }, [279, 601], "165S .8, 190L .8, 285S .4, 405L .4, 470S 0"),
  ve: veTrong([["b", 90, P.PHAI, 2], ["a", 270, P.TRAI, 1]]),
};
