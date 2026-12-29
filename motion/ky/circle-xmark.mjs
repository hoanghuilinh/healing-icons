import { spec, net, mang, khoet } from "./_dung.mjs";
const VONG = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z", DIA = "M9 1C4.589 1 1 4.589 1 9s3.589 8 8 8 8-3.589 8-8S13.411 1 9 1Z";
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M11.75 6.25L6.25 11.75", HAI = "M6.25 6.25L11.75 11.75", cheo = (c) => net("mot", MOT, c) + net("hai", HAI, c);
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
// Vòng thu nhẹ lúc lấy đà để có chỗ giật theo nhát chém mà không chạm khung.
export default {
  y: "Hai nét chéo rút lên rồi chém xuống lần lượt, vòng tròn giật theo hướng từng nhát, nhát sau nhẹ hơn",
  spec: spec(880, {
    vong: { o: "9 9", s: "140O .92, 520G .93, 740G 1", tx: "265L 0, 340O -1.4, 420G -1, 510O .7, 720G 0", ty: "265L 0, 340O 1.3, 420G .7, 510O .9, 720G 0", r: "265L 0, 340O -10, 420G -7, 510O 6, 720G 0" },
    mot: { o: "9 9", up: "vong", d: "140O .5, 170L .5, 265F 0", tx: "140O .7, 170L .7, 265F -.7, 440G 0", ty: "140O -.7, 170L -.7, 265F .7, 440G 0" },
    hai: { o: "9 9", up: "vong", d: "190L 0, 310G .5, 330L .5, 425F 0", tx: "190L 0, 310G -.5, 330L -.5, 425F .6, 600G 0", ty: "190L 0, 310G -.5, 330L -.5, 425F .6, 600G 0" },
  }, { tron: true }),
  ve: {
    outline: net("vong", VONG) + cheo(2),
    "outline-duo": mang("vong", VONG, 2, 'opacity=".3"') + net("vong", VONG) + cheo(1),
    fill: khoet(ranh("mot", MOT) + ranh("hai", HAI), mang("vong", DIA)),
    "fill-duo": mang("vong", DIA, 2, 'opacity=".4"') + cheo(1),
  },
};
