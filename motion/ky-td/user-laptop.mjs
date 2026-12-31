import { spec } from "./_td.mjs";
import goc, { mayNga } from "../ky/user-laptop.mjs";
export default {
  y: "Người bật ngửa hẳn ra sau kéo màn hình gập về phía mình, rồi lao cả người tới dí mắt vào máy, màn hình đổ ngả hết cỡ, máy bị xô chúi chổng đuôi, rồi người ngồi phịch lại, máy rơi về",
  spec: spec(1000, {
    ...mayNga(1000, { ng: "180O -3.4, 220L -3.4, 470G 2.6, 570L 2.6, 770G -.8, 930G 0", cao: "180O 1.12, 220L 1.12, 470G .88, 570L .88, 770G 1.05, 930G 1", tx: "180O 1.5, 220L 1.5, 470G .5, 570L .5, 770G -.2, 930G 0", r: "400L 0, 500O 7, 570L 7, 730F 0, 800O -2, 930G 0" }),
    than: { o: "8 22.6667", r: "170O -11, 210L -11, 440G 11, 560L 11, 760G -3, 920G 0", tx: "170O -1, 210L -1, 440G 1.6, 560L 1.6, 760G 0" },
    mat: { o: "10.6667 6.6667", tx: "160O -4.6, 200L -4.6, 455G 6, 565L 6, 770G -1, 930G 0", ty: "160O .4, 200L .4, 455G .8, 565L .8, 770G -.3, 930G 0", s: "160O .94, 455G 1.08, 565L 1.08, 770G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
