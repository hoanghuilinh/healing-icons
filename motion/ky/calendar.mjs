import { spec, net, mang, AN } from "./_dung.mjs";
const KHUNG = "M4.25 3.25h9.5a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-9.5a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2M2.25 6.75h13.5", V1 = "M5.75 3.25v-2", V2 = "M12.25 3.25v-2";
// Mép dưới tờ trên cùng, nằm trùng khít mép lịch lúc nghỉ. Chỉ dịch và nghiêng, không co, nên nét giữ nguyên độ dày.
const TO = "M2.25 13.75a2 2 0 0 0 2 2h9.5a2 2 0 0 0 2-2v-4", TOK = "M1.5 13.75a2.75 2.75 0 0 0 2.75 2.75h9.5a2.75 2.75 0 0 0 2.75-2.75v-4H15v4c0 .69-.56 1.25-1.25 1.25h-9.5C3.56 15 3 14.44 3 13.75z";
const KHOI = "m13.75,2.5H4.25c-1.5166,0-2.75,1.2334-2.75,2.75v8.5c0,1.5166,1.2334,2.75,2.75,2.75h9.5c1.5166,0,2.75-1.2334,2.75-2.75V5.25c0-1.5166-1.2334-2.75-2.75-2.75Zm0,12.5H4.25c-.6895,0-1.25-.5605-1.25-1.25v-6.25h12v6.25c0,.6895-.5605,1.25-1.25,1.25Z", K1 = "m5.75,4c-.4141,0-.75-.3359-.75-.75V1.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v2c0,.4141-.3359.75-.75.75Z", K2 = "m12.25,4c-.4141,0-.75-.3359-.75-.75V1.25c0-.4141.3359-.75.75-.75s.75.3359.75.75v2c0,.4141-.3359.75-.75.75Z";
const TOD = "m1.5,5.5v8.25c0,1.5186,1.2307,2.75,2.75,2.75h9.5c1.5193,0,2.75-1.2314,2.75-2.75V5.5H1.5Z";
const DAUD = "M4.25 2.5h9.5a2.75 2.75 0 0 1 2.75 2.75V6.5h-15V5.25A2.75 2.75 0 0 1 4.25 2.5", D1 = "M5 5V1.25a.75.75 0 0 1 1.5 0V5z", D2 = "M11.5 5V1.25a.75.75 0 0 1 1.5 0V5z";
// Chỉ thấy tờ lịch trong lòng lịch: lên quá vạch đầu lịch là khuất. Mặt nạ mang data-part="khung" để nhún theo lịch.
const TRONG = "M2 6h14v7.75A2.25 2.25 0 0 1 13.75 16h-9.5A2.25 2.25 0 0 1 2 13.75z";
const long = (to, trong = TRONG) => `<mask id="ID" maskUnits="userSpaceOnUse" x="-9" y="-9" width="36" height="36"><path data-part="khung" fill="#fff" d="${trong}"/></mask><g data-lop="" mask="url(#ID)">${to}</g>`;
// Góc trái bóc lên trước (nghiêng quanh góc phải), rồi cả tờ trượt lên khuất sau đầu lịch.
const LAT = { o: "15.75 13.75", r: "130G 0, 300O 11, 400G 9, 570G 0", sx: "130G 1, 280O 1.045, 570G 1", ty: "140G 0, 270O -1.3, 600G -9, 610L -9, 611L 0" };
export default {
  y: "Tờ lịch trên cùng bị bóc từ một góc rồi kéo vút lên khuất sau đầu lịch, vòng treo bị kéo nhấc lần lượt rồi rơi về chỗ",
  spec: spec(1040, {
    root: { o: "9 16.5", sy: "150G .88, 610G .88, 650O .85, 820G 1.02, 950G 1", sx: "150G 1.03, 650G 1.03, 820G .99, 950G 1" },
    to: { ...LAT, op: "1L 1, 605L 1, 605.6L 0" },
    tod: { ...LAT, ty: "140G 0, 270O -1.3, 600G -11, 610L -11, 611L 0", op: "130G 0, 260G .4, 605L .4, 605.6L 0" },
    v1: { o: "5.75 3.25", ty: "150G .1, 330G .1, 540O -1, 600G -1, 710F .3, 860G 0" },
    v2: { o: "12.25 3.25", ty: "150G .1, 390G .1, 600O -.85, 650G -.85, 770F .3, 920G 0" },
  }),
  ve: {
    outline: net("v1", V1, 2) + net("v2", V2, 2) + net("khung", KHUNG) + long(net("to", TO, 1, AN)),
    "outline-duo": mang("khung", "M2.25 5.25a2 2 0 0 1 2-2h9.5a2 2 0 0 1 2 2v1.5H2.25z", 2, 'opacity=".3"') + net("v1", V1) + net("v2", V2) + net("khung", KHUNG) + long(net("to", TO, 1, AN)),
    fill: mang("v1", K1, 2) + mang("v2", K2, 2) + mang("khung", KHOI) + long(mang("to", TOK, 1, AN)),
    "fill-duo": mang("khung", TOD, 2, 'opacity=".4"') + long(mang("tod", TOD, 2, AN), TOD) + mang("khung", DAUD) + mang("v1", D1) + mang("v2", D2),
  },
};
