import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
// Thân thư mục dùng chung cho các dấu ở góc (folder-clock, folder-cloud, folder-dots, folder-heart), cùng hình và cùng cách tách lưng, nắp trước với folder-plus.
const LUNG = "M3 11.6667v-5.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667V", MIENG = "h-12.6667a2.6667 2.6667 0 0 0-2.6667 2.6667v6a2.6667 2.6667 0 0 0 2.6667 2.6667H";
const LUNGT = "M21 13.1253a1 1 0 0 1-1-1V8.3333C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v5.3333a1 1 0 0 1-2 0v-5.3333A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v3.792a1 1 0 0 1-1 1";
const TRUOCT = "M5.6667 8h12.6667a3.6667 3.6667 0 0 1 3.6667 3.6667v6A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667v-6A3.6667 3.6667 0 0 1 5.6667 8";
const LUNGD = "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V8.6667h.1067v4h19.7867v-4h.1067v-.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z", TRUOCD = "M2 8.6667h20v9A3.6667 3.6667 0 0 1 18.3333 21.3333h-12.6667a3.6667 3.6667 0 0 1-3.6667-3.6667z";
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
    than: { o: "3 21.3333", r: `${T}L 0, ${a}O ${do_}, ${b}G ${-do_ * 0.17}, ${c}G 0`, ...(ngang ? { tx: `${T}L 0, ${a}O ${-ngang}, ${c}G 0` } : {}) },
    lung: { o: "12 12", up: "than", sy: `${T + 5}L 1, ${a + 20}O ${he}, ${b + 15}G .985, ${c + 10}G 1` },
    truoc: { o: "12 21.3333", up: "than", sy: `${T + 5}L 1, ${a + 20}O .97, ${b + 15}G 1, ${c + 10}G 1` },
  };
};
const D = dai(20, 14.3333), DUR = 880, T = 340;
export default {
  y: "Dải đánh dấu cuộn đuôi rụt lên rồi thả tuột xuống, đuôi chữ V chạm đáy hích thư mục nảy góc hé nắp, dải căng dài hết cỡ rồi co lại, nắp khép lại",
  spec: spec(DUR, {
    ...hich(T),
    // Như file-bookmark, chỉ khác đầu dải: lưng thư mục ở ngay phía trên nên lấy đà chỉ nhấc 0,2, góc thư mục nảy lên rồi mới căng dài hết cỡ. Đáy và mép phải dải chạm 24: lúc động giữ lùi vào 0,12.
    ...D.bp(DUR, [[2, "L", 0, -0.1467], [160, "O", -0.2667, -2.3333], [185, "G", -0.2667, -2.3333], [T, "F", -0.2667, -0.1467], [T + 85, "O", -1.2, -0.1467], [T + 215, "G", 0.0667, -1], [700, "G", -0.1467, -0.1467], [878.6, "L", -0.1467, -0.1467], [879.3, "L", 0, 0]], "2L -.1467, 878.6L -.1467, 879.3L 0"),
  }, { tron: true }),
  ve: thuMuc({
    lung: 11, vai: "M20.9053 11C20.608 9.852 19.5747 9 18.3333 9", day: 13, ho: D.ho,
    nen: "M18.3333 9C19.6937 9 20.8153 10.0175 20.9792 11.3333H18.3333C15.9405 11.3333 14 13.2738 14 15.6667V20.3333H5.6667C4.1933 20.3333 3 19.14 3 17.6667V11.6667C3 10.1933 4.1933 9 5.6667 9H18.3333Z",
    khuyet: "M18.3333 11.3333A4.3333 4.3333 0 0 0 14 15.6667V26.6667H26.6667V11.3333z",
  }, D.ve),
};
