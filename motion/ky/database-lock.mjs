import { spec, net, mang } from "./_dung.mjs";
import { tru, songTru } from "./database-check.mjs";
const KHOA = "M21.6667 17H16.3333C15.5973 17 15 17.5973 15 18.3333V20.3333C15 21.0693 15.5973 21.6667 16.3333 21.6667H21.6667C22.4027 21.6667 23 21.0693 23 20.3333V18.3333C23 17.5973 22.4027 17 21.6667 17Z", CANG = "M17 17V15C17 13.896 17.896 13 19 13C20.104 13 21 13.896 21 15V17";
export const KHOAT = "M16.3333 16h5.3333A2.3333 2.3333 0 0 1 24 18.3333v2A2.3333 2.3333 0 0 1 21.6667 22.6667h-5.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-2A2.3333 2.3333 0 0 1 16.3333 16";
export const lo = (p, d, w) => `<path data-part="${p}" fill="#000" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const DUR = 880;
/** Hình 4 style; them: lỗ khoét thêm ở khối mờ Fill Duo (chỉ bản tự do cần). */
export const veKhoa = (them = "") => tru({
  giua: "M3.6667 12C3.6667 13.6573 7.3973 15 12 15C12.0657 15 12.1313 14.9997 12.1967 14.9992", day: "M3.6667 18.3333C3.6667 19.8807 6.9179 21.1535 11.0944 21.3156", phai: 9.1503,
  ho: them + lo("cang", CANG, 6) + lo("khoa", KHOAT, 4),
}, (c, s) => (/fill/.test(s) ? net("cang", CANG, c) + mang("khoa", KHOAT, c) : (s === "outline-duo" ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c)));
// Khoá hạ xuống trong lúc càng mở: chừa khe cho càng với thành phải của trụ ngay trên đầu.
export default {
  y: "Càng khoá bật mở làm sóng truyền từ đáy trụ lên: vành dưới, vành giữa rồi mặt đĩa nhấc lên, càng sập xuống khoá lại thì cả ba tầng đặt xuống lần lượt",
  spec: spec(DUR, {
    khoa: { o: "19 22.6667", tx: "2L -.1333, 60G -.3333, 440L -.3333, 520O -.5333, 570L -.5333, 700G -.3333, 800G -.1333, 878L -.1333, 879L 0", ty: "120G .5333, 290O 1, 370L 1, 455F .6667, 530O .6667, 700G 0", sy: "120O .87, 270O 1, 455L 1, 530O .85, 570G .87, 710G 1" },
    cang: { o: "21 17", up: "khoa", r: "120G 0, 300P 39, 370L 38.5, 455F 0", ty: "120G 0, 290O -.6, 370L -.6, 455F 0" },
    ...songTru(DUR, 170, { giu: 50 }),
  }, { tron: true }),
  ve: veKhoa(),
};
