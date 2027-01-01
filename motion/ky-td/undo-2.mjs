import { cuonBang } from "../ky/undo-2.mjs";
import { quayVot } from "../ky/subscription.mjs";
export default {
  y: "Tua ngược cuộn băng: đầu băng bị kéo tới trước làm cả vòng nới phình ra khỏi khung, rồi băng bị hút quay vù ngược trọn một vòng, vừa quay vừa siết nhỏ lại, đuôi cuốn xoắn sâu vào ruột, khựng lại thì bung phồng ra thành vòng",
  ...cuonBang(1000, {
    r: `155S 34, 180L 34, ${quayVot(180, 34, 660, -368, 0.18, 0.34)}, 790S -357, 920S -360`, bop: "155S -2.3, 185L -2.3, 360S 1.3, 600L 1.3, 740S -.9, 900S 0", xoan: "155S -1.2, 190L -1.2, 410S 5.5, 590L 5.5, 770S -.8, 900S 0", dai: "155S -24, 190L -24, 410S 32, 590L 32, 770S -10, 900S 0", lac: "185L 0, 340S 9, 540L 9, 670O -10, 840S 0",
  }, [0.7, 10, 0.4]),
};
