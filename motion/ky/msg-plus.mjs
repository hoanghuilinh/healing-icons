import { spec, net, mang, khoet } from "./_dung.mjs";
import { lanThan, bongTron } from "./msg-check.mjs";
const CONG = "M19.6667 16.3333V23M23 19.6667H16.3333";
const lo = (part, day) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${day}" stroke-linecap="round" d="${CONG}"/>`;
// Dấu to nhất lúc đang chéo góc, nhấc lên cùng lúc bong bóng lăn để đầu nét dưới không chạm. Dấu chạm mép phải và đáy 24: giữ lùi vào trong tới sát lúc hết.
// Lỗ quanh dấu có hai bản: một đi theo dấu, một đi theo thân (hẹp hơn chút để hình nghỉ không đổi), để mép thân không lòi mũi nhọn lúc dấu nhỏ hay nhấc.
// Nền Outline Duo lấy đúng nền gốc đã khoét sẵn, đi theo thân, để không lòi khỏi hai đầu nét lúc dấu nhỏ hay nhấc.
const NEN = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.1848 21.6667 14.0341 21.6979 13.7185 21.1383C13.4733 20.7036 13.3333 20.2015 13.3333 19.6667C13.3333 18.0099 14.6765 16.6667 16.3333 16.6667H16.6667V16.3333C16.6667 14.6765 18.0099 13.3333 19.6667 13.3333C20.2024 13.3333 20.7053 13.4739 21.1407 13.7199C21.6667 13.9063 21.588 13.6041 21.588 13.2395C21.6399 12.8337 21.6667 12.42 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333Z";
const B = {
  khung: "M21.6207 12.8548C21.6485 12.5732 21.6667 12.2891 21.6667 12C21.6667 6.6615 17.3387 2.3333 12 2.3333C6.6613 2.3333 2.3333 6.6615 2.3333 12C2.3333 13.7584 2.8107 15.4027 3.6307 16.8225C4.204 17.8971 3.56 20.4388 2.3333 21.6667C4 21.7572 6.196 21.0039 7.1773 20.3692C7.8293 20.7455 8.8627 21.2441 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C12.2889 21.6667 12.5732 21.6484 12.8549 21.6208",
  ho: lo("cong", 6) + lo("than", 5.6),
  phu: (c) => net("cong", CONG, c),
};
export default {
  y: "Dấu cộng vặn ngược lấy đà, xoay bật một phần tư vòng hích bong bóng tròn lăn quanh tâm, đuôi quất theo, lăn trả một lần rồi cả hai yên",
  spec: spec(860, {
    cong: { o: "19.6667 19.6667", deu: 90, r: "140O -24, 170G -24, 360S 95, 440G 97, 550G 88.5, 690G 90", s: "140O .86, 170G .86, 365S 1.06, 440G 1.06, 570G .97, 710G 1", tx: "2L -.1333, 170G -.1333, 330G -.3333, 440G -.3333, 570G -.16, 858L -.16, 859L 0", ty: "2L -.1333, 140O .2, 170G .2, 330S -1.48, 440G -1.48, 570G -.04, 710G -.16, 858L -.16, 859L 0" },
    than: { ...lanThan(255), tx: "255G 0, 405O -.8, 455G -.8, 635G .2, 795G 0" },
  }, { tron: true }),
  ve: { ...bongTron(B), "outline-duo": khoet(B.ho, mang("than", NEN, 2, 'opacity=".3"')) + net("than", B.khung) + B.phu(1) },
};
