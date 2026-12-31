import { spec } from "./_td.mjs";
import goc, { khoaChat } from "../ky/locked-chat.mjs";
const DUR = 980;
export default {
  y: "Bong bóng là thân ổ khoá: nhún xuống rồi nảy khỏi đất, càng trên đầu bật mở toang, càng sập mạnh xuống nện cả bong bóng rơi bẹp dí, hai dòng chữ co rụt lại như bị giấu đi rồi mới dám chạy ra",
  spec: spec(DUR, khoaChat(DUR, {
    than: { o: "7.6667 21.6667", ty: "130L 0, 300O -2.1, 410G -2, 500F 0", r: "130L 0, 300O 5, 410L 5, 500F 0, 595O -5, 625L -5, 770G 1.5, 900G 0" },
    f: { T: "135O 2.2, 290O -.4, 410L -.4, 500F 0, 580O 4.4, 620L 4.4, 770G -.9, 910G 0", B: "135O .9, 290O 0, 500L 0, 580O 1.6, 620L 1.6, 770G -.3, 910G 0", L: "135O -.6, 290O 0, 500L 0, 580O -1.8, 620L -1.8, 770G .3, 910G 0", P: "135O .6, 290O 0, 500L 0, 580O 1.8, 620L 1.8, 770G -.3, 910G 0" },
    cang: { r: "120G 0, 320P 50, 410L 48, 500F 0", ty: "120G 0, 300O -.3, 410L -.3, 500F 0" },
    dai: ["500L 0, 605O -6.6, 680L -6.6, 850G .4, 940G 0", "500L 0, 640O -5.2, 715L -5.2, 885G .4, 955G 0"],
  }), { tron: true }),
  ve: goc.ve,
};
