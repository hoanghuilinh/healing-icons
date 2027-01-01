import { spec } from "./_td.mjs";
import { TRAI, PHAI, TO, haiMuiTen, veHai, tre } from "../ky/arrows-expand-x.mjs";
const DUR = 1100, cong = ({ p, H }) => ({ p, H: { ...H, khuc: 4, toi: 10.1 } }), A = cong(TRAI), B = cong(PHAI);
const REM = (k) => ({
  mui: "150S -2.8, @166.67L -2.8, @266.67F 3.6, @333.33O 4.7, @466.67L 4.7, @800S -.7, 1030S 0",
  duoi: "150S -.9, @183.33L -.9, @300F 5, @366.67O 6.2, @483.33S 5.2, @800S -.9, 1030S 0",
  cup: "150S -6, @166.67L -6, @266.67F 13, @366.67O -10, @500S -4, @800S 4, 1030S 0",
  uon: `@266.67L 0, @366.67S ${26 * k}, @483.33S ${-23 * k}, @600S ${13 * k}, @716.67S 0`,
});
export default {
  y: "Hai tấm rèm khép sát nhau, bị giật phăng văng ra ngoài khung hai bên, mép rèm vuốt theo dồn lại, vải phần phật đuôi quật lên quật xuống như gió lùa qua cửa sổ vừa mở, lặng dần rồi buông về chỗ",
  spec: spec(DUR, haiMuiTen(DUR, A, B, tre(REM(1), 0), tre(REM(-1), 33.33)), { tron: true }),
  ve: veHai(A, B, TO),
};
