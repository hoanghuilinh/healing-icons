import { spec, net, mang, AN } from "./_dung.mjs";
const KHUNG = "M4.25 3.25h9.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h9.5c1.5166,0,2.75-1.2334,2.75-2.75V5.25c0-1.5166-1.2334-2.75-2.75-2.75Zm0,12.5H4.25c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12v6.25c0,.6895-.5605,1.25-1.25,1.25Z", K1 = "m5.75,4c-.4141,0-.75-.3359-.75-.75V1.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v2c0,.4141-.3359.75-.75.75Z", K2 = "m12.25,4c-.4141,0-.75-.3359-.75-.75V1.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v2c0,.4141-.3359.75-.75.75Z";
const TOD = "m1.5,5.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h9.5c1.5193,0,2.75-1.2314,2.75-2.75V5.5H1.5Z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
// 5 chấm ngày chỉ có lúc chạy (hình nghỉ không có), đặt giữa lòng lịch, cách nhau 3,25.
const NGAY = [[5.75, 9.75], [9, 9.75], [12.25, 9.75], [5.75, 12.75], [9, 12.75]];
const cham = (m = 1) => NGAY.map(([x, y], i) => mang(`n${i}`, `M${x - 0.9} ${y}a.9 .9 0 1 0 1.8 0a.9 .9 0 1 0-1.8 0`, m, AN)).join("");
// Chấm i bật ra theo thứ tự, đứng yên một nhịp cho mắt đọc, rồi thu lại cũng theo thứ tự.
const ngay = Object.fromEntries(NGAY.map(([x, y], i) => { const a = 200 + i * 60, b = 640 + i * 35; return [`n${i}`, { o: `${x} ${y}`, s: `1L 0, ${a}L 0, ${a + 170}P 1, ${b}L 1, ${b + 130}G 0`, op: `${a - 1}L 0, ${a}L 1, ${b + 129}L 1, ${b + 130}L 0` }]; }));
export default {
  y: "Hai vòng treo nhấc lên rồi sập xuống, các ngày lần lượt bật ra trên tờ lịch, rồi thu lại theo thứ tự",
  spec: spec(960, {
    root: { o: "9 16.5", ty: "120G 1.1, 300G 1.1, 420O -.15, 540G 0", sy: "310G 1, 390O .97, 540G 1" },
    v1: { o: "5.75 3.25", ty: "60G 0, 180O -1.35, 210G -1.35, 300F .1, 390G 0" },
    v2: { o: "12.25 3.25", ty: "120G 0, 240O -1.35, 270G -1.35, 360F .1, 450G 0" },
    ...ngay,
  }),
  ve: {
    outline: net("v1", V1, 2) + net("v2", V2, 2) + net("khung", KHUNG) + cham(),
    "outline-duo": mang("khung", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("khung", KHUNG) + cham(),
    fill: mang("v1", K1, 2) + mang("v2", K2, 2) + mang("khung", KHOI) + cham(),
    "fill-duo": mang("khung", TOD, 2, 'opacity=".4"') + mang("khung", DAUD) + mang("v1", D1) + mang("v2", D2) + cham(),
  },
};
