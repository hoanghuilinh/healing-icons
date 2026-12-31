import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M18.3333 7H9.6667C8.1933 7 7 8.1933 7 9.6667V18.3333C7 19.8067 8.1933 21 9.6667 21H18.3333C19.8067 21 21 19.8067 21 18.3333V9.6667C21 8.1933 19.8067 7 18.3333 7Z", TRUOCT = "M18.3333 6H9.6667C7.6445 6 6 7.6445 6 9.6667V18.3333C6 20.3555 7.6445 22 9.6667 22H18.3333C20.3555 22 22 20.3555 22 18.3333V9.6667C22 7.6445 20.3555 6 18.3333 6Z";
const SAU = "M16.5349 3.6666C16.0029 2.7486 14.9535 2.1978 13.84 2.3638L4.608 3.736C3.152 3.9519 2.1467 5.308 2.3627 6.7653L3.6667 15.5397";
// Tờ sau ngả ra thì hai đầu nét mọc thêm theo đúng mép tờ giấy: mép phải vòng qua góc rồi đi xuống, mép trái dài thêm.
const PHAI = "M16.5349 3.6666A2.6667 2.6667 0 0 1 16.8693 4.6093L17.4573 8.5653", TRAI = "M3.6667 15.5397L4 17.7813";
// Bản Fill Duo: tờ sau đủ bốn góc, nghiêng 8,45 độ, bị che bằng chính tờ trước.
const SAUT = "M13.034 1.5266L4.4615 2.8001A3.6667 3.6667 0 0 0 1.3735 6.9658L2.6471 15.5384A3.6667 3.6667 0 0 0 6.8128 18.6264L15.3853 17.3529A3.6667 3.6667 0 0 0 18.4733 13.1872L17.1997 4.6145A3.6667 3.6667 0 0 0 13.034 1.5266Z";
const CONG = "M14 17V11M11 14H17", RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`;
const sau = (c) => net("sau", SAU, c) + net("phai", PHAI, c, AN) + net("trai", TRAI, c, AN);
const dai = (v) => ({ o: "10 16.6667", up: "sau", d: `120L 1, 300O ${v}, 340G ${v}, 475F 1`, op: "119L 0, 120L 1, 476L 1, 477L 0" });
export default {
  y: "Tờ sau ghé vào lấy đà rồi ngả hẳn ra quanh góc dưới, ngã dựa lại vào tờ trước làm tờ trước nhích đi, dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    sau: { o: "10 16.6667", r: "120O 3, 300O -10, 340G -10, 475F 1, 640G 0", tx: "120G 0, 300O .7333, 340G .7333, 475F 0", ty: "120G 0, 300O -.0667, 340G -.0667, 475F 0" },
    phai: dai(0.47), trai: dai(0.45),
    truoc: { o: "14 14", tx: "120O 0, 300O 1.4667, 340G 1.4667, 475F 0, 500L 0, 590O .6667, 770G 0", ty: "120O 0, 300O 1.4667, 340G 1.4667, 475F 0, 500L 0, 590O .4667, 770G 0", s: "120O .94, 300O 1, 500L 1, 585O 1.04, 710G .99, 810G 1" },
    cong: { o: "14 14", up: "truoc", deu: 90, r: "300G 0, 415G -22, 585S 95, 695G 88.5, 800G 90", s: "300G 1, 415G .82, 520S 1.16, 585G 1.07, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: net("truoc", TRUOC) + net("cong", CONG, 2) + sau(2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC) + net("cong", CONG) + sau(1),
    fill: khoet(RANH, mang("truoc", TRUOCT)) + sau(2),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + net("cong", CONG),
  },
};
