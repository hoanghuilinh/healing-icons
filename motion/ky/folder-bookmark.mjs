import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
// Thân thư mục dùng chung cho các dấu ở góc (folder-clock, folder-cloud, folder-dots, folder-heart), cùng hình và cùng cách tách lưng, nắp trước với folder-plus.
const LUNG = "M2.25 8.75v-4a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2V", MIENG = "h-9.5a2 2 0 0 0-2 2v4.5a2 2 0 0 0 2 2H";
const LUNGT = "M15.75 9.844a.75.75 0 0 1-.75-.75V6.25C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v4a.75.75 0 0 1-1.5 0v-4A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v2.844a.75.75 0 0 1-.75.75";
const TRUOCT = "M4.25 6h9.5a2.75 2.75 0 0 1 2.75 2.75v4.5A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75v-4.5A2.75 2.75 0 0 1 4.25 6";
const LUNGD = "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V6.5h.08v3h14.84v-3h.08v-.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z", TRUOCD = "M1.5 6.5h15v6.75A2.75 2.75 0 0 1 13.75 16h-9.5a2.75 2.75 0 0 1-2.75-2.75z";
/** Thư mục và dấu ở bốn style.
 * lung: lưng dừng ở y nào; vai: đầu phải của nắp trước, viết từ đầu nét tới "13.75 6.75"; day: đáy dừng ở x nào (hoặc { net, duo } khi hai bản nét khác nhau);
 * nen: nền xám outline-duo của hình gốc; khuyet: góc khuyết của hình gốc ở fill (khuyetD ở fill-duo), đi theo thư mục; ho: khoảng hở đi theo dấu (hoT ở hai bản tô), nên dấu không bao giờ dính vào thư mục ở một màu;
 * dau(màu, style): hình dấu. */
export const thuMuc = ({ lung, vai, vaiD = vai, day, nen, khuyet, khuyetD = khuyet, ho, hoT = ho }, dau) => {
  const than = (v) => net("lung", LUNG + lung) + net("truoc", v + MIENG + day), k = den("than", khuyet), kd = den("than", khuyetD);
  return {
    outline: than(vai) + dau(2, "outline"),
    "outline-duo": khoet(ho, mang("truoc", nen, 2, 'opacity=".3"')) + than(vaiD) + dau(1, "outline-duo"),
    fill: khoet(k + hoT, mang("lung", LUNGT) + mang("truoc", TRUOCT)) + dau(2, "fill"),
    "fill-duo": khoet(kd + hoT, mang("truoc", TRUOCD, 2, 'opacity=".4"')) + khoet(kd + hoT + den("truoc", TRUOCD), mang("lung", LUNGD), "b") + dau(1, "fill-duo"),
  };
};
/** Thư mục bị hích lúc T: bật ngả `do_` độ quanh góc trái dưới (vai phải nhấc lên, tránh dấu), cả thư mục dạt trái `ngang` nhường chỗ dấu phồng, lưng hé lên `he`, rồi rơi về quá một chút và yên. */
export const hich = (T, { do_ = -4.6, dai = 115, he = 1.1, ve = 200, ngang = 0 } = {}) => {
  const a = T + dai, b = a + ve, c = b + 140;
  return {
    than: { o: "2.25 16", r: `${T}L 0, ${a}O ${do_}, ${b}G ${-do_ * 0.17}, ${c}G 0`, ...(ngang ? { tx: `${T}L 0, ${a}O ${-ngang}, ${c}G 0` } : {}) },
    lung: { o: "9 9", up: "than", sy: `${T + 5}L 1, ${a + 20}O ${he}, ${b + 15}G .985, ${c + 10}G 1` },
    truoc: { o: "9 16", up: "than", sy: `${T + 5}L 1, ${a + 20}O .97, ${b + 15}G 1, ${c + 10}G 1` },
  };
};
const D = dai(15, 10.75), DUR = 880, T = 340;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, đuôi chữ V chạm đáy hích thư mục nảy góc hé nắp, dải căng dài hết cỡ rồi co lại, nắp khép lại",
  spec: spec(DUR, {
    ...hich(T),
    // Như file-bookmark, chỉ khác đầu dải: lưng thư mục ở ngay phía trên nên lấy đà chỉ nhấc 0,38 (khe trên 0,6), góc thư mục nảy lên rồi mới căng dài hết cỡ. Đáy và mép phải dải chạm 18: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.12], [160, "O", -0.38, -2.4], [185, "G", -0.38, -2.4], [T, "F", -0.38, -0.12], [T + 85, "O", -0.9, -0.12], [T + 215, "G", 0.05, -0.75], [700, "G", -0.12, -0.12], [878.6, "L", -0.12, -0.12], [879.3, "L", 0, 0]], "2L -.2, 878.6L -.2, 879.3L 0"),
  }, { tron: true }),
  ve: thuMuc({
    lung: 8.25, vai: "M15.679 8.25C15.456 7.389 14.681 6.75 13.75 6.75", day: 9.75, ho: D.ho,
    nen: "M13.75 6.75C14.7703 6.75 15.6115 7.51311 15.7344 8.5H13.75C11.9554 8.5 10.5 9.95536 10.5 11.75V15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M13.75 8.5A3.25 3.25 0 0 0 10.5 11.75V20H20V8.5z",
  }, D.ve),
};
