import { spec, net, mang, khoet } from "./_dung.mjs";
const VO = "M9 1.75C6.377 1.75 4.25 3.877 4.25 6.5V10.75C4.25 11.855 3.355 12.75 2.25 12.75H15.75C14.645 12.75 13.75 11.855 13.75 10.75V9.25", LAC = "M10.5 15.3843C10.2005 15.9018 9.6409 16.25 9 16.25C8.3591 16.25 7.7995 15.9018 7.5 15.3843", CONG = "M13.75 1.25V6.25M16.25 3.75H11.25";
const NEN = "M9.55859 2.23828C9.20139 2.63656 9 3.1729 9 3.75C9 4.99264 10.0074 6.00001 11.25 6.00001H11.5V6.25001C11.5 7.49265 12.5074 8.50001 13.75 8.50001V10.8131C13.75 11.9181 14.645 12.8131 15.75 12.8131H2.25C3.355 12.8131 4.25 11.9181 4.25 10.8131V6.50001C4.25 3.87701 6.377 1.75 9 1.75C9.19484 1.75 9.55859 1.6813 9.55859 2.23828Z";
const VOT = "M15.75 12c-.689 0-1.25-.561-1.25-1.25V6.5C14.5 3.467 12.033 1 9 1a5.506 5.506 0 0 0-5.5 5.5v4.25c0 .689-.561 1.25-1.25 1.25a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5", LACT = "M7.801 15a.5.5 0 0 0-.489.603C7.485 16.425 8.18 17 9.001 17s1.516-.575 1.689-1.397a.5.5 0 0 0-.489-.603z";
// Khoảng hở 1,5 quanh dấu cộng đi theo dấu, chuông đu phía sau nên không bao giờ dính vào dấu ở một màu.
// Mảng đen thứ hai che chỗ hai nét khoét chồng nhau, nếu không khi dấu nghiêng nhẹ sẽ lộ một sợi mảnh.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/><path data-part="cong" fill="#000" d="M11.53 2.5h4.44v3.75h-4.44zM11 1.53h5.5v4h-5.5z"/>`;
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích chuông đu nhẹ sang bên, quả lắc văng trễ theo sau rồi tắt dần",
  spec: spec(920, {
    cong: { o: "13.75 3.75", deu: 90, r: "140O -30, 440G 97, 600G 90", s: "140O .84, 330O 1.16, 500G .98, 640G 1", tx: "140O .2, 330O -.05, 500G 0", ty: "140O -.1, 330O .45, 500G 0" },
    vo: { o: "9 1.6", r: "210L 0, 385O 7, 560S -4.5, 720S 1.8, 860S 0" },
    lac: { o: "9 1.6", r: "230L 0, 450O 15, 630S -9, 780S 3.5, 900S 0" },
  }, { tron: true }),
  ve: {
    outline: net("vo", VO) + net("lac", LAC, 2) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("vo", NEN, 2, 'opacity=".3"')) + net("vo", VO) + net("lac", LAC) + net("cong", CONG),
    fill: khoet(HO, mang("vo", VOT)) + mang("lac", LACT, 2) + net("cong", CONG, 2),
    "fill-duo": khoet(HO, mang("vo", VOT, 2, 'opacity=".4"')) + mang("lac", LACT) + net("cong", CONG),
  },
};
