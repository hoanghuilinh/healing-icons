import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M6.3333 3.6667h11.3333a2.6667 2.6667 0 0 1 2.6667 2.6667v11.3333a2.6667 2.6667 0 0 1-2.6667 2.6667h-11.3333a2.6667 2.6667 0 0 1-2.6667-2.6667v-11.3333a2.6667 2.6667 0 0 1 2.6667-2.6667z", TROI = "M6.3333 2.6667h11.3333a3.6667 3.6667 0 0 1 3.6667 3.6667v11.3333a3.6667 3.6667 0 0 1-3.6667 3.6667h-11.3333a3.6667 3.6667 0 0 1-3.6667-3.6667v-11.3333a3.6667 3.6667 0 0 1 3.6667-3.6667z";
const VIEN = "M17.6667 21.3333H6.3333c-2.0227 0-3.6667-1.644-3.6667-3.6667V6.3333c0-2.0227 1.644-3.6667 3.6667-3.6667H17.6667c2.0227 0 3.6667 1.644 3.6667 3.6667V17.6667c0 2.0227-1.644 3.6667-3.6667 3.6667ZM6.3333 4.6667c-.9187 0-1.6667.748-1.6667 1.6667V17.6667c0 .9187.748 1.6667 1.6667 1.6667H17.6667c.9187 0 1.6667-.748 1.6667-1.6667V6.3333c0-.9187-.748-1.6667-1.6667-1.6667H6.3333Z";
// Sườn núi vẽ dài thêm theo đúng độ dốc ra ngoài hai mép khung rồi cắt theo khung, nên núi lên xuống mà chân núi luôn liền khung.
const SUON = "M1.8667 23.1347L13.1147 11.8853c1.0413-1.0413 2.7293-1.0413 3.7707 0L25.3333 20.3333", NUI = SUON + "V29.3333H1.8667z", TROID = SUON + "V-8H1.8667z"; // TROID: nền trời đi theo sườn núi
const NUIF = "M1.0667 22.5187L12.4067 11.1787c1.4307-1.4293 3.756-1.4293 5.1853 0L25.3333 18.9187V29.3333H1.0667z", NUID = "M1.0667 23.8533L12.4089 12.5116C13.8408 11.0797 16.1619 11.0797 17.5937 12.5116L25.3333 20.2507V29.3333H1.0667z";
const TRON = "M8.3333 11.3333a1.6666 1.6666 0 1 0 0-3.3333 1.6666 1.6666 0 0 0 0 3.3333";
const trong = (khung) => den("khung", `M-53.3333-53.3333h130.6667v130.6667h-130.6667z${khung}`, 'fill-rule="evenodd"');
// Mặt trời khuất sau núi, chừa một khe để ở một màu không dính vào sườn núi.
const matTroi = (nui, khe, c, troi = "troi") => khoet(den("nui", nui, `stroke="#000" stroke-width="${khe}"`), mang(troi, TRON, c), "t");
export default {
  y: "Mặt trời lặn xuống khuất dần sau sườn núi, núi sụt theo, rồi mặt trời mọc vút lên theo cung và núi trồi theo sau, khung chỉ nhún nhẹ",
  spec: spec(900, {
    root: { o: "12 21.3333", ty: "210O .6667, 480G -.5333, 700G 0" },
    troi: { o: "16.6667 12.6667", r: "220G -37, 260L -37, 520O 9, 740G 0" },
    troid: { o: "16.6667 12.6667", r: "220G -44, 260L -44, 520O 9, 740G 0" },
    nui: { o: "12 20", ty: "20G 0, 210O 2, 300L 2, 560O -.8, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: khoet(trong(KHUNG), net("nui", SUON, 2)) + matTroi(NUI, 4.9333, 2) + net("khung", KHUNG),
    "outline-duo": khoet(trong(KHUNG), mang("nui", TROID, 2, 'opacity=".3"') + net("nui", SUON)) + matTroi(NUI, 4.9333, 1) + net("khung", KHUNG),
    fill: khoet(trong(KHUNG), mang("nui", NUIF, 2)) + matTroi(NUIF, 2.9333, 2) + mang("khung", VIEN),
    "fill-duo": mang("khung", TROI, 2, 'opacity=".4"') + khoet(trong(TROI), mang("nui", NUID)) + matTroi(NUID, 2.9333, 1, "troid"),
  },
};
