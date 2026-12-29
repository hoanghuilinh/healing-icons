import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUOC = "M10.25 2.25H4.25C3.14543 2.25 2.25 3.14543 2.25 4.25V10.25C2.25 11.3546 3.14543 12.25 4.25 12.25H10.25C11.3546 12.25 12.25 11.3546 12.25 10.25V4.25C12.25 3.14543 11.3546 2.25 10.25 2.25Z", TRUOCT = "M10.25 1.5H4.25C2.7334 1.5 1.5 2.7334 1.5 4.25V10.25C1.5 11.7666 2.7334 13 4.25 13H10.25C11.7666 13 13 11.7666 13 10.25V4.25C13 2.7334 11.7666 1.5 10.25 1.5Z";
// Tờ sau là một tờ giấy đủ bốn góc, phần nằm dưới tờ trước bị che bằng chính tờ trước, nên trượt tới đâu lộ thật tới đó. Chỗ cắt luôn nấp dưới giữa nét của tờ trước.
const SAU = "M7.75 5.75H13.75a2 2 0 0 1 2 2V13.75a2 2 0 0 1-2 2H7.75a2 2 0 0 1-2-2V7.75a2 2 0 0 1 2-2Z", SAUT = "M7.75 5H13.75A2.75 2.75 0 0 1 16.5 7.75V13.75A2.75 2.75 0 0 1 13.75 16.5H7.75A2.75 2.75 0 0 1 5 13.75V7.75A2.75 2.75 0 0 1 7.75 5Z";
// Bản Fill: khe 1,5 quanh tờ trước.
const KHE = den("truoc", "M4.25 0H10.25A4.25 4.25 0 0 1 14.5 4.25V10.25A4.25 4.25 0 0 1 10.25 14.5H4.25A4.25 4.25 0 0 1 0 10.25V4.25A4.25 4.25 0 0 1 4.25 0Z");
const CONG = "M7.25 9.5V5M5 7.25H9.5", RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
const sau = (c) => khoet(den("truoc", TRUOC), net("sau", SAU, c), "s");
const di = "115O .2, 300O -1.2, 335G -1.2, 470F .06, 640G 0", ra = "115O -.2, 300O 1.2, 335G 1.2, 470F 0, 495L 0, 590O .4, 770G 0";
export default {
  y: "Hai tờ giấy khép sát lấy đà, tờ sau trượt chéo hẳn ra khỏi tờ trước như vừa được nhân bản, khớp lại thì dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    truoc: { o: "7.25 7.25", tx: di, ty: di, s: "500L 1, 585O 1.05, 710G .99, 810G 1" },
    sau: { o: "10.75 10.75", tx: ra, ty: ra },
    cong: { o: "7.25 7.25", up: "truoc", deu: 90, r: "300G 0, 415G -22, 585S 95, 695G 88.5, 800G 90", s: "300G 1, 415G .82, 520S 1.16, 585G 1.07, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + sau(1) + net("truoc", TRUOC) + net("cong", CONG),
    fill: khoet(KHE, mang("sau", SAUT, 2), "s") + khoet(RANH, mang("truoc", TRUOCT)),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + net("cong", CONG),
  },
};
