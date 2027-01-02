import goc, { CAC } from "../ky/two-arrows-left.mjs";
import { capTen } from "../ky/two-arrows-down.mjs";
export default {
  y: "Chạy tiếp sức: mũi dưới lùi lấy đà rồi cụp cánh chạy nước rút tới, mũi trên khom người chạy đà chờ sẵn, mũi dưới vươn cánh trong vỗ vào cánh mũi trên, mũi trên nhận lệnh phóng vút ra ngoài khung, mũi dưới hết phần mình đứng sững rồi thong thả lùi về",
  spec: capTen(1000, CAC, {
    n: { mui: "120S -2, 135L -2, 320G 4.9, 375S 5.2, 450L 5.2, 770S -.5, 910S 0", duoi: "120S -1.4, 150L -1.4, 345G 4.6, 400S 5.2, 450L 5.2, 780S -.5, 920S 0", cup: "120S 0, 215S 18, 285L 18, 375S 6, 500S 0", tay: "120S 0, 215S 18, 310L 18, 378S 9, 440L 9, 550S 0" },
    d: { mui: "170S -1, 365S 1, 505G 5.3, 570O 5.9, 645L 5.9, 850S -.5, 950S 0", duoi: "170S -.4, 375S 1.2, 545G 8, 605O 8.9, 655L 8.9, 870S -.6, 960S 0", cup: "190S 17, 370L 17, 460S 20, 600S -7, 820S 0" },
  }),
  ve: goc.ve,
};
