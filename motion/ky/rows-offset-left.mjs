import { spec, net, mang } from "./_dung.mjs";
const HANG = [["h1", 2.3333, 2], ["h2", 10, 9.3333], ["h3", 17.6667, 16.6667]];
const o = (x, y, w, h, r) => `M${x + r} ${y}h${+(w - 2 * r).toFixed(4)}a${r} ${r} 0 0 1 ${r} ${r}v${+(h - 2 * r).toFixed(4)}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r).toFixed(4)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r).toFixed(4)}a${r} ${r} 0 0 1 ${r} ${-r}z`;
const vien = HANG.map(([p, y]) => net(p, o(9.6667, y, 12, 4, 1.3333))).join(""), nen = HANG.map(([p, y]) => mang(p, o(9.6667, y, 12, 4, 1.3333), 2, 'opacity=".3"')).join("");
const to = (c, them) => HANG.map(([p, , y]) => mang(p, o(8.6667, y, 14, 5.3333, 2.3333), c, them)).join("");
const mui = (c) => net("mui", "M5.6667 8.6667L2.3333 12L5.6667 15.3333", c);
const DUR = 900;
export default {
  y: "Mũi tên thò sang phải ngoạm lấy đầu dòng giữa rồi kéo tuột nó sang trái như rút hộc tủ, hộc trượt tới chạm mũi thì dội, tự lao vào đóng sầm, hai dòng trên dưới bị sập mạnh nẩy bật ra trễ một nhịp",
  spec: spec(DUR, {
    mui: { o: "2.3333 12", tx: "150S 1.9, 183.333L 1.9, 350G -1.25, 483.333L -1.25, 633.333S .7, 766.667S 0" },
    h2: { o: "15.6667 12", tx: "183.333L 0, 350G -2.8, 400O -3.1, 450L -3.1, 583.333F 1, 700S -.4, 816.667S 0" },
    h1: { o: "15.6667 4.3333", tx: "200L 0, 366.667S .5, 566.667L .5, 650O -1.1, 783.333S .2, 850S 0" },
    h3: { o: "15.6667 19.6667", tx: "233.333L 0, 400S .5, 600L .5, 683.333O -1.1, 816.667S .2, 866.667S 0" },
  }),
  ve: { outline: vien + mui(2), "outline-duo": nen + vien + mui(1), fill: to(1) + mui(2), "fill-duo": to(2, 'opacity=".4"') + mui(1) },
};
