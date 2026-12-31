import { spec, net, mang, khoet } from "./_dung.mjs";
const NHA = "M4.1933 7.9333L11.1933 2.6133C11.6707 2.2507 12.3307 2.2507 12.8067 2.6133L19.8067 7.9333C20.1387 8.1853 20.3333 8.5787 20.3333 8.9947V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V8.9947C3.6667 8.5773 3.8613 8.1853 4.1933 7.9333Z";
const NHAT = "M13.4121 1.8175C12.5777 1.1821 11.4226 1.1832 10.5884 1.8171L3.5887 7.1368C3.0079 7.5779 2.6667 8.2649 2.6667 8.9946V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V8.9946C21.3333 8.2667 20.9931 7.5786 20.4117 7.1371L13.4121 1.8175Z";
const CONG = "M12 10.3333V17M15.3333 13.6667H8.6667";
// Ở bản tô, dấu cộng là lỗ khoét thủng trong nhà: lỗ xoay và nhảy đúng như dấu ở ba style kia.
const LO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay một phần tư vòng nảy lên đội mái, cả nhà nhấc khỏi mặt đất rồi đáp xuống lún nhẹ",
  spec: spec(860, {
    cong: { o: "12 13.6667", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .84, 330O 1.18, 500F 1", ty: "140O .6667, 330O -2, 500F 0" },
    nha: { o: "12 22.6667", ty: "250L 0, 380O -1.0667, 420G -1, 520F 0", sy: "250L 1, 370O 1.01, 515F 1, 590O .93, 720G 1.012, 820G 1", sx: "515L 1, 590O 1.025, 720G 1" },
  }),
  ve: {
    outline: net("nha", NHA) + net("cong", CONG, 2),
    "outline-duo": mang("nha", NHA, 2, 'opacity=".3"') + net("nha", NHA) + net("cong", CONG),
    fill: khoet(LO, mang("nha", NHAT)),
    "fill-duo": mang("nha", NHAT, 2, 'opacity=".4"') + net("cong", CONG),
  },
};
