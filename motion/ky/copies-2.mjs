import { spec, net, mang } from "./_dung.mjs";
const HOP = "M19 10.3333H5a1.3333 1.3333 0 0 0-1.3333 1.3333V19a1.3333 1.3333 0 0 0 1.3333 1.3333H19a1.3333 1.3333 0 0 0 1.3333-1.3333V11.6667a1.3333 1.3333 0 0 0-1.3333-1.3333Z", HOPT = "M19 9.3333H5A2.3333 2.3333 0 0 0 2.6667 11.6667V19A2.3333 2.3333 0 0 0 5 21.3333H19A2.3333 2.3333 0 0 0 21.3333 19V11.6667A2.3333 2.3333 0 0 0 19 9.3333Z";
const vach = (c) => net("tren", "M7.6667 2.3333H16.3333", c) + net("duoi", "M5.6667 6.3333H18.3333", c);
export default {
  y: "Máy dập: vạch dưới rơi nện nóc hộp, vạch trên rơi nện tiếp lên lưng nó, mỗi cú hộp lún thêm một nấc, rồi hộp bật dậy bắn hai vạch vọt lên, cả ba rơi về cách đều",
  spec: spec(950, {
    hop: { o: "12 21.3333", ty: "190L 0, 260O 1.2, 320L 1.2, 400O 2.1, 450L 2.1, 560O -1.6, 740G .2, 880G 0", sy: "190L 1, 240O .9, 320G .96, 380O .86, 450L .86, 540O 1.06, 700G 1" },
    duoi: { o: "12 6.3333", ty: "90O -.6, 190F 1.7, 260O 2.6, 320L 2.6, 400O 4.6, 450L 4.6, 560O -1.9, 610L -1.9, 760F .2, 880G 0" },
    tren: { o: "12 2.3333", ty: "90O -.3, 110L -.3, 320F 4.3, 400O 5.65, 450L 5.65, 560O -.9, 660L -.9, 820F .2, 920G 0" },
  }, { tron: true }),
  ve: {
    outline: net("hop", HOP) + vach(2),
    "outline-duo": mang("hop", HOP, 2, 'opacity=".3"') + net("hop", HOP) + vach(1),
    fill: mang("hop", HOPT) + vach(2),
    "fill-duo": vach(1) + mang("hop", HOPT, 2, 'opacity=".4"'),
  },
};
