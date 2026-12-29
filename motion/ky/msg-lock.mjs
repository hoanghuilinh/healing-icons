import { spec, net, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron } from "./msg-check.mjs";
const KHOA = "M16.25 13.75H12.25C11.698 13.75 11.25 14.198 11.25 14.75V16.25C11.25 16.802 11.698 17.25 12.25 17.25H16.25C16.802 17.25 17.25 16.802 17.25 16.25V14.75C17.25 14.198 16.802 13.75 16.25 13.75Z", CANG = "M12.75 13.75V12.25C12.75 11.422 13.422 10.75 14.25 10.75C15.078 10.75 15.75 11.422 15.75 12.25V13.75";
const KHOAT = "M12.25 13h4A1.75 1.75 0 0 1 18 14.75v1.5A1.75 1.75 0 0 1 16.25 18h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 13";
// Lỗ quanh khoá có hai bản: một đi theo khoá, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để nền không lòi lúc khoá nhấc.
const lo = (day, a = "cang", b = "khoa") => [[a, CANG], [b, KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${day}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
// Khoá chạm mép phải và đáy 18: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M1.75 9C1.75 4.996 4.996 1.75 9 1.75C12.8359 1.75 15.9762 4.72922 16.233 8.5C16.2348 8.52649 16.2365 8.55734 16.238 8.59048C16.2474 8.79414 16.0478 8.9521 15.8638 8.86423C15.375 8.63074 14.8277 8.5 14.25 8.5C12.2614 8.5 10.6336 10.049 10.5078 12.0059C9.60138 12.5826 9 13.5961 9 14.75V16.2344C8.543 16.2344 8.095 16.207 7.662 16.125C6.647 15.933 5.872 15.559 5.383 15.277C4.647 15.753 3 16.318 1.75 16.25C2.67 15.329 3.153 13.423 2.723 12.617C2.108 11.552 1.75 10.319 1.75 9Z";
const B = {
  khung: "M16.1951 8.2153C15.8034 4.5813 12.7383 1.75 9 1.75C4.996 1.75 1.75 4.9961 1.75 9C1.75 10.3188 2.10801 11.552 2.72301 12.6169C3.15301 13.4228 2.67 15.3291 1.75 16.25C3 16.3179 4.647 15.7529 5.383 15.2769C5.872 15.5591 6.647 15.9331 7.662 16.125C7.8533 16.1611 8.0535 16.1675 8.25 16.186",
  ho: lo(4.5) + lo(4.2, "than", "than"),
  phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
  phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
};
export default {
  y: "Càng khoá bật mở giật cả ổ khoá nhấc lên, hích bong bóng tròn lăn quanh tâm, rồi càng sập xuống khoá lại, khoá lún một nhịp, bong bóng lăn trả và yên",
  spec: spec(880, {
    khoa: { o: "14.25 18", tx: "2L -.15, 60G -.3, 440L -.3, 525O -.4, 565L -.4, 700G -.3, 800G -.15, 878L -.15, 879L 0", ty: "2L -.15, 60G -.3, 150L -.3, 300O -.77, 380G -.77, 455F -.3, 700L -.3, 800G -.15, 878L -.15, 879L 0", sy: "120O .87, 370G 1, 455L 1, 525O .85, 565G .87, 720G 1" },
    cang: { o: "15.75 13.75", up: "khoa", r: "120G 0, 327P 27, 380G 25, 455F 0" },
    // Lăn sang trái xa hơn mẫu chung để đầu nét dưới không chạm cạnh trái ổ khoá.
    than: { ...lanThan(175), r: "175G 0, 325O -8, 410G -8, 590G 4, 740G 0", tx: "175G 0, 325O -.8, 410G -.8, 590G .15, 740G 0", ty: "175G 0, 325O -.35, 410G -.35, 590G 0" },
  }, { tron: true }),
  ve: { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) },
};
