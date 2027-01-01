import { mo } from "./_dung.mjs";
import { ten, veBo } from "./arrows-opposite-direction-x.mjs";
import { capDoi } from "./arrows-reduce-x.mjs";
import { hamMoc, vach, veVach } from "./caret-down.mjs";
// Hai mũi húc một vạch đứng. Dùng: huc(dur, trai, phai, vong): mũi dương là đi vào vạch; vong: độ võng của vạch, dương là sang phải.
const A = ten("a", [8.3333, 12], [2.3333, 12], [[5, 8.6667], [5, 15.3333]], { xoe: true });
const B = ten("b", [15.6667, 12], [21.6667, 12], [[19, 15.3333], [19, 8.6667]], { xoe: true });
const V = [[12, 3.6667], [12, 20.3333]], H = 270, hai = capDoi(A, B);
export const huc = (dur, trai, phai, vong) => hai(dur, trai, phai, vach(dur, "v", V, H, hamMoc(vong, dur)));
const v = (c) => veVach("v", V, c, { H }), M = veBo([
  { net: "M5 15.3333 8.3333 12 5 8.6667M8.3333 12H2.3333", dong: A.net, to: "M5.7067 7.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l1.6267 1.6267H2.3333c-.552 0-1 .448-1 1s.448 1 1 1h3.5853l-1.6267 1.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333Z" },
  { net: "M19 15.3333 15.6667 12 19 8.6667M15.6667 12H21.6667", dong: B.net, to: "M21.6667 11h-3.5853l1.6267-1.6267c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-1.6267-1.6267h3.5853c.552 0 1-.448 1-1s-.448-1-1-1Z" },
]);
export default {
  y: "Tên trái húc vạch võng sang phải xô tên phải lùi lại, tên phải nổi nóng lao tới húc trả mạnh hơn, vạch võng ngược hất tên trái bật về, vạch rung một nhịp rồi thẳng",
  spec: huc(960,
    { mui: "115S -1.15, 130L -1.15, 225F .68, 268L .68, 360O 2.55, 485L 2.55, 615S -2.3, 645L -2.3, 790G .35, 920G 0", duoi: "115S -1.15, 130L -1.15, 225F .68, 268O 1.6, 360O 3.35, 485L 3.35, 615S -1.15, 645L -1.15, 790G .35, 920G 0", xoe: "115S 0, 130L 0, 225F -6, 268O 7, 360L 7, 485L 7, 615S -6, 645L -6, 790G 2, 920G 0" },
    { mui: "275L 0, 360O -2.1, 395L -2.1, 448F -1.22, 490L -1.22, 615S 3.3, 645L 3.3, 790G -.45, 920G 0", duoi: "275L 0, 360O -1.15, 395L -1.15, 448F -.9, 490L -.1, 615S 4.1, 645L 4.1, 790G -.45, 920G 0", xoe: "275L 0, 360O -4, 395L -4, 448F -6, 490O 7, 615L 7, 645L 7, 790G -2, 920G 0" },
    "268L 0, 360O 2, 490L 2, 615S -2.75, 650L -2.75, 780S .8, 920S 0"),
  ve: { outline: v(2) + M.outline, "outline-duo": v(1) + M["outline-duo"], fill: v(2) + M.fill, "fill-duo": mo(0.4, v(2)) + M["fill-duo"] },
};
