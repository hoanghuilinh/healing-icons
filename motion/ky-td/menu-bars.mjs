import { banBi } from "../ky/menu-bars.mjs";
const hang = (t) => { const k = (n) => n + t; return {
  than: `${t}L 0, ${k(100)}S .6, ${k(275)}S -2.2, ${k(375)}L -2.2, ${k(563)}F 1.5, ${k(685)}S -.5, ${k(850)}S 0`,
  dau: `${t}L 0, ${k(100)}S .8, ${k(275)}S -5.6, ${k(335)}L -5.6, ${k(375)}S -4, ${k(563)}F 1.5, ${k(675)}S -.4, ${k(840)}S 0`,
  bi: `${t}L 0, ${k(112)}S 1.5, ${k(300)}S -7.5, ${k(375)}L -7.5, ${k(563)}F 1.7, ${k(650)}O 4.7, ${k(675)}L 4.7, ${k(880)}S 0`,
}; };
const { spec, ve } = banBi(1040, [hang(0), hang(80), hang(35)]);
export default {
  y: "Ba máy bắn bi: thanh dài lùi hẳn người rồi rụt lại hút viên bi lăn sâu vào trong, khựng lấy hơi, rồi cả thanh phóng ra thúc viên bi bay vọt khỏi khung, hàng giữa quay ngược chiều bắn sau một nhịp, bi lăn về chỗ",
  spec, ve,
};
