import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUOC = "M13.6667 3H5.6667C4.1939 3 3 4.1939 3 5.6667V13.6667C3 15.1395 4.1939 16.3333 5.6667 16.3333H13.6667C15.1395 16.3333 16.3333 15.1395 16.3333 13.6667V5.6667C16.3333 4.1939 15.1395 3 13.6667 3Z", TRUOCT = "M13.6667 2H5.6667C3.6445 2 2 3.6445 2 5.6667V13.6667C2 15.6888 3.6445 17.3333 5.6667 17.3333H13.6667C15.6888 17.3333 17.3333 15.6888 17.3333 13.6667V5.6667C17.3333 3.6445 15.6888 2 13.6667 2Z";
// Tờ sau đủ bốn góc, bị che bằng chính tờ trước (xem clone-plus): lệch tới đâu lộ thật tới đó.
const SAU = "M10.3333 7.3333H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V18.3333a2.6667 2.6667 0 0 1-2.6667 2.6667H10.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V10a2.6667 2.6667 0 0 1 2.6667-2.6667Z", SAUT = "M10.3333 6.6667H18.3333A3.6667 3.6667 0 0 1 22 10.3333V18.3333A3.6667 3.6667 0 0 1 18.3333 22H10.3333A3.6667 3.6667 0 0 1 6.6667 18.3333V10.3333A3.6667 3.6667 0 0 1 10.3333 6.6667Z";
const KHE = den("truoc", "M5.6667 0H13.6667A5.6667 5.6667 0 0 1 19.3333 5.6667V13.6667A5.6667 5.6667 0 0 1 13.6667 19.3333H5.6667A5.6667 5.6667 0 0 1 0 13.6667V5.6667A5.6667 5.6667 0 0 1 5.6667 0Z");
// Nét một chém từ trên phải xuống, nét hai chém từ trên trái xuống.
const MOT = "M12.3333 7L7 12.3333", HAI = "M7 7L12.3333 12.3333", cheo = (c) => net("mot", MOT, c) + net("hai", HAI, c);
const ranh = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${d}"/>`;
const sau = (c) => khoet(den("truoc", TRUOC), net("sau", SAU, c), "s");
export default {
  y: "Hai nét chéo rút lên rồi chém xuống lần lượt, tờ trước khựng theo từng nhát, tờ sau bị giật xô lệch sang trái rồi sang phải và nằm ngay lại",
  spec: spec(900, {
    truoc: { o: "9.6667 9.6667", s: "130O .96, 230G .96, 300O 1, 760G 1", tx: "240L 0, 310O -.6667, 450G 0, 495L 0, 565O .5333, 740G 0", ty: "240L 0, 310O .6667, 450G 0, 495L 0, 565O .5333, 740G 0" },
    sau: { o: "14.3333 14.2", tx: "130O -.2667, 260L -.2667, 345O -1.3333, 470G -.2667, 515L -.2667, 600O 1.2, 780G 0", ty: "130O -.2667, 260L -.2667, 345O 1.0667, 470G .1333, 515L .1333, 600O .8, 780G 0", r: "130O -1, 260L -1, 345O 9, 470G 2, 515L 2, 600O -7, 780G 0" },
    mot: { o: "9.6667 9.6667", up: "truoc", d: "130O .27, 155L .27, 240F 0", tx: "130O .5333, 155L .5333, 240F -.5333, 420G 0", ty: "130O -.5333, 155L -.5333, 240F .5333, 420G 0" },
    hai: { o: "9.6667 9.6667", up: "truoc", d: "270L 0, 400G .27, 415L .27, 495F 0", tx: "270L 0, 400G -.5333, 415L -.5333, 495F .5333, 670G 0", ty: "270L 0, 400G -.5333, 415L -.5333, 495F .5333, 670G 0" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + cheo(2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + sau(1) + net("truoc", TRUOC) + cheo(1),
    fill: khoet(KHE, mang("sau", SAUT, 2), "s") + khoet(ranh("mot", MOT) + ranh("hai", HAI), mang("truoc", TRUOCT)),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + cheo(1),
  },
};
