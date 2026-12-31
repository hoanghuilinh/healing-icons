import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const hop = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1-${r} ${r}H${x + r}a${r} ${r} 0 0 1-${r}-${r}V${y + r}a${r} ${r} 0 0 1 ${r}-${r}Z`;
// Bảng sau vẽ đủ bốn cạnh, phần khuất dưới tờ giấy bị khoét theo tờ giấy: giấy trượt đi thì bảng lộ thêm đúng chỗ đó.
const BANG = hop(2.3333, 3.6667, 12, 14, 2), KEP = hop(5, 1.3333, 6.6667, 4.6667, 1.6667), TO = hop(9.6667, 8.3333, 12, 13.3333, 2), TOD = hop(8.6667, 7.3333, 14, 15.3333, 3);
const D1 = "M13.6667 13H17.6667", D2 = "M13.6667 17H17.6667", D1T = "M13 13H18.3333", D2T = "M13 17H18.3333";
const chu = (c) => net("to", D1, c) + net("to", D2, c), sau = (che, c) => khoet(den("to", che), net("bang", BANG, c), "s");
export default {
  y: "Kẹp bật ngửa lên, tờ giấy trước tuột nghiêng ra khỏi bảng, bảng lùi về phía kia, rồi tờ giấy trượt vào lại, kẹp bập xuống giữ chặt làm cả bảng giật chúi",
  spec: spec(920, {
    bang: { o: "8 17.6667", tx: "150O .6, 200L .6, 400O -.1, 470L -.1, 610F .2, 760G 0", r: "150O 1.5, 200L 1.5, 400O -4, 470L -4, 595F 0, 665O 3, 800G -.6, 890G 0" },
    to: { o: "15.6667 15", tx: "150O -1.2, 200L -1.2, 400O .3, 470L .3, 610F -.7, 760G 0", ty: "200L 0, 400O .4, 470L .4, 610F -.2, 670O .3, 790G 0", r: "150O -2, 200L -2, 400O 8, 470L 8, 610F -1.5, 760G 0" },
    kep: { o: "5 4.6667", up: "bang", r: "90L 0, 250O -11, 520L -11, 600F 4, 720G 0" },
  }, { tron: true }),
  ve: {
    outline: sau(TO, 2) + mang("kep", KEP, 2) + net("to", TO) + chu(1),
    "outline-duo": sau(TO, 1) + mang("kep", KEP) + mang("to", TO, 2, 'opacity=".3"') + net("to", TO) + chu(1),
    fill: sau(TO, 2) + mang("kep", KEP, 2) + khoet(netDen("to", D1T) + netDen("to", D2T), mang("to", TOD), "t"),
    "fill-duo": sau(TOD, 1) + mang("kep", KEP) + mang("to", TOD, 2, 'opacity=".4"') + net("to", D1T) + net("to", D2T),
  },
};
