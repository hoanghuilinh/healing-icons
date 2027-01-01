import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { yenDong } from "./chats.mjs";
const DIA = "M12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12S6.1185 22.6667 12 22.6667S22.6667 17.8815 22.6667 12S17.8815 1.3333 12 1.3333Z", VONG = "M21.6667 12A9.6667 9.6667 0 1 1 2.3333 12A9.6667 9.6667 0 1 1 21.6667 12Z";
const SO = "M12.3333 16.3333V7.6667S11.3402 9.4123 9.2337 9.816", TAY = "M12.3333 7.6667S11.3402 9.4123 9.2337 9.816";
// Thân số là một nét vẽ từ chân lên, dài ngắn theo d nên nét luôn đều; khúc ngang ở cuối không bao giờ vẽ tới, chỉ để nới khung bao.
const THAN = "M12.3333 16.3333V4.5H14.3333H10.3333", DAI = 17.8333;
const so = (f) => f("yen", SO) + f("than", THAN, AN) + f("tay", TAY, AN);
/** Số 1 thụp xuống rồi vươn. cao: ngọn số lên xuống; tay: nét hất gập vào, vung ra; ca: cả vòng lẫn số. */
export const vuon = (dur, { cao, tay, ca }) => {
  const op = yenDong(dur), d = `0L 0, ${cao}`.replace(/([\d.]+[A-Z]) (-?[\d.]+)/g, (_, t, y) => `${t} ${((1 - (8.6667 - y) / DAI) / 1.01).toFixed(4)}`);
  return spec(dur, { root: ca, yen: { o: "12 12", op: op.yen }, than: { o: "12 12", d, op: op.dong }, tay: { o: "12.3333 7.6667", ty: cao, r: tay, op: op.dong } }, { tron: true });
};
export default {
  y: "Số 1 thụp xuống, nét hất khép sát vào thân như người nép tay, rồi bật dậy vươn cao hẳn lên và vung tay ra như bước lên bục nhất, vòng tròn bị đạp lún xuống rồi nảy lên đỡ, số hạ về",
  spec: vuon(860, {
    cao: "150S 2.5, 185L 2.5, 350O -2.3, 455L -2.2, 620G .4, 800G 0",
    tay: "150S -24, 185L -24, 335O 17, 455G 13, 630G -5, 800G 0",
    ca: { o: "12 12", ty: "150S .5, 185L .5, 300O 1.1, 480S -1, 660G .25, 820G 0" },
  }),
  ve: {
    outline: so((n, d, a) => net(n, d, 2, a)) + net("vong", VONG),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + so((n, d, a) => net(n, d, 1, a)) + net("vong", VONG),
    fill: khoet(so((n, d, a) => netDen(n, d, 2, a)), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + so((n, d, a) => net(n, d, 1, a)),
  },
};
