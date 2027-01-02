import { banBi } from "../ky/menu-bars.mjs";
const hang = (t) => { const k = (n) => n + t; return {
  than: `${t}L 0, ${k(120)}S .6, ${k(320)}S -2.2, ${k(440)}L -2.2, ${k(628)}F 1.6, ${k(735)}S -.5, ${k(865)}S 0`,
  dau: `${t}L 0, ${k(120)}S .8, ${k(320)}S -5.8, ${k(400)}L -5.8, ${k(440)}S -4.2, ${k(628)}F 1.4, ${k(725)}S -.4, ${k(855)}S 0`,
  bi: `${t}L 0, ${k(135)}S 1.5, ${k(350)}S -7.7, ${k(440)}L -7.7, ${k(628)}F 1.7, ${k(715)}O 4.7, ${k(735)}L 4.7, ${k(885)}S 0`,
}; };
const { spec, ve } = banBi(1060, [hang(0), hang(120), hang(50)]);
export default {
  y: "Ba máy bắn bi: thanh dài lùi hẳn người rồi rụt lại hút viên bi lăn sâu vào trong, khựng lấy hơi, rồi cả thanh phóng ra thúc viên bi bay vọt khỏi khung, hàng giữa quay ngược chiều bắn sau một nhịp, bi lăn về chỗ",
  spec, ve,
};
