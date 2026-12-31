import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M20.3333 11.3555V8.8853C20.3333 8.532 20.1933 8.192 19.9427 7.9427L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H11.3788", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667", L2D = "M7.6667 13H12.3807";
const TIM = "M18.3747 22.9293C18.5587 23.024 18.7733 23.024 18.9573 22.9293C19.9293 22.4307 22.9987 20.6227 22.9987 17.684C23.004 16.3933 21.944 15.3413 20.6293 15.3333C19.8387 15.3427 19.104 15.7347 18.6653 16.3813C18.2267 15.736 17.4907 15.344 16.7013 15.3333C15.388 15.3413 14.328 16.392 14.332 17.684C14.332 20.624 17.404 22.4307 18.3747 22.9293Z";
// Hình gốc đặt tim của hai bản tô cao hơn hai bản nét 0,75.
const TIMT = "M18.308 22.9227C18.5347 23.0413 18.7987 23.0413 19.0253 22.9227C20.2213 22.2933 24 20.0147 24 16.308C24.0053 14.68 22.7013 13.3547 21.084 13.3453C20.1107 13.3573 19.2067 13.852 18.6667 14.6667C18.1267 13.852 17.2213 13.3587 16.2493 13.3453C14.632 13.3547 13.328 14.6813 13.3333 16.308C13.3333 20.0147 17.112 22.2933 18.308 22.9227Z";
const HO = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`), HON = HO("dau", TIM, 6), HOT = HO("dau", TIMT, 4), DUR = 880, T = 225;
// Tim đập y như calendar-heart và house-heart. Mép phải và đáy tim chạm 24: lúc động giữ lùi vào 0,12.
export default {
  y: "Tim bóp vặn lại rồi đập thình một nhịp thật mạnh, hích trang giấy ngả ra, góc giấy gập bật hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "12 22.6667", r: `${T}L 0, 365O -5.5, 580G .9, 740G 0`, tx: `${T}L 0, 365O -.5333, 580G 0` },
    ...gap(DUR, `${T + 10}L 1, 390O .44, 595G 1.07, 750G 1`),
    // Hai bản nét: dòng chữ dưới co đầu lại vừa lúc tim phồng, để tim không chạm chữ.
    d2: { o: "7.6667 13", up: "than", d: "180L 0, 245O .36, 440L .36, 640G 0" }, d3: { o: "7.6667 13", up: "than", d: "180L 0, 245O .19, 440L .19, 640G 0" },
    dau: { o: "18.6667 19.1333", sx: "150O .88, 180L .88, 330O 1.13, 490G .94, 670G 1", sy: "150O .8, 180L .8, 330O 1.13, 490G .92, 670G 1", r: "150O -9, 180L -9, 330O 4, 490G -1, 610G 0", tx: "150O -.16, 180L -.16, 330O -1.1467, 490G -.3333, 670G -.16, 878.6L -.16, 879.3L 0", ty: "150O 0, 180L 0, 330O -.8, 490G -.1333, 670G -.16, 878.6L -.16, 879.3L 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("dau", TIM, 2),
    "outline-duo": nenDuo(HON + HO("than", TIM, 5.7333) + den("than", "M12.3333 21.8667V20.8H24V24H12.3333z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d3", L2D) + mang("dau", TIM, 2, 'opacity=".3"') + net("dau", TIM),
    fill: trangTo(HOT + netDen("than", L1) + netDen("than", L2)) + mang("dau", TIMT, 2),
    "fill-duo": trangDuo(HOT) + net("than", L1) + khoet(HOT, net("than", L2), "c") + mang("dau", TIMT),
  },
};
