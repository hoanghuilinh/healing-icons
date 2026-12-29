import { spec, mang, khoet, den } from "./_dung.mjs";
import { lanThan, bongTron } from "./msg-check.mjs";
const tron = (r) => `M14.5 ${11.5 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}`;
const DAU = "M14.5 13C15.3284 13 16 12.3284 16 11.5C16 10.6716 15.3284 10 14.5 10C13.6716 10 13 10.6716 13 11.5C13 12.3284 13.6716 13 14.5 13Z";
const VAI = "M16.6011 18H12.399C11.9923 18 11.6085 17.8013 11.3717 17.4683C11.1393 17.1407 11.0787 16.7207 11.2096 16.3453C11.6979 14.943 13.0201 14.0001 14.5001 14.0001C15.9801 14.0001 17.3023 14.943 17.7911 16.3458C17.9215 16.7208 17.8609 17.1407 17.6285 17.4684C17.3917 17.8014 17.0078 18 16.6011 18Z";
const vien = (part, w) => den(part, VAI, `stroke="#000" stroke-width="${w}"`);
const GOC = den("than", "M14.5 11.5H18V16H14.5z");
// Vai chạm đáy 18 nên không thụt xuống được: lúc cúi thì vai xẹp quanh đáy, lúc ngẩng thì vai vươn cao và thon lại, nhường chỗ cho đầu nét dưới của bong bóng đang lăn tới.
// Bản Fill của icon này vẽ thân bằng đúng đường của Fill Duo.
const THAN = "M9.00002 1C4.58181 1 1.00002 4.58179 1.00002 9C1.00002 10.4506 1.39246 11.8068 2.06488 12.977C2.09295 13.0343 2.13116 13.1672 2.13177 13.3972C2.13238 13.6268 2.09518 13.9039 2.01741 14.1997C1.85824 14.8052 1.55932 15.3797 1.2194 15.72C1.01031 15.9293 0.943812 16.242 1.04964 16.5183C1.15547 16.7946 1.41385 16.9828 1.70928 16.9989C2.44913 17.0391 3.26319 16.8932 3.96902 16.6876C4.4872 16.5366 4.98601 16.3421 5.39182 16.1345C5.91986 16.4026 6.63844 16.6947 7.52247 16.8619C8.00127 16.9526 8.49599 17 9.00002 17C13.4182 17 17 13.4182 17 9C17 4.58179 13.4182 1 9.00002 1Z";
const HO = den("dau", tron(3)) + vien("vai", 3) + den("than", tron(2.7)) + vien("than", 2.4) + GOC;
const phu = (c) => khoet(den("dau", tron(2.42)), mang("vai", VAI, c), "v") + mang("dau", DAU, c);
export default {
  y: "Người nhỏ cúi đầu xẹp vai rồi ngẩng phắt lên, vai vươn theo, hích bong bóng tròn lăn quanh tâm, đuôi quất theo, lăn trả một lần rồi cùng yên",
  spec: spec(880, {
    dau: { o: "14.5 11.5", ty: "160G 1.15, 210G 1.15, 390G -1.35, 450G -1.35, 620O .1, 760G 0", tx: "160G -.4, 210G -.4, 390G 0" },
    vai: { o: "14.5 18", tx: "2L -.12, 878L -.12, 879L 0", ty: "2L -.2, 210L -.2, 340G -.5, 490L -.5, 660G -.2, 770L -.2, 860G -.12, 878L -.12, 879L 0", sy: "160G .88, 210G .88, 390G 1.07, 450G 1.07, 620O .98, 760G 1", sx: "210G 1, 360G .86, 490G .86, 660G 1" },
    // Đuôi lúc quất xuống sát đáy khung, nhấc thêm 0,1 so với mẫu.
    than: { ...lanThan(265), ty: "265G 0, 415O -.25, 465G -.25, 645G 0" },
  }, { tron: true }),
  // Vai luôn bị khoét cách đầu gần 1 đơn vị (đúng khe lúc nghỉ) nên cúi sâu vẫn thấy rõ đầu và vai.
  ve: { ...bongTron({
    khung: "M16.1913 8.1535C15.772 4.5491 12.7167 1.75 9 1.75C4.996 1.75 1.75 4.996 1.75 9C1.75 10.319 2.108 11.552 2.723 12.617C3.153 13.423 2.67 15.329 1.75 16.25C3 16.318 4.647 15.753 5.383 15.277C5.872 15.559 6.647 15.933 7.662 16.125C8.0722 16.2027 8.4958 16.2454 8.9278 16.2496",
    ho: HO, giu: den("than", tron(2.95)) + vien("than", 2.9),
    phu,
  }), fill: khoet(HO.replace(tron(3), tron(3.02)).replace('width="3"', 'width="3.04"'), mang("than", THAN)) + phu(2) },
};
