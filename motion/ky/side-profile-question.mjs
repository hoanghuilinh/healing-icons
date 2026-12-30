import { spec, net, mang, mo, khoet, den, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// Chân cổ đứng yên, đầu gật quanh chỗ cổ nối với sọ. Hai nét cổ (cot trái, cop phải) nghiêng và dài ngắn theo đúng đầu nét của sọ nên chỗ nối không hở, không lồi.
const DUR = 880, GAT = track("r", "150G 3.5, 240L 3.5, 410S -13, 460L -13, 640G 2.2, 780G 0", DUR), DICH = track("tx", "240L 0, 410S .5, 460L .5, 640G 0", DUR), OX = 8.4, OY = 13.8;
const co = (x, y) => khung(DUR, `${x} 16.25`, undefined, (t) => { const g = (tai(GAT, t) * Math.PI) / 180, a = x - OX, b = y - OY, dx = a * Math.cos(g) - b * Math.sin(g) + tai(DICH, t) - a, h = 16.25 - OY - (a * Math.sin(g) + b * Math.cos(g)); return { k: (-Math.atan(dx / h) * 180) / Math.PI, sy: h / (16.25 - y) }; });
const DAU = "M11.25 13.75H12.889C13.938 13.75 14.808 12.94 14.884 11.894L14.996 10.351L16.5 9.75L15 7.75C15 4.014 11.585 1.075 7.707 1.885C5.441 2.358 3.61 4.19 3.136 6.455C2.541 9.301 3.976 11.873 6.25 13.055";
const CO = net("cot", "M6.25 16.25V13.055") + net("cop", "M11.25 16.25V13.75"), NENCO = "M6.25 16.5V12H11.25V16.5Z";
const DAUT = "M12 14.5H12.89C14.325 14.5 15.53 13.3789 15.632 11.949L15.71 10.874L16.778 10.447C16.995 10.3608 17.159 10.178 17.221 9.9529C17.284 9.728 17.24 9.4868 17.099 9.3001L15.745 7.4939C15.673 5.5501 14.773 3.7451 13.255 2.51C11.668 1.2209 9.59 .727 7.554 1.1509C5.005 1.6841 2.935 3.753 2.401 6.302C1.802 9.1699 3.04 12.002 5.5 13.4929Z";
const COT = "M5.5 11.5V16.249C5.5 16.6631 5.836 16.999 6.25 16.999H11.25C11.664 16.999 12 16.6631 12 16.249V11.5Z";
const HOI = "M7.1679 6.0594C7.5089 5.128 8.305 4.75 9.0836 4.75C9.8701 4.75 10.7812 5.3085 10.6812 6.3319C10.5421 7.756 9.1671 7.5905 8.861 8.7045", CHAM = "M8.875 12a.875.875 0 1 0 0-1.75a.875.875 0 0 0 0 1.75Z";
const HOIT = "m8.8613,9.4546c-.0654,0-.1318-.0083-.1982-.0269-.3994-.1094-.6348-.522-.5254-.9214.2119-.771.7598-1.1431,1.1611-1.4146.4229-.2871.5957-.4199.6367-.833.0186-.1919-.0273-.3408-.1436-.4688-.1592-.1763-.4375-.29-.708-.29-.3408,0-.9512.106-1.2119.8174-.1426.3887-.5742.5854-.9619.4468-.3887-.1426-.5889-.5732-.4463-.9624.4121-1.1279,1.3926-1.8018,2.6201-1.8018.6953,0,1.375.2925,1.8193.7817.3975.4385.584,1.0146.5244,1.623-.1104,1.1304-.8184,1.6104-1.2871,1.9282-.3564.2417-.4971.3535-.5557.5698-.0918.333-.3936.5518-.7236.5518Z";
const hoi = (c) => net("hoi", HOI, c) + mang("cham", CHAM, c);
export default {
  y: "Dấu hỏi ngả lấy đà rồi xoay bật sang bên kia làm chấm rơi xuống nảy lên như quả bóng, cái đầu ngửa ra thắc mắc quanh cổ rồi gật về yên",
  spec: spec(DUR, {
    dau: khung(DUR, `${OX} ${OY}`, undefined, (t) => ({ r: tai(GAT, t), tx: tai(DICH, t) })),
    cot: co(6.25, 13.055), cop: co(11.25, 13.75),
    hoi: { o: "8.86 8.3", up: "dau", r: "150O -20, 190G -20, 370O 24, 440G 24, 610G -6, 750G 0", ty: "190L 0, 370O -.5, 490G -.5, 650F 0" },
    cham: { o: "8.875 11.125", up: "dau", ty: "150O .2, 230G .2, 360F 1.1, 500O -.35, 520G -.35, 625F .15, 740G 0" },
  }, { tron: true }),
  ve: {
    outline: CO + net("dau", DAU) + hoi(2),
    "outline-duo": mo(0.3, mang("co", NENCO, 2), mang("dau", DAU, 2)) + CO + net("dau", DAU) + hoi(1),
    fill: khoet(den("hoi", HOIT) + den("cham", CHAM), mang("co", COT) + mang("dau", DAUT)),
    "fill-duo": mo(0.4, mang("co", COT, 2), mang("dau", DAUT, 2)) + mang("hoi", HOIT) + mang("cham", CHAM),
  },
};
