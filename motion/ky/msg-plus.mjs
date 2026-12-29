import { spec, net, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron } from "./msg-check.mjs";
const CONG = "M14.75 12.25V17.25M17.25 14.75H12.25";
const lo = (part, day) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${day}" stroke-linecap="round" d="${CONG}"/>`;
// Dấu to nhất lúc đang chéo góc, nhấc lên cùng lúc bong bóng lăn để đầu nét dưới không chạm. Dấu chạm mép phải và đáy 18: giữ lùi vào trong tới sát lúc hết.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép thân không lòi mũi nhọn lúc dấu nhỏ hay nhấc.
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.75 10.319 2.108 11.552 2.723 12.617C3.153 13.423 2.67 15.329 1.75 16.25C3 16.318 4.647 15.753 5.383 15.277C5.872 15.559 6.647 15.933 7.662 16.125C8.095 16.207 8.543 16.25 9 16.25C9.13858 16.25 10.5256 16.2734 10.2889 15.8537C10.105 15.5277 10 15.1511 10 14.75C10 13.5074 11.0074 12.5 12.25 12.5H12.5V12.25C12.5 11.0074 13.5074 10 14.75 10C15.1518 10 15.529 10.1054 15.8555 10.2899C16.25 10.4297 16.191 10.2031 16.191 9.92963C16.2299 9.62525 16.25 9.31497 16.25 9C16.25 4.996 13.004 1.75 9 1.75Z";
const B = {
  khung: "M16.2155 9.64111C16.2364 9.42991 16.25 9.2168 16.25 9C16.25 4.9961 13.004 1.75 9 1.75C4.996 1.75 1.75 4.9961 1.75 9C1.75 10.3188 2.10801 11.552 2.72301 12.6169C3.15301 13.4228 2.67 15.3291 1.75 16.25C3 16.3179 4.647 15.7529 5.383 15.2769C5.872 15.5591 6.647 15.9331 7.662 16.125C8.095 16.207 8.543 16.25 9 16.25C9.2167 16.25 9.4299 16.2363 9.6412 16.2156",
  ho: lo("cong", 4.5) + lo("than", 4.2),
  phu: (c) => net("cong", CONG, c),
};
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng tròn lăn quanh tâm, đuôi quất theo, lăn trả một lần rồi cả hai yên",
  spec: spec(860, {
    cong: { o: "14.75 14.75", deu: 90, r: "140O -24, 170G -24, 360S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 365S 1.06, 440G 1.06, 570G .97, 710G 1", tx: "2L -.1, 170G -.1, 330G -.25, 440G -.25, 570G -.12, 858L -.12, 859L 0", ty: "2L -.1, 140O .15, 170G .15, 330S -1.11, 440G -1.11, 570G -.03, 710G -.12, 858L -.12, 859L 0" },
    than: { ...lanThan(255), tx: "255G 0, 405O -.6, 455G -.6, 635G .15, 795G 0" },
  }, { tron: true }),
  ve: { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) },
};
