import { spec, net, mang } from "./_dung.mjs";
import { tru, songTru } from "./database-check.mjs";
const KHOA = "M16.25 12.75H12.25C11.698 12.75 11.25 13.198 11.25 13.75V15.25C11.25 15.802 11.698 16.25 12.25 16.25H16.25C16.802 16.25 17.25 15.802 17.25 15.25V13.75C17.25 13.198 16.802 12.75 16.25 12.75Z", CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75";
const KHOAT = "M12.25 12h4A1.75 1.75 0 0 1 18 13.75v1.5A1.75 1.75 0 0 1 16.25 17h-4a1.75 1.75 0 0 1-1.75-1.75v-1.5A1.75 1.75 0 0 1 12.25 12";
const lo = (p, d, w) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const DUR = 880;
// Khoá hạ xuống trong lúc càng mở: chừa khe cho càng với thành phải của trụ ngay trên đầu.
export default {
  y: "Càng khoá bật mở làm sóng truyền từ đáy trụ lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên, càng sập xuống khoá lại thì cả ba tầng đặt xuống lần lượt",
  spec: spec(DUR, {
    khoa: { o: "14.25 17", tx: "2L -.1, 60G -.25, 440L -.25, 520O -.4, 570L -.4, 700G -.25, 800G -.1, 878L -.1, 879L 0", ty: "120G .4, 290O .75, 370L .75, 455F .5, 530O .5, 700G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "15.75 12.75", up: "khoa", r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 290O -.45, 370L -.45, 455F 0" },
    ...songTru(DUR, 170, { giu: 50 }),
  }, { tron: true }),
  ve: tru({
    giua: "M2.75 9C2.75 10.243 5.548 11.25 9 11.25C9.0493 11.25 9.09849 11.2498 9.14749 11.2494", day: "M2.75 13.75C2.75 14.9105 5.1884 15.8651 8.3208 15.9867", phai: 6.8627,
    ho: lo("cang", CANG, 4.5) + lo("khoa", KHOAT, 3),
  }, (c, s) => (/fill/.test(s) ? net("cang", CANG, c) + mang("khoa", KHOAT, c) : (s === "outline-duo" ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c))),
};
