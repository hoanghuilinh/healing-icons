import { H } from "../ky/position-left.mjs";
import { datO, roi } from "../ky/position-bottom.mjs";
export default {
  y: "Lính gác ngủ gật: tấm đứng tựa mép trái gật gù một cái, rồi gục hẳn sang phải, đầu cụng hất chấm trên văng khỏi nóc, giật mình bật dậy ngửa phắt văng ra ngoài mép trái, lưng bẹp lại, chấm lăn về, rồi lạch bạch trở vào đứng nghiêm",
  ...datO(1080, H, {
    o: { o: "7.3333 20.6667", r: `130S 6, 195S 3, 410S 25, 445L 25, ${roi(445, 25, 618, -5.5)}, 660L -5.5, 815S 1.6, 940S 0`, tx: `195L 0, 410S 2, 445L 2, ${roi(445, 2, 618, -3.9)}, 668L -3.9, 820S .6, 950S 0` },
    dang: { r: "608L 0, 644O 1.5, 668L 1.5, 805S -.4, 920S 0", t: "608L 0, 644O -.9, 668L -.9, 805S 0", b: "608L 0, 644O -.9, 668L -.9, 805S 0" },
  }),
};
