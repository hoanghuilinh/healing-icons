import { soiDay, XE } from "../ky/u-turn-to-left.mjs";
export default {
  y: "Ô tô quay đầu: xe lùi lại thò đuôi dài ra, rồi rồ ga ôm cua thật rộng, lưng cua văng hẳn ra ngoài vì ly tâm, đuôi xe chạy vòng hết đường cua, xe lao vọt sang trái rồi phanh cháy lốp, đầu dúi sâu xuống, rồi ngóc lên và lăn lùi về chỗ",
  ...soiDay(960, XE, {
    mui: "135S -1.5, 165L -1.5, 340G 4.5, 405O 5.1, 480L 5.1, 710S -.3, 860S 0", duoi: "135S -2.4, 165L -2.4, 400G 8.8, 460L 8.8, 820S -.4, 930S 0",
    be: "165L 0, 300S 3.3, 450S -.6, 640S 0", dui: "265L 0, 420S 1.8, 485L 1.8, 650S -.5, 820S 0", cup: "165L 0, 300S 12, 435S -12, 490L -12, 690S 3, 840S 0",
  }, [0.4, 1, 0.6, 0.5, 0.3]),
};
