import { spec, net } from "./_dung.mjs";
import { veKhay } from "./archive-content.mjs";
const DONG = (y) => `M7.6667 ${y}H16.3333`;
export default {
  y: "Tờ giấy bị ấn lún vào khay làm khay bẹp như lò xo, rồi bung vọt lên nghiêng một bên, dòng chữ trễ lại theo sau; khay bật nảy lên đón giấy rơi về, cả hai đặt xuống và yên",
  spec: spec(900, {
    khay: { o: "12 21.3333", ty: "150O 1.6, 185L 1.6, 330G 2, 480S -1.5, 620F 0", sy: "150O .87, 185L .87, 300O 1.03, 480G 1, 620L 1, 680O .93, 780G 1.01, 860G 1" },
    mieng: { o: "12 15", up: "khay", ty: "150O .8, 185L .8, 300O -.8, 410L -.8, 520G 1, 640G 0" },
    giay: { o: "12 13", ty: "150O 3.4, 185L 3.4, 340O -1.7, 385L -1.7, 500F -1.5, 620F 0, 680O .6, 780G -.1, 860G 0", r: "185L 0, 340O 6, 385L 6, 495F 0", tx: "185L 0, 340O .35, 385L .35, 495F 0" },
    dong: { o: "12 8.3333", up: "giay", ty: "150O -.6, 185L -.6, 290O 1.6, 440G -.5, 560G 0" },
  }, { tron: true }),
  ve: veKhay({ mep: 13, long: 3.3333, mepD: 13.3333, longD: 3.3333, dayD: 16.6667 }, (c, s) => net("dong", DONG(s === "fill-duo" ? 9 : 8.3333), c)),
};
