import { spec, doc } from "./_td.mjs";
import { net, mang, khoet, den, AN } from "../ky/_dung.mjs";
import goc from "../ky/clipboard.mjs";
const DUR = 980;
const BANG = "135S -.6, 160L -.6, 375F 3.5, 430O 3.9, 620O -1.9, 655S -1.9, 790S .5, 900S 0", KEP = "135S .5, 160L .5, 300O -1.7, 430S -.2, 560S -3.2, 655F -1.9, 790S .5, 900S 0";
// Cạnh trên của bảng vốn khuất sau kẹp: hiện từ lúc hai bên vừa lệch nhau, lòng kẹp khoét đi nên cạnh chỉ ló ra ở phía dưới kẹp.
const bang = doc("ty", BANG, DUR), kep = doc("ty", KEP, DUR), ho = Array.from({ length: DUR + 1 }, (_, t) => t).filter((t) => bang(t) - kep(t) >.3);
const hien = `0L 0, ${ho[0]}L 0, ${ho[0] + 1}L 1, ${ho.at(-1)}L 1, ${ho.at(-1) + 1}L 0`;
const LONG = "M9.3333 3c0-.184.1493-.3333.3333-.3333h4.6667c.184 0 .3333.1493.3333.3333v1.3333c0 .184-.1493.3333-.3333.3333h-4.6667c-.184 0-.3333-.1493-.3333-.3333z", canh = khoet(den("kep", LONG), net("canh", "M8.3333 3.6667H15.6667", 1, AN), "c");
// Đầu nét của bảng không được ló vào lòng kẹp lúc kẹp nghiêng.
const gon = (h) => h.replace(/<path data-part="bang" fill="none"[^>]*>/, (p) => khoet(den("kep", LONG), p, "e"));
export default {
  y: "Kẹp bị bóp rồi há ra, tấm bảng tuột rơi nghiêng qua đáy khung, chạm sàn nẩy ngược lên, kẹp chồm xuống ngoạm lại và cả hai cùng trĩu về chỗ",
  spec: spec(DUR, {
    bang: { o: "12 21.6667", ty: BANG, r: "165L 0, 375F -7, 430S -5, 620S 2, 670S 0", sy: "375L 1, 430O .9, 560S 1.03, 680S 1", sx: "375L 1, 430O 1.05, 560S .99, 680S 1" },
    canh: { o: "12 21.6667", up: "bang", op: hien },
    kep: { o: "12 3.6667", ty: KEP, r: "165L 0, 300O 13, 430S 4, 560S 14, 655F 0", sy: "135S .9, 160L .9, 300O 1, 640L 1, 690O .88, 820S 1" },
    ho: { o: "12 3.6667", up: "kep", sx: "165L 1, 230L 1.667, 590L 1.667, 655L 1", sy: "165L 1, 230L 2.24, 590L 2.24, 655L 1" },
  }, { tron: true }),
  ve: {
    ...goc.ve,
    outline: canh + gon(goc.ve.outline),
    "outline-duo": canh + gon(goc.ve["outline-duo"]).replace(/<g data-lop="" opacity="[^"]*">/, (g) => g + khoet(den("kep", LONG), mang("canh", "M8 3.6667H16V6.3H8z", 2, AN), "d")),
  },
};
