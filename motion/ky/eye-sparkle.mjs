import { spec, net, mang, den } from "./_dung.mjs";
import MAT from "./eye.mjs";
// Hai mí dùng nguyên của eye.mjs (cùng hình mắt), chỉ thay con ngươi bằng đốm sáng và mép ngoài của hai bản tô.
const DOM = "m11.589 8.406-1.515-.51-.505-1.526c-.164-.493-.975-.493-1.139 0l-.505 1.526-1.515.51c-.245.081-.41.313-.41.573s.165.491.41.573l1.515.51.505 1.525a.601.601 0 0 0 1.14 0l.505-1.526 1.515-.51a.605.605 0 0 0-.001-1.146";
const DOMT = "m11.98 8.286-1.713-.553-.553-1.713a.75.75 0 0 0-1.428 0l-.553 1.713-1.714.553a.75.75 0 0 0 0 1.428l1.714.553.553 1.714a.75.75 0 0 0 1.428 0l.553-1.714 1.713-.553a.75.75 0 0 0 0-1.428";
const NGUOI = "M9 11.75C10.5188 11.75 11.75 10.5188 11.75 9C11.75 7.48122 10.5188 6.25 9 6.25C7.48122 6.25 6.25 7.48122 6.25 9C6.25 10.5188 7.48122 11.75 9 11.75Z", NGUOIT = "M9 12C10.6568 12 12 10.657 12 9C12 7.343 10.6568 6 9 6C7.3432 6 6 7.343 6 9C6 10.657 7.3432 12 9 12Z";
const TREN = ["M.9973 9C.9974 8.4907 1.129 7.9814 1.3922 7.5171C2.4532 5.6436 4.8526 3 9 3C13.1476 3 15.547 5.6436 16.6085 7.5171C16.8715 7.9814 17.0026 8.4909 17.0027 9", "M.9974 9C.9973 8.4909 1.1284 7.9817 1.3906 7.5176C2.2031 6.0835 4.5703 2.75 9 2.75C13.4297 2.75 15.7969 6.0834 16.6084 7.517C16.8716 7.9817 17.0027 8.4909 17.0026 9"];
const DUOI = ["M.9973 9C.9974 9.5093 1.1287 10.0186 1.3917 10.4829C2.4532 12.3564 4.8526 15 9 15C13.1476 15 15.547 12.3564 16.608 10.4829C16.8712 10.0188 17.0026 9.5093 17.0027 9", "M.9974 9C.9975 9.5093 1.1289 10.0186 1.3916 10.4829C2.2041 11.9165 4.5713 15.25 9 15.25C13.4287 15.25 15.7959 11.9165 16.6094 10.4824C16.8716 10.0183 17.0027 9.5091 17.0026 9"];
const thay = (s, ...cap) => cap.reduce((x, [a, b]) => { if (!x.includes(a)) throw Error("eye.mjs đã đổi, sửa lại eye-sparkle"); return x.replaceAll(a, b); }, s);
const DUR = MAT.spec.dur, { mat: _, ...MI } = MAT.spec.parts, { ve } = MAT;
export default {
  y: "Mí trên sụp xuống gặp mí dưới, đốm sáng trong mắt thu nhỏ và chìm theo mí, mắt bật mở to thì đốm bùng lên xoay một phần tư vòng rồi dịu lại",
  spec: { ...MAT.spec, parts: { ...MI, ...spec(DUR, {
    dom: { o: "9 9", deu: 90, s: "110O 1.06, 150G 1.06, 270G .5, 405L .5, 575S 1.13, 605G 1.13, 730G .95, 810G 1", r: "150G 0, 270G -20, 405L -20, 600S 96, 730G 89, 810G 90", ty: "110O -.4, 150G -.4, 270G 1.8, 400L 1.8, 545G -.3, 740G 0" },
  }).parts } },
  ve: {
    outline: thay(ve.outline, [net("mat", NGUOI, 2), mang("dom", DOM, 2)]),
    "outline-duo": thay(ve["outline-duo"], [den("mat", NGUOI), ""], [net("mat", NGUOI), mang("dom", DOM)]),
    fill: thay(ve.fill, [TREN[0], TREN[1]], [DUOI[0], DUOI[1]], [den("mat", NGUOIT), den("dom", DOMT)]),
    "fill-duo": thay(ve["fill-duo"], [TREN[0], TREN[1]], [DUOI[0], DUOI[1]], [mang("mat", NGUOIT), mang("dom", DOMT)]),
  },
};
