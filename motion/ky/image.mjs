import { spec, net, mang, khoet, den } from "./_dung.mjs";
const KHUNG = "M4.75 2.75h8.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2z", TROI = "M4.75 2h8.5a2.75 2.75 0 0 1 2.75 2.75v8.5a2.75 2.75 0 0 1-2.75 2.75h-8.5a2.75 2.75 0 0 1-2.75-2.75v-8.5a2.75 2.75 0 0 1 2.75-2.75z";
const VIEN = "M13.25 16H4.75c-1.517 0-2.75-1.233-2.75-2.75V4.75c0-1.517 1.233-2.75 2.75-2.75H13.25c1.517 0 2.75 1.233 2.75 2.75V13.25c0 1.517-1.233 2.75-2.75 2.75ZM4.75 3.5c-.689 0-1.25.561-1.25 1.25V13.25c0 .689.561 1.25 1.25 1.25H13.25c.689 0 1.25-.561 1.25-1.25V4.75c0-.689-.561-1.25-1.25-1.25H4.75Z";
// Sườn núi vẽ dài thêm theo đúng độ dốc ra ngoài hai mép khung rồi cắt theo khung, nên núi lên xuống mà chân núi luôn liền khung.
const SUON = "M1.4 17.351L9.836 8.914c.781-.781 2.047-.781 2.828 0L19 15.25", NUI = SUON + "V22H1.4z", TROID = SUON + "V-6H1.4z"; // TROID: nền trời đi theo sườn núi
const NUIF = "M.8 16.889L9.305 8.384c1.073-1.072 2.817-1.072 3.889 0L19 14.189V22H.8z", NUID = "M.8 17.89L9.30667 9.38367C10.3806 8.30977 12.1214 8.30977 13.1953 9.38367L19 15.188V22H.8z";
const TRON = "M6.25 8.5a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5";
const trong = (khung) => den("khung", `M-40-40h98v98h-98z${khung}`, 'fill-rule="evenodd"');
// Mặt trời khuất sau núi, chừa một khe để ở một màu không dính vào sườn núi.
const matTroi = (nui, khe, c, troi = "troi") => khoet(den("nui", nui, `stroke="#000" stroke-width="${khe}"`), mang(troi, TRON, c), "t");
export default {
  y: "Mặt trời lặn xuống khuất dần sau sườn núi, núi sụt theo, rồi mặt trời mọc vút lên theo cung và núi trồi theo sau, khung chỉ nhún nhẹ",
  spec: spec(900, {
    root: { o: "9 16", ty: "210O .5, 480G -.4, 700G 0" },
    troi: { o: "12.5 9.5", r: "220G -37, 260L -37, 520O 9, 740G 0" },
    troid: { o: "12.5 9.5", r: "220G -44, 260L -44, 520O 9, 740G 0" },
    nui: { o: "9 15", ty: "20G 0, 210O 1.5, 300L 1.5, 560O -.6, 780G 0" },
  }, { tron: true }),
  ve: {
    outline: khoet(trong(KHUNG), net("nui", SUON, 2)) + matTroi(NUI, 3.7, 2) + net("khung", KHUNG),
    "outline-duo": khoet(trong(KHUNG), mang("nui", TROID, 2, 'opacity=".3"') + net("nui", SUON)) + matTroi(NUI, 3.7, 1) + net("khung", KHUNG),
    fill: khoet(trong(KHUNG), mang("nui", NUIF, 2)) + matTroi(NUIF, 2.2, 2) + mang("khung", VIEN),
    "fill-duo": mang("khung", TROI, 2, 'opacity=".4"') + khoet(trong(TROI), mang("nui", NUID)) + matTroi(NUID, 2.2, 1, "troid"),
  },
};
