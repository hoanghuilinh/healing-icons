import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUOC = "M10.25 2.25H4.25C3.14543 2.25 2.25 3.14543 2.25 4.25V10.25C2.25 11.3546 3.14543 12.25 4.25 12.25H10.25C11.3546 12.25 12.25 11.3546 12.25 10.25V4.25C12.25 3.14543 11.3546 2.25 10.25 2.25Z", TRUOCT = "M10.25 1.5H4.25C2.7334 1.5 1.5 2.7334 1.5 4.25V10.25C1.5 11.7666 2.7334 13 4.25 13H10.25C11.7666 13 13 11.7666 13 10.25V4.25C13 2.7334 11.7666 1.5 10.25 1.5Z";
// Tờ sau đủ bốn góc, bị che bằng chính tờ trước (xem clone-plus): lệch tới đâu lộ thật tới đó.
const SAU = "M7.75 5.5H13.75a2 2 0 0 1 2 2V13.75a2 2 0 0 1-2 2H7.75a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2Z", SAUT = "M7.75 5H13.75A2.75 2.75 0 0 1 16.5 7.75V13.75A2.75 2.75 0 0 1 13.75 16.5H7.75A2.75 2.75 0 0 1 5 13.75V7.75A2.75 2.75 0 0 1 7.75 5Z";
const KHE = den("truoc", "M4.25 0H10.25A4.25 4.25 0 0 1 14.5 4.25V10.25A4.25 4.25 0 0 1 10.25 14.5H4.25A4.25 4.25 0 0 1 0 10.25V4.25A4.25 4.25 0 0 1 4.25 0Z");
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M9.25 5.25L5.25 9.25", HAI = "M5.25 5.25L9.25 9.25", cheo = (c) => net("mot", MOT, c) + net("hai", HAI, c);
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${d}"/>`;
const sau = (c) => khoet(den("truoc", TRUOC), net("sau", SAU, c), "s");
export default {
  y: "Hai nét chéo rút lên rồi chém xuống lần lượt, tờ trước khựng theo từng nhát, tờ sau bị giật xô lệch sang trái rồi sang phải và nằm ngay lại",
  spec: spec(900, {
    truoc: { o: "7.25 7.25", s: "130O .96, 230G .96, 300O 1, 760G 1", tx: "240L 0, 310O -.5, 450G 0, 495L 0, 565O .4, 740G 0", ty: "240L 0, 310O .5, 450G 0, 495L 0, 565O .4, 740G 0" },
    sau: { o: "10.75 10.65", tx: "130O -.2, 260L -.2, 345O -1, 470G -.2, 515L -.2, 600O .9, 780G 0", ty: "130O -.2, 260L -.2, 345O .8, 470G .1, 515L .1, 600O .6, 780G 0", r: "130O -1, 260L -1, 345O 9, 470G 2, 515L 2, 600O -7, 780G 0" },
    mot: { o: "7.25 7.25", up: "truoc", d: "130O .27, 155L .27, 240F 0", tx: "130O .4, 155L .4, 240F -.4, 420G 0", ty: "130O -.4, 155L -.4, 240F .4, 420G 0" },
    hai: { o: "7.25 7.25", up: "truoc", d: "270L 0, 400G .27, 415L .27, 495F 0", tx: "270L 0, 400G -.4, 415L -.4, 495F .4, 670G 0", ty: "270L 0, 400G -.4, 415L -.4, 495F .4, 670G 0" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + cheo(2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + sau(1) + net("truoc", TRUOC) + cheo(1),
    fill: khoet(KHE, mang("sau", SAUT, 2), "s") + khoet(ranh("mot", MOT) + ranh("hai", HAI), mang("truoc", TRUOCT)),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + cheo(1),
  },
};
