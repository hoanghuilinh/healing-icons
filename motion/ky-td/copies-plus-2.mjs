import { spec } from "./_td.mjs";
import goc, { dem } from "../ky/copies-plus-2.mjs";
export default {
  y: "Máy đếm tiền chạy quá tay: dấu cộng giã xuống hai nhịp, mỗi nhịp một vạch mới từ trên trời rơi vào chồng, vạch dưới chui tọt vào hộp, nuốt xong hộp no căng phình ngang, lạch bạch lắc bụng sang trái sang phải rồi xẹp về",
  spec: spec(1000, {
    ...dem(1000, [[205, 325], [420, 540]], -4),
    hop: { o: "12 20.3333", sy: "285L 1, 335O .88, 415G 1, 500L 1, 560O .8, 650S 1.01, 740L 1.01, 880S 1", sx: "500L 1, 560O 1.05, 650S 1.14, 740L 1.12, 880S 1", r: "560L 0, 650S -5.5, 750S 5.5, 850S -1.5, 930S 0" },
    cong: { o: "17 23", ty: "130S -2, 205F 0, 290L 0, 365S -1.9, 420F 0, 560L 0, 650S -.4, 750S .4, 880S 0", sy: "130S 1.06, 205L 1, 225O .78, 300G 1, 365S 1.04, 420L 1, 440O .78, 530G 1", sx: "205L 1, 225O 1.08, 300G 1, 420L 1, 440O 1.08, 530G 1", tx: "560L 0, 650S .5, 750S .8, 880S 0", r: "560L 0, 650S -5.5, 750S 5.5, 850S -1.5, 930S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
