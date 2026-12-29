import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M13.75 5.25H7.25C6.145 5.25 5.25 6.145 5.25 7.25V13.75C5.25 14.855 6.145 15.75 7.25 15.75H13.75C14.855 15.75 15.75 14.855 15.75 13.75V7.25C15.75 6.145 14.855 5.25 13.75 5.25Z", TRUOCT = "M13.75 4.5H7.25C5.7334 4.5 4.5 5.7334 4.5 7.25V13.75C4.5 15.2666 5.7334 16.5 7.25 16.5H13.75C15.2666 16.5 16.5 15.2666 16.5 13.75V7.25C16.5 5.7334 15.2666 4.5 13.75 4.5Z";
const SAU = "M12.4012 2.74998C12.0022 2.06148 11.2151 1.64837 10.38 1.77287L3.45602 2.80199C2.36402 2.96389 1.61003 3.98099 1.77203 5.07399L2.75002 11.6548";
// Tờ sau ngả ra thì hai đầu nét mọc thêm theo đúng mép tờ giấy: mép phải vòng qua góc rồi đi xuống, mép trái dài thêm.
const PHAI = "M12.4012 2.74998A2 2 0 0 1 12.652 3.457L13.093 6.424", TRAI = "M2.75002 11.6548L3 13.336";
// Bản Fill Duo: tờ sau đủ bốn góc, nghiêng 8,45 độ, bị che bằng chính tờ trước.
const SAUT = "M9.7755 1.14498L3.3461 2.10009A2.75 2.75 0 0 0 1.03011 5.22438L1.98531 11.6538A2.75 2.75 0 0 0 5.1096 13.9698L11.539 13.0147A2.75 2.75 0 0 0 13.855 9.8904L12.8998 3.4609A2.75 2.75 0 0 0 9.7755 1.14498Z";
const CONG = "M10.5 12.75V8.25M8.25 10.5H12.75", RANH = `<path data-part="cong" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="${CONG}"/>`;
const sau = (c) => net("sau", SAU, c) + net("phai", PHAI, c, AN) + net("trai", TRAI, c, AN);
const dai = (v) => ({ o: "7.5 12.5", up: "sau", d: `120L 1, 300O ${v}, 340G ${v}, 475F 1`, op: "119L 0, 120L 1, 476L 1, 477L 0" });
export default {
  y: "Tờ sau ghé vào lấy đà rồi ngả hẳn ra quanh góc dưới, ngã dựa lại vào tờ trước làm tờ trước nhích đi, dấu cộng xoay bật một phần tư vòng",
  spec: spec(880, {
    sau: { o: "7.5 12.5", r: "120O 3, 300O -10, 340G -10, 475F 1, 640G 0", tx: "120G 0, 300O .55, 340G .55, 475F 0", ty: "120G 0, 300O -.05, 340G -.05, 475F 0" },
    phai: dai(0.47), trai: dai(0.45),
    truoc: { o: "10.5 10.5", tx: "120O 0, 300O 1.1, 340G 1.1, 475F 0, 500L 0, 590O .5, 770G 0", ty: "120O 0, 300O 1.1, 340G 1.1, 475F 0, 500L 0, 590O .35, 770G 0", s: "120O .94, 300O 1, 500L 1, 585O 1.04, 710G .99, 810G 1" },
    cong: { o: "10.5 10.5", up: "truoc", deu: 90, r: "300G 0, 415G -22, 585S 95, 695G 88.5, 800G 90", s: "300G 1, 415G .82, 520S 1.16, 585G 1.07, 700G .98, 800G 1" },
  }, { tron: true }),
  ve: {
    outline: net("truoc", TRUOC) + net("cong", CONG, 2) + sau(2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + net("truoc", TRUOC) + net("cong", CONG) + sau(1),
    fill: khoet(RANH, mang("truoc", TRUOCT)) + sau(2),
    "fill-duo": mang("truoc", TRUOCT, 2, 'opacity=".4"') + khoet(den("truoc", TRUOCT), mang("sau", SAUT), "s") + net("cong", CONG),
  },
};
