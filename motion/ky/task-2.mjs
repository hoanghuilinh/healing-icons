import { spec, net, mang, khoet, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veNhac, hoNhac } from "./chat-task.mjs";
const VONG = "M12 21.6667C17.3388 21.6667 21.6667 17.3387 21.6667 12S17.3388 2.3333 12 2.3333S2.3333 6.6613 2.3333 12S6.6612 21.6667 12 21.6667Z";
const DIA = "M12 1.3333C6.1185 1.3333 1.3333 6.1185 1.3333 12S6.1185 22.6667 12 22.6667S22.6667 17.8815 22.6667 12S17.8815 1.3333 12 1.3333Z";
/** Dòng lệnh chạy ngang: trai, phai là mốc dịch của đầu trái và đầu phải; ba đoạn của veNhac trượt khỏi nhau nên hai đầu luôn tròn. */
export const dongChay = (dur, { trai, phai, cao, up = "bong" }) => {
  const A = track("tx", trai, dur), B = track("tx", phai, dur), o = "14.6667 15.6667", op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return { gach: { o, up, tx: trai, ty: cao }, gach2: { ...khung(dur, o, up, (t) => ({ tx: (tai(A, t) + tai(B, t)) / 2 })), ty: cao, op }, gach3: { o, up, tx: phai, ty: cao, op } };
};
const DUR = 820;
export default {
  y: "Vòng tròn bị ấn lún như nút bấm, dấu nhắc và gạch dưới dồn sang trái lấy đà, nút bật lên thì gạch phóng vút sang phải thành một dòng dài, dấu nhắc lao theo đẩy đuôi dòng, rồi tất cả trôi về chỗ",
  spec: spec(DUR, {
    bong: { o: "12 12", s: "150S .88, 185L .88, 330O 1.035, 480G .985, 640G 1.006, 790G 1", tx: "150S -.2, 185L -.2, 340O .6, 440L .6, 640G -.15, 790G 0" },
    nhac: { o: "9.3333 12.3333", up: "bong", tx: "150S -1.5, 185L -1.5, 320O -.9, 365L -.9, 470O 1.2, 640G -.25, 790G 0" },
    ...dongChay(DUR, { trai: "150S -1.8, 185L -1.8, 320L -1.7, 365L -1.7, 470O .5, 640G -.1, 790G 0", phai: "150S -1.8, 185L -1.8, 325O 1.75, 440L 1.75, 640G -.1, 790G 0", cao: "185L 0, 325O -.4, 440L -.4, 640G 0" }),
  }, { tron: true }),
  ve: {
    outline: veNhac(2) + net("bong", VONG),
    "outline-duo": mang("bong", VONG, 2, 'opacity=".3"') + veNhac() + net("bong", VONG),
    fill: khoet(hoNhac(), mang("bong", DIA)),
    "fill-duo": mang("bong", DIA, 2, 'opacity=".4"') + veNhac(),
  },
};
