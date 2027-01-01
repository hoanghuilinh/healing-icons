import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
const GIAY = "M19 3.6667H5C3.5272 3.6667 2.3333 4.8606 2.3333 6.3333V17.6667C2.3333 19.1395 3.5272 20.3333 5 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const DAC = "M19 2.6667H5c-2.0227 0-3.6667 1.644-3.6667 3.6667V17.6667c0 2.0227 1.644 3.6667 3.6667 3.6667H19c2.0227 0 3.6667-1.644 3.6667-3.6667V6.3333c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const KY = chia("M5.8293 14.7467C8.3813 10.216 9.74 9.048 10.484 9.2813C11.6773 9.6533 11.3307 13.648 12.5947 13.8813C13.5267 14.0533 14.352 12.0013 15.3547 12.2573C16.164 12.464 16.1147 13.9227 17.032 14.2053C17.4 14.3187 17.7973 14.2053 18.1693 13.9973");
export default {
  y: "Nét ký rút về đầu bút, rồi được ký ra một mạch, tờ giấy xoay lắc theo tay và bị kéo mạnh khi đuôi chữ vung lên",
  spec: spec(980, {
    giay: { o: "12 12", r: "150O 4, 290S -3.5, 410S 2.5, 570O -8, 610L -8, 780G 2, 930G 0", ty: "150O .8, 290S -.6, 410S .6, 570O -.8, 780G .2, 930G 0" },
    ky: { o: "5.8293 14.7467", up: "giay", d: "15L 0, 150G .72, 180L .72, 560S 0", r: "150G 4, 440S 3, 590O -7, 630L -7, 790G 1.5, 930G 0", sx: "440L 1, 590O 1.05, 790G .99, 930G 1" },
  }, { tron: true }),
  ve: {
    outline: net("giay", GIAY) + net("ky", KY, 2),
    "outline-duo": mang("giay", GIAY, 2, 'opacity=".3"') + net("giay", GIAY) + net("ky", KY),
    fill: khoet(netDen("ky", KY), mang("giay", DAC)),
    "fill-duo": mang("giay", DAC, 2, 'opacity=".4"') + net("ky", KY),
  },
};
