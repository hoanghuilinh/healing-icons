import { spec, net, mang, mo, khoet } from "./_dung.mjs";
const NAP = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667", KHUNG = "M21.6667 12.836V7a2.6667 2.6667 0 0 0-2.6667-2.6667H5a2.6667 2.6667 0 0 0-2.6667 2.6667v10a2.6667 2.6667 0 0 0 2.6667 2.6667h6.236", CONG = "M18.3333 15v6.6667M21.6667 18.3333h-6.6667";
// Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const TREN = "M19 4.3333H5A2.6667 2.6667 0 0 0 2.4533 6.2L11.356 10.7773c.4013.2213.8867.2213 1.288 0L21.5467 6.2A2.6667 2.6667 0 0 0 19 4.3333", DUOI = "M2.3333 7.6667 11.356 12.644c.4013.2213.8867.2213 1.288 0L21.6667 7.6667 20.9333 6.1333H3.0667z";
const KHUNGT = "M5 3.3333A3.6667 3.6667 0 0 0 1.3333 7v10a3.6667 3.6667 0 0 0 3.6667 3.6667h6.236a1 1 0 0 0 0-2H5c-.9187 0-1.6667-.748-1.6667-1.6667V6.828L12 10.5333L20.6667 6.828v6.008a1 1 0 0 0 2 0V7a3.6667 3.6667 0 0 0-3.6667-3.6667z", NAPT = "M2.4 8.18 10.872 12.8547c.3533.1947.7413.292 1.128.292s.7747-.0973 1.128-.292L21.6 8.18V5.6H2.4z";
const THAND = "M5 3.3333h14A3.6667 3.6667 0 0 1 22.6667 7v11.3333h-3.3333v2.3333H5A3.6667 3.6667 0 0 1 1.3333 17v-10A3.6667 3.6667 0 0 1 5 3.3333", TREND = "M1.4 6.2933A3.6667 3.6667 0 0 1 5 3.3333h14a3.6667 3.6667 0 0 1 3.6 2.96z", NAPD = "M1.3747 6.4467 10.8733 11.6867a2.3333 2.3333 0 0 0 2.2533 0l9.4987-5.24L21.2 5.2H2.8z";
// Fill Duo: khoảng hở 1,5 quanh dấu cộng đi theo dấu.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích phong bì ngả ra, nắp thư hé lên, rồi dấu đáp và phong bì khép lại",
  spec: spec(860, {
    cong: { o: "18.3333 18.3333", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .86, 330O 1.12, 500F 1" },
    than: { o: "4.6667 20.6667", r: "190G 0, 370O -4, 430G -3.8, 560F .8, 760G 0" },
    // Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp.
    nap: { o: "12 7.6667", up: "than", ty: "190G 0, 370O -1.7333, 430G -1.6667, 560F .2, 740G 0", sx: "190G 1, 370O .98, 430G .98, 560F 1" },
    napd: { o: "12 6.2667", up: "than", sy: "190G 1, 370O .71, 430G .72, 560F 1.03, 740G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", KHUNG) + net("cong", CONG, 2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", KHUNG) + net("cong", CONG),
    fill: mang("than", KHUNGT) + mang("napd", NAPT) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + net("cong", CONG),
  },
};
