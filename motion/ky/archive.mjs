import { spec, net, mang, mo } from "./_dung.mjs";
const NAP = "M15.25 10.25V4.75c0-1.104-.895-2-2-2H4.75c-1.105 0-2 .896-2 2v5.5", KHAY = "M11.25 10.25v1c0 .552-.448 1-1 1h-2.5c-.552 0-1-.448-1-1v-1H2.75v3c0 1.104.895 2 2 2H13.25c1.105 0 2-.896 2-2v-3h-4Z";
const NEN = "M6.74475 10.25H2.75V13.25C2.75 14.3546 3.64543 15.25 4.75 15.25H13.25C14.3546 15.25 15.25 14.3546 15.25 13.25V10.25H11.227V11.2329C11.227 11.7852 10.7793 12.2329 10.227 12.2329H7.74475C7.19247 12.2329 6.74475 11.7852 6.74475 11.2329V10.25Z";
// Fill: nắp là vòm nét dày, khay là khối đặc có khe; góc khay bo tròn nằm gọn dưới chân nắp nên lúc nghỉ liền một khối.
const KHAYT = "M2.75 9.5H6.25c.414 0 .75.336.75.75v1.5c0 .138.112.25.25.25h3.5c.138 0 .25-.112.25-.25v-1.5c0-.414.336-.75.75-.75h3.5a.75.75 0 0 1 .75.75V13.25A2.75 2.75 0 0 1 13.25 16H4.75A2.75 2.75 0 0 1 2 13.25V10.25a.75.75 0 0 1 .75-.75Z";
// Fill Duo: nền mờ tách làm hai, tấm nắp đi theo nắp, ô khe đứng yên trong khay.
const NAPD = "M2 4.75A2.75 2.75 0 0 1 4.75 2h8.5A2.75 2.75 0 0 1 16 4.75V11a.75.75 0 0 1-.75.75H2.75A.75.75 0 0 1 2 11z", KHED = "M5.5 11H12.5V14.5H5.5z", KHAYD = "M12 11H16V13.25C16 14.767 14.767 16 13.25 16H4.75C3.233 16 2 14.767 2 13.25V11H6C6.414 11 6.75 11.336 6.75 11.75V13.25C6.75 13.388 6.862 13.5 7 13.5H11C11.138 13.5 11.25 13.388 11.25 13.25V11.75C11.25 11.336 11.586 11 12 11Z";
export default {
  y: "Hộp lún xuống lấy đà, nắp hộp nhấc bổng lên hơi nghiêng rồi đậy sập, khay và khe nhãn nhún theo",
  spec: spec(900, {
    // Nắp luôn tì trên mép khay: khay co bao nhiêu ở y 10,25 thì nắp hạ đúng bấy nhiêu.
    root: { o: "9 16", ty: "140O 1.7, 526L 1.7, 740G 0" },
    khay: { o: "9 16", sy: "140O .9, 280O 1, 526L 1, 600O .86, 740G 1.035, 860G 1" },
    nap: { o: "9 10.25", ty: "140O .575, 340O -3.2, 410G -3.2, 526F 0, 600O .805, 740G -.2, 860G 0", r: "140G 0, 340O -4, 410G -4, 526F 0" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP, 2) + net("khay", KHAY),
    "outline-duo": mang("khay", NEN, 2, 'opacity=".3"') + net("nap", NAP) + net("khay", KHAY),
    fill: net("nap", NAP) + mang("khay", KHAYT),
    "fill-duo": mo(0.4, mang("nap", NAPD, 2), mang("khay", KHED, 2)) + mang("khay", KHAYD),
  },
};
