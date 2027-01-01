import { spec } from "./_td.mjs";
import goc, { TREN, DUOI } from "../ky/arrows-expand-y.mjs";
import { haiMuiTen } from "../ky/arrows-expand-x.mjs";
import { thanNoi, veNoi } from "../ky/arrows-filter.mjs";
const DUR = 1150;
export default {
  y: "Hai con chạy khoá kéo cài khít ở giữa: con trên kéo rẹt một mạch ra ngoài khung, con dưới vừa chạy được một đoạn thì kẹt, lắc qua lắc lại giằng cho gỡ, rồi bung tuột ra làm con trên giật nảy theo, xong cả hai về chỗ",
  spec: spec(DUR, thanNoi(haiMuiTen(DUR, TREN, DUOI, {
    mui: "133.33S -3.6, 150L -3.6, 250F 3.4, 316.67O 4.7, 400L 4.7, 600S 2.2, 616.67L 2.2, 700O 3.6, 966.67S -.5, 1100S 0",
    duoi: "133.33S -.85, 266.67L -.85, 383.33G 1.6, 600S 1, 633.33L 1, 716.67O 1.8, 966.67S -.5, 1100S 0", cup: "133.33S -6, 150L -6, 250F 13, 333.33O -10, 500S 0, 633.33L 0, 716.67O -7, 950S 0",
  }, {
    mui: "133.33S -3.2, 216.67L -3.2, 300F -1.2, 350O -1.5, 416.67S -1.1, 483.33S -1.5, 550S -2.4, 566.67L -2.4, 650F 3.4, 716.67O 4.7, 783.33L 4.7, 1000S -.5, 1116.67S 0",
    duoi: "133.33S -.85, 650L -.85, 766.67G 1.6, 1000S -.4, 1116.67S 0", nghieng: "283.33L 0, 350S 11, 416.67S -11, 483.33S 9, 550S 0", cup: "133.33S -6, 216.67L -6, 300F 4, 550S -8, 566.67L -8, 650F 13, 733.33O -10, 933.33S 0",
  }), ["a", "b"], 14), { tron: true }),
  ve: veNoi(goc.ve, ["a", "b"]),
};
