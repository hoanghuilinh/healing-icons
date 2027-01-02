import { dungDua, veDua } from "../ky/split.mjs";
const B = dungDua(1050, {
  mo: "9F -5.6667, 25L -5.6667, 32O 3, 37L 3, 47S -.9, 57S 0", xa: "9F -2, 14S -4.4, 17L -4.4, 23F 4.6, 26L 4.6, 33O 1, 38L 1, 50S -.4, 58S 0", ngua: "25L 0, 32O 30, 37L 30, 47S -6, 57S 0",
  sai: 0.5, root: { o: "2.3333 12", tx: "9F 0, 14S -1.5, 17L -1.5, 23F .9, 28L .9, 42S 0" },
});
export default {
  y: "Hai nhánh chập thành một mũi tên, co rụt lại rồi lao vút ra khỏi khung, khựng lại giữa chừng thì tét làm đôi, hai nửa quật cong ra hai phía như bóc vỏ chuối, rồi khép về chỗ",
  spec: B.spec, ve: veDua(B.nac),
};
