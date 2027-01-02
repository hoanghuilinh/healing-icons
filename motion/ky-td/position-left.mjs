import { H } from "../ky/position-left.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Lính gác ngủ gật: tấm đứng tựa mép trái gật gù một cái, rồi gục hẳn sang phải, đầu cụng hất chấm trên văng khỏi nóc, giật mình bật dậy ngửa phắt văng ra ngoài mép trái, lưng bẹp lại, chấm lăn về, rồi lạch bạch trở vào đứng nghiêm",
  ...datO(1080, H, {
    o: { o: "7.3333 20.6667", r: `130S 6, 195S 3, 410S 22, 440L 22, ${roi(440, 22, 625, -5.5)}, 668L -5.5, 815S 1.6, 940S 0`, tx: `195L 0, 410S 2.6, 440L 2.6, ${roi(440, 2.6, 625, -3.9)}, 675L -3.9, 820S .6, 950S 0`, ty: "195L 0, 410S -.9, 440L -.9, 625S 0" },
    dang: { r: "616L 0, 652O 1.5, 678L 1.5, 805S -.4, 920S 0", t: "616L 0, 652O -.9, 678L -.9, 805S 0", b: "616L 0, 652O -.9, 678L -.9, 805S 0" },
  }),
};
