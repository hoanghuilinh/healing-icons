import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
const dia = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0 ${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const T = [11, 5.25], D = [7, 12.75], thanh = (y) => `M1.75 ${y}H16.25`;
// Thanh vẽ liền, núm khoét chỗ mình đứng: núm tới đâu hai đoạn thanh dài ngắn tới đó. Mép khoét nằm giữa nét vòng của núm.
const ray = (n, [x, y], c) => khoet(den(n, dia(x, y, 2.25)), net("r" + n, thanh(y), c), n);
export default {
  y: "Hai núm nặng ghì ngược một chút rồi trượt qua mặt nhau về hai đầu thanh, phanh lại làm thanh giật theo, rồi trượt về đúng nấc cũ",
  spec: spec(940, {
    t: { o: "11 5.25", tx: "130O .9, 160G .9, 400G -5.6, 470G -5.4, 720G .35, 850G 0" },
    d: { o: "7 12.75", tx: "170O -.9, 205G -.9, 445G 5.6, 515G 5.4, 760G -.35, 880G 0" },
    rt: { o: "9 5.25", tx: "375L 0, 450O -.6, 640G .1, 740G 0" },
    rd: { o: "9 12.75", tx: "420L 0, 495O .6, 685G -.1, 785G 0" },
  }),
  ve: {
    outline: ray("t", T, 1) + ray("d", D, 2) + net("t", dia(...T, 2.25)) + net("d", dia(...D, 2.25), 2),
    "outline-duo": mang("t", dia(...T, 2.25), 2, 'opacity=".3"') + mang("d", dia(...D, 2.25), 2, 'opacity=".3"') + ray("t", T, 1) + ray("d", D, 1) + net("t", dia(...T, 2.25)) + net("d", dia(...D, 2.25)),
    fill: ray("t", T, 2) + net("rd", thanh(12.75)) + net("t", dia(...T, 2.25), 2) + mang("d", dia(...D, 3)),
    "fill-duo": mo(0.4, net("rt", thanh(5.25), 2), net("rd", thanh(12.75), 2)) + mang("t", dia(...T, 3)) + mang("d", dia(...D, 3)),
  },
};
