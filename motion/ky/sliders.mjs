import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const dia = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const T = [14.6667, 7], D = [9.3333, 17], thanh = (y) => `M2.3333 ${y}H21.6667`;
// Thanh vẽ liền, núm khoét chỗ mình đứng: núm tới đâu hai đoạn thanh dài ngắn tới đó. Mép khoét nằm giữa nét vòng của núm.
const ray = (n, [x, y], c) => khoet(den(n, dia(x, y, 3)), net("r" + n, thanh(y), c), n);
export default {
  y: "Hai núm nặng ghì ngược một chút rồi trượt qua mặt nhau về hai đầu thanh, phanh lại làm thanh giật theo, rồi trượt về đúng nấc cũ",
  spec: spec(940, {
    t: { o: "14.6667 7", tx: "150S 1.2, 160L 1.2, 400G -7.4667, 470G -7.2, 720G .4667, 850G 0" },
    d: { o: "9.3333 17", tx: "190S -1.2, 200L -1.2, 445G 7.4667, 515G 7.2, 760G -.4667, 880G 0" },
    rt: { o: "12 7", tx: "375L 0, 450O -.8, 640G .1333, 740G 0" },
    rd: { o: "12 17", tx: "420L 0, 495O .8, 685G -.1333, 785G 0" },
  }),
  ve: {
    outline: ray("t", T, 1) + ray("d", D, 2) + net("t", dia(...T, 3)) + net("d", dia(...D, 3), 2),
    "outline-duo": mang("t", dia(...T, 3), 2, 'opacity=".3"') + mang("d", dia(...D, 3), 2, 'opacity=".3"') + ray("t", T, 1) + ray("d", D, 1) + net("t", dia(...T, 3)) + net("d", dia(...D, 3)),
    fill: ray("t", T, 2) + net("rd", thanh(17)) + net("t", dia(...T, 3), 2) + mang("d", dia(...D, 4)),
    "fill-duo": mo(0.4, net("rt", thanh(7), 2), net("rd", thanh(17), 2)) + mang("t", dia(...T, 4)) + mang("d", dia(...D, 4)),
  },
};
