import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M12 21.6667C17.3388 21.6667 21.6667 17.3388 21.6667 12C21.6667 6.6613 17.3388 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 17.3388 6.6613 21.6667 12 21.6667Z", DIA = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M15.6667 8.3333L8.3333 15.6667", HAI = "M8.3333 8.3333L15.6667 15.6667", cheo = (c) => net("mot", MOT, c) + net("hai", HAI, c);
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
// Vòng thu nhẹ lúc lấy đà để có chỗ giật theo nhát chém mà không chạm khung.
export default {
  y: "Hai nét chéo rút lên rồi chém xuống lần lượt, vòng tròn giật theo hướng từng nhát, nhát sau nhẹ hơn",
  spec: spec(900, {
    vong: { o: "12 12", s: "130O .92, 560G .93, 760G 1", tx: "240L 0, 315O -1.8667, 450G 0, 495L 0, 570O 1.4667, 760G 0", ty: "240L 0, 315O 1.7333, 450G 0, 495L 0, 570O 1.3333, 760G 0", r: "240L 0, 315O -10, 450G 0, 495L 0, 570O 7, 760G 0" },
    mot: { o: "12 12", up: "vong", d: "130O .32, 155L .32, 240F 0", tx: "130O .5333, 155L .5333, 240F -.6667, 420G 0", ty: "130O -.5333, 155L -.5333, 240F .6667, 420G 0" },
    hai: { o: "12 12", up: "vong", d: "270L 0, 400G .32, 415L .32, 495F 0", tx: "270L 0, 400G -.5333, 415L -.5333, 495F .6667, 670G 0", ty: "270L 0, 400G -.5333, 415L -.5333, 495F .6667, 670G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + cheo(2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + cheo(1),
    fill: khoet(ranh("mot", MOT) + ranh("hai", HAI), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + cheo(1),
  },
};
