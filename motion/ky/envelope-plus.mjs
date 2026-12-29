import { spec, net, mang, mo, khoet } from "./_dung.mjs";
const NAP = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75", KHUNG = "M16.25 9.627V5.25a2 2 0 0 0-2-2H3.75a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h4.677", CONG = "M13.75 11.25v5M16.25 13.75h-5";
// Lớp nhạt và mảng đặc của nắp chia hai: phần trên đứng yên, phần nhọn dưới động.
const TREN = "M14.25 3.25H3.75A2 2 0 0 0 1.84 4.65L8.517 8.083c.301.166.665.166.966 0L16.16 4.65A2 2 0 0 0 14.25 3.25", DUOI = "M1.75 5.75 8.517 9.483c.301.166.665.166.966 0L16.25 5.75 15.7 4.6H2.3z";
const KHUNGT = "M3.75 2.5A2.75 2.75 0 0 0 1 5.25v7.5a2.75 2.75 0 0 0 2.75 2.75h4.677a.75.75 0 0 0 0-1.5H3.75c-.689 0-1.25-.561-1.25-1.25V5.121l5.654 3.12a1.76 1.76 0 0 0 1.692 0L15.5 5.121v4.506a.75.75 0 0 0 1.5 0V5.25a2.75 2.75 0 0 0-2.75-2.75z", NAPT = "M1.8 6.135 8.154 9.641c.265.146.556.219.846.219s.581-.073.846-.219L16.2 6.135V4.2H1.8z";
const THAND = "M3.75 2.5h10.5A2.75 2.75 0 0 1 17 5.25v8.5h-2.5v1.75H3.75A2.75 2.75 0 0 1 1 12.75v-7.5A2.75 2.75 0 0 1 3.75 2.5", TREND = "M1.05 4.72A2.75 2.75 0 0 1 3.75 2.5h10.5a2.75 2.75 0 0 1 2.7 2.22z", NAPD = "M1.031 4.835 8.155 8.765a1.75 1.75 0 0 0 1.69 0l7.124-3.93L15.9 3.9H2.1z";
// Fill Duo: khoảng hở 1,5 quanh dấu cộng đi theo dấu.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích phong bì ngả ra, nắp thư hé lên, rồi dấu đáp và phong bì khép lại",
  spec: spec(860, {
    cong: { o: "13.75 13.75", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .86, 330O 1.12, 500F 1" },
    than: { o: "3.5 15.5", r: "190G 0, 370O -4, 430G -3.8, 560F .8, 760G 0" },
    // Nắp ở bản nét trượt theo hai cạnh bên để nét không mỏng; ở bản đặc thì gập quanh nếp gấp.
    nap: { o: "9 5.75", up: "than", ty: "190G 0, 370O -1.3, 430G -1.25, 560F .15, 740G 0", sx: "190G 1, 370O .98, 430G .98, 560F 1" },
    napd: { o: "9 4.7", up: "than", sy: "190G 1, 370O .71, 430G .72, 560F 1.03, 740G 1" },
  }, { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("than", KHUNG) + net("cong", CONG, 2),
    "outline-duo": mo(0.3, mang("than", TREN, 2), mang("nap", DUOI, 2)) + net("nap", NAP) + net("than", KHUNG) + net("cong", CONG),
    fill: mang("than", KHUNGT) + mang("napd", NAPT) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("than", THAND, 2, 'opacity=".4"')) + mang("than", TREND) + mang("napd", NAPD) + net("cong", CONG),
  },
};
