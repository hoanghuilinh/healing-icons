import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { congQuay, VE } from "../ky/grid-plus-2.mjs";
// Hai cộng chéo nhau làm y hệt nhau, ngược hướng: a với c ra trước, rơi về đá b với d.
const A = { tx: "4S .6, 5L .6, 12O -5.8, 13L -5.8, 21F 1.6, 28S -2.3, 32L -2.3, 42S .2, 50S 0", ty: "21L 0, 28S .5, 32L .5, 42S 0", r: "5L 0, 21S -186, 27S -180, 30L -180, 38S -167, 47S -180" };
const B = { tx: "5L 0, 11S 2.3, 15L 2.3, 20S 0, 21L 0, 29S 5.7, 30L 5.7, 39F -.5, 47S 0", ty: "5L 0, 11S .5, 13L .5, 18S 0", r: "21L 0, 39S 188, 46S 180" };
const nguoc = ({ r, tx, ty }) => ({ r, tx: nhan(-1, tx), ty: nhan(-1, ty) });
export default {
  y: "Đá phi thân: hai cộng chéo nhau bật ra ngoài hai bên lộn nửa vòng, lao về đá hai cộng kia, kẻ bị đá văng khỏi khung quay tít ngược chiều rồi lộn trở về, kẻ vừa đá dội lùi nhìn theo",
  spec: congQuay(1000, { a: A, c: nguoc(A), b: B, d: nguoc(B) }), ve: VE,
};
