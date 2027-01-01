import { baCot, veCot } from "./priority-high-2.mjs";
export default {
  y: "Mức thấp: hai cột rỗng nhón lên rồi xì hơi xẹp xuống từ cao tới thấp, dập xuống đất làm cột đặc nhỏ nhất nảy tưng lên một mình, rồi hai cột rỗng từ từ đứng dậy",
  spec: baCot(940, [
    "375L 0, 430O 1, 540G -.5, 570L -.5, 665F 0, 715O 1, 830G 0",
    "120O -1, 210L -1, 400F 4, 545L 4, 760G -.4, 880G 0",
    "120O -.9, 150L -.9, 370F 9, 560L 9, 800G -.5, 905G 0",
  ], ["415L 0, 540O -3.4, 575L -3.4, 665F 0"]),
  ve: veCot(1),
};
