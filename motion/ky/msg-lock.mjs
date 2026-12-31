import { spec, net, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron } from "./msg-check.mjs";
const KHOA = "M21.6667 18.3333H16.3333C15.5973 18.3333 15 18.9307 15 19.6667V21.6667C15 22.4027 15.5973 23 16.3333 23H21.6667C22.4027 23 23 22.4027 23 21.6667V19.6667C23 18.9307 22.4027 18.3333 21.6667 18.3333Z", CANG = "M17 18.3333V16.3333C17 15.2293 17.896 14.3333 19 14.3333C20.104 14.3333 21 15.2293 21 16.3333V18.3333";
const KHOAT = "M16.3333 17.3333h5.3333A2.3333 2.3333 0 0 1 24 19.6667v2A2.3333 2.3333 0 0 1 21.6667 24h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 17.3333";
// Lỗ quanh khoá có hai bản: một đi theo khoá, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để nền không lòi lúc khoá nhấc.
const lo = (day, a = "cang", b = "khoa") => [[a, CANG], [b, KHOA]].map(([p, d]) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${day}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`).join("");
// Khoá chạm mép phải và đáy 24: lúc động giữ lùi vào trong, nhất là khi thân khoá bẹp phình ngang.
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M2.3333 12C2.3333 6.6613 6.6613 2.3333 12 2.3333C17.1145 2.3333 21.3016 6.3056 21.644 11.3333C21.6464 11.3687 21.6487 11.4098 21.6507 11.454C21.6632 11.7255 21.3971 11.9361 21.1517 11.819C20.5 11.5077 19.7703 11.3333 19 11.3333C16.3485 11.3333 14.1781 13.3987 14.0104 16.0079C12.8018 16.7768 12 18.1281 12 19.6667V21.6459C11.3907 21.6459 10.7933 21.6093 10.216 21.5C8.8627 21.244 7.8293 20.7453 7.1773 20.3693C6.196 21.004 4 21.7573 2.3333 21.6667C3.56 20.4387 4.204 17.8973 3.6307 16.8227C2.8107 15.4027 2.3333 13.7587 2.3333 12Z";
const B = {
  khung: "M21.5935 10.9537C21.0712 6.1084 16.9844 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.4711 21.5481 10.738 21.5567 11 21.5813",
  ho: lo(6) + lo(5.6, "than", "than"),
  phu: (c) => (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c),
  phut: (c) => net("cang", CANG, c) + mang("khoa", KHOAT, c),
};
export default {
  y: "Càng khoá bật mở giật cả ổ khoá nhấc lên, hích bong bóng tròn lăn quanh tâm, rồi càng sập xuống khoá lại, khoá lún một nhịp, bong bóng lăn trả và yên",
  spec: spec(880, {
    khoa: { o: "19 24", tx: "2L -.1333, 60G -.4, 440L -.4, 525O -.5333, 565L -.5333, 700G -.4, 800G -.1733, 878L -.1733, 879L 0", ty: "2L -.1333, 60G -.4, 150L -.4, 300O -1.0267, 380G -1.0267, 455F -.4, 700L -.4, 800G -.1733, 878L -.1733, 879L 0", sy: "120O .87, 370G 1, 455L 1, 525O .85, 565G .87, 720G 1" },
    cang: { o: "21 18.3333", up: "khoa", r: "120G 0, 330P 45, 380L 45, 455F 0" },
    // Lăn sang trái xa hơn mẫu chung để đầu nét dưới không chạm cạnh trái ổ khoá.
    than: { ...lanThan(175), r: "175G 0, 325O -8, 410G -8, 590G 4, 740G 0", tx: "175G 0, 325O -1.0667, 410G -1.0667, 590G .2, 740G 0", ty: "175G 0, 325O -.4667, 410G -.4667, 590G 0" },
  }, { tron: true }),
  ve: { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) },
};
