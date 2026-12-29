import { spec, net, den } from "./_dung.mjs";
import { lich, treo } from "./calendar-alert.mjs";
// Mẫu dấu mắt xích như file-link, lùi trái 0,5. Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng nên nét vẫn đủ dày.
const M1 = "M11.5 16.75H11C10.0335 16.75 9.25 15.9665 9.25 15V14C9.25 13.0335 10.0335 12.25 11 12.25H11.5", M2 = "M14.5 16.75H15C15.9665 16.75 16.75 15.9665 16.75 15V14C16.75 13.0335 15.9665 12.25 15 12.25H14.5";
const G1 = "M11.75 14.5H13.4", G2 = "M12.6 14.5H14.25", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
const TO = "m7,15v-1c0-2.2056,1.7939-4,4-4h4c.5311,0,1.036.1089,1.5.2974v-4.7974H1.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h3.0475c-.1887-.4641-.2975-.969-.2975-1.5Z";
const HO = den("m1", "M13.5 10.15H11C8.87 10.15 7.15 11.87 7.15 14V15C7.15 17.13 8.87 18.85 11 18.85H13.5z") + den("m2", "M12.5 10.15H15C17.13 10.15 18.85 11.87 18.85 14V15C18.85 17.13 17.13 18.85 15 18.85H12.5z");
const DUR = 880, T = 325;
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng, mắt ngoài giật mạnh ra xa làm dây căng thẳng và kéo cả tờ lịch lao theo, hai khoen treo níu lại rồi đưa tờ lịch về",
  spec: spec(DUR, {
    xich: { o: "13 14.5", r: `160O 8, 185L 8, ${T + 10}F -12, 460L -11, 630G 2, 770G 0`, ty: `185L 0, ${T + 10}F -.35, 460L -.35, 630G 0` },
    m1: { o: "10.5 14.5", up: "xich", tx: `160O .05, 185L .05, ${T + 10}F -.12, 460L -.12, 630G -.1, 770G 0` },
    m2: { o: "15.5 14.5", up: "xich", tx: `160O -.86, 185L -.86, ${T + 10}F .32, 460L .32, 630G -.15, 770G 0` },
    t1: { o: "12.5 14.5", up: "xich", tx: `160O -.35, 185L -.35, ${T + 10}F -.06, 460L -.06, 630G -.1, 770G 0` },
    t2: { o: "13.5 14.5", up: "xich", tx: `160O -.5, 185L -.5, ${T + 10}F .28, 460L .28, 630G -.12, 770G 0` },
    ...treo(DUR, { ngang: `${T}L 0, ${T + 110}O .7, ${T + 140}L .7, 620S -.2, 760S 0`, goc: `${T}L 0, ${T + 110}O -1.6, ${T + 140}L -1.6, 620S .9, 760S 0`, xuong: `${T}L 0, ${T + 110}O .25, ${T + 140}L .25, 620S 0` }),
  }, { tron: true }),
  ve: lich({ canh: 9.3096, day: 6.2754, to: TO, ho: HO }, xich),
};
