import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { gap, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
const VIEN = "M15.25 8.5166V6.664C15.25 6.399 15.145 6.144 14.957 5.957L11.043 2.043C10.855 1.855 10.601 1.75 10.336 1.75H4.75C3.645 1.75 2.75 2.646 2.75 3.75V14.25C2.75 15.354 3.645 16.25 4.75 16.25H8.5341", L1 = "M5.75 6.75H7.75", L2 = "M5.75 9.75H10.25", L2D = "M5.75 9.75H9.2855";
const TIM = "M13.781 17.197C13.919 17.268 14.08 17.268 14.218 17.197C14.947 16.823 17.249 15.467 17.249 13.263C17.253 12.295 16.458 11.506 15.472 11.5C14.879 11.507 14.328 11.801 13.999 12.286C13.67 11.802 13.118 11.508 12.526 11.5C11.541 11.506 10.746 12.294 10.749 13.263C10.749 15.468 13.053 16.823 13.781 17.197Z";
// Hình gốc đặt tim của hai bản tô cao hơn hai bản nét 0,75.
const TIMT = "M13.731 17.192C13.901 17.281 14.099 17.281 14.269 17.192C15.166 16.72 18 15.011 18 12.231C18.004 11.01 17.026 10.016 15.813 10.009C15.083 10.018 14.405 10.389 14 11C13.595 10.389 12.916 10.019 12.187 10.009C10.974 10.016 9.996 11.011 10 12.231C10 15.011 12.834 16.72 13.731 17.192Z";
const HO = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`), HON = HO("dau", TIM, 4.5), HOT = HO("dau", TIMT, 3), DUR = 880, T = 225;
// Tim đập y như calendar-heart và house-heart. Mép phải và đáy tim chạm 18: lúc động giữ lùi vào 0,12.
export default {
  y: "Tim bóp vặn lại rồi đập thình một nhịp thật mạnh, hích trang giấy ngả ra, góc giấy gập bật hé lên rồi khép lại",
  spec: spec(DUR, {
    than: { o: "9 17", r: `${T}L 0, 365O -5.5, 580G .9, 740G 0`, tx: `${T}L 0, 365O -.4, 580G 0` },
    ...gap(DUR, `${T + 10}L 1, 390O .44, 595G 1.07, 750G 1`),
    // Hai bản nét: dòng chữ dưới co đầu lại vừa lúc tim phồng, để tim không chạm chữ.
    d2: { o: "5.75 9.75", up: "than", d: "180L 0, 245O .36, 440L .36, 640G 0" }, d3: { o: "5.75 9.75", up: "than", d: "180L 0, 245O .19, 440L .19, 640G 0" },
    dau: { o: "14 14.35", sx: "150O .88, 180L .88, 330O 1.13, 490G .94, 670G 1", sy: "150O .8, 180L .8, 330O 1.13, 490G .92, 670G 1", r: "150O -9, 180L -9, 330O 4, 490G -1, 610G 0", tx: "150O -.12, 180L -.12, 330O -.86, 490G -.25, 670G -.12, 878.6L -.12, 879.3L 0", ty: "150O 0, 180L 0, 330O -.6, 490G -.1, 670G -.12, 878.6L -.12, 879.3L 0" },
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", VIEN) + net("than", L1) + net("d2", L2) + net("dau", TIM, 2),
    "outline-duo": nenDuo(HON + HO("than", TIM, 4.3) + den("than", "M9.25 16.4V15.6H18V18H9.25z")) + netGoc(1) + net("than", VIEN) + net("than", L1) + net("d3", L2D) + mang("dau", TIM, 2, 'opacity=".3"') + net("dau", TIM),
    fill: trangTo(HOT + netDen("than", L1) + netDen("than", L2)) + mang("dau", TIMT, 2),
    "fill-duo": trangDuo(HOT) + net("than", L1) + khoet(HOT, net("than", L2), "c") + mang("dau", TIMT),
  },
};
