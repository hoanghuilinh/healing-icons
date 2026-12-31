import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TRUOC = "M13.6667 3H5.6667C4.1939 3 3 4.1939 3 5.6667V13.6667C3 15.1395 4.1939 16.3333 5.6667 16.3333H13.6667C15.1395 16.3333 16.3333 15.1395 16.3333 13.6667V5.6667C16.3333 4.1939 15.1395 3 13.6667 3Z", TRUOCT = "M13.6667 2H5.6667C3.6445 2 2 3.6445 2 5.6667V13.6667C2 15.6888 3.6445 17.3333 5.6667 17.3333H13.6667C15.6888 17.3333 17.3333 15.6888 17.3333 13.6667V5.6667C17.3333 3.6445 15.6888 2 13.6667 2Z";
// Tờ sau là một tờ giấy đủ bốn góc, phần nằm dưới tờ trước bị che bằng chính tờ trước, nên trượt tới đâu lộ thật tới đó. Chỗ cắt luôn nấp dưới giữa nét của tờ trước.
const SAU = "M10.3333 7.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V18.3333a2.6667 2.6667 0 0 1-2.6667 2.6667H10.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V10.3333a2.6667 2.6667 0 0 1 2.6667-2.6667Z", SAUT = "M10.3333 6.6667H18.3333A3.6667 3.6667 0 0 1 22 10.3333V18.3333A3.6667 3.6667 0 0 1 18.3333 22H10.3333A3.6667 3.6667 0 0 1 6.6667 18.3333V10.3333A3.6667 3.6667 0 0 1 10.3333 6.6667Z";
// Bản Fill: khe 1,5 quanh tờ trước.
const KHE = den("truoc", "M5.6667 0H13.6667A5.6667 5.6667 0 0 1 19.3333 5.6667V13.6667A5.6667 5.6667 0 0 1 13.6667 19.3333H5.6667A5.6667 5.6667 0 0 1 0 13.6667V5.6667A5.6667 5.6667 0 0 1 5.6667 0Z");
const CONG = "M9.6667 12.6667V6.6667M6.6667 9.6667H12.6667", RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
const sau = (c) => khoet(den("truoc", TRUOC), net("sau", SAU, c), "s");
const di = "115O .2667, 300O -1.6, 335G -1.6, 470F .08, 640G 0", ra = "115O -.2667, 300O 1.6, 335G 1.6, 470F 0, 495L 0, 590O .5333, 770G 0";
export default {
  y: "Hai tờ giấy khép sát lấy đà, tờ sau trượt chéo hẳn ra khỏi tờ trước như vừa được nhân bản, khớp lại thì dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    truoc: { o: "9.6667 9.6667", tx: di, ty: di, s: "500L 1, 585O 1.05, 710G .99, 810G 1" },
    sau: { o: "14.3333 14.3333", tx: ra, ty: ra },
    cong: { o: "9.6667 9.6667", up: "truoc", deu: 90, r: "300G 0, 415G -22, 585S 95, 695G 88.5, 800G 90", s: "300G 1, 415G .82, 520S 1.16, 585G 1.07, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: sau(2) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + sau(1) + net("truoc", TRUOC) + net("cong", CONG),
    fill: khoet(KHE, mang("sau", SAUT, 2), "s") + khoet(RANH, mang("truoc", TRUOCT)),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + net("cong", CONG),
  },
};
