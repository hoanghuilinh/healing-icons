import { spec, net, mang, khoet } from "./_dung.mjs";
const NHA = "M3.14499 5.94999L8.39499 1.96C8.75299 1.688 9.24801 1.688 9.60501 1.96L14.855 5.94999C15.104 6.13899 15.25 6.434 15.25 6.746V14.25C15.25 15.355 14.355 16.25 13.25 16.25H4.75C3.645 16.25 2.75 15.355 2.75 14.25V6.746C2.75 6.433 2.89599 6.13899 3.14499 5.94999Z";
const NHAT = "M10.0591 1.36311C9.4333 0.886554 8.56694 0.88743 7.94127 1.3628L2.69155 5.35258C2.2559 5.68344 2 6.19865 2 6.74598V14.25C2 15.7692 3.23079 17 4.75 17H13.25C14.7692 17 16 15.7692 16 14.25V6.74598C16 6.20006 15.7448 5.68397 15.3088 5.35286L10.0591 1.36311Z";
const CONG = "M9 7.75V12.75M11.5 10.25H6.5";
// Ở bản tô, dấu cộng là lỗ khoét thủng trong nhà: lỗ xoay và nhảy đúng như dấu ở ba style kia.
const LO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay một phần tư vòng nảy lên đội mái, cả nhà nhấc khỏi mặt đất rồi đáp xuống lún nhẹ",
  spec: spec(860, {
    cong: { o: "9 10.25", deu: 90, r: "140O -32, 440G 97, 600G 90", s: "140O .84, 330O 1.18, 500F 1", ty: "140O .5, 330O -1.5, 500F 0" },
    nha: { o: "9 17", ty: "250L 0, 380O -.8, 420G -.75, 520F 0", sy: "250L 1, 370O 1.01, 515F 1, 590O .93, 720G 1.012, 820G 1", sx: "515L 1, 590O 1.025, 720G 1" },
  }),
  ve: {
    outline: net("nha", NHA) + net("cong", CONG, 2),
    "outline-duo": mang("nha", NHA, 2, 'opacity=".3"') + net("nha", NHA) + net("cong", CONG),
    fill: khoet(LO, mang("nha", NHAT)),
    "fill-duo": mang("nha", NHAT, 2, 'opacity=".4"') + net("cong", CONG),
  },
};
