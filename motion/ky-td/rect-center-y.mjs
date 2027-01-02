import { veBot } from "../ky/rect-center-y.mjs";
export default {
  y: "Vê bột giữa hai lòng bàn tay: hai vạch áp sát vào ô, nhích ngược lấy đà, rồi vạch trên đẩy vút sang phải, vạch dưới kéo vút sang trái, ô bị vê lăn nửa vòng, góc ô đội hai tay hé ra khép vào hai lần, tay buông ra và lùi về chỗ",
  ...veBot(1000, { ep: "125S 1, 590L 1, 740S -.35, 890S 0", tay: "160S -1.9, 185L -1.9, 540S 5.9, 610L 5.9, 820S -.35, 950S 0", lan: "160S -22, 185L -22, 540S 187, 635S 179, 720S 180" }),
};
