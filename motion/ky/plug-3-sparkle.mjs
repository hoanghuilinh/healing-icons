import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { SET, veSet, hoSet } from "./folder-bolt.mjs";
const VO = "M8.4521 14.3718C10.4487 14.7898 12.6104 14.2282 14.1589 12.6797L15.3963 11.4424C15.7866 11.052 15.7866 10.4185 15.3963 10.0281L7.9718 2.6035C7.5815 2.2131 6.9479 2.2131 6.5576 2.6035L5.3202 3.841C4.5963 4.5649 4.0926 5.4243 3.7985 6.3368";
const NEN = "M15.3964 10.0281L7.9718 2.6035C7.5815 2.2131 6.9479 2.2131 6.5576 2.6035L5.3202 3.841C4.5638 4.5973 4.0454 5.5004 3.7595 6.459C3.6857 6.7063 3.8633 7.0986 4.0098 7.0624C4.1687 7.0231 4.333 7.0009 4.502 7.0009C4.8282 7.0009 5.1436 7.0697 5.4405 7.2055C6.462 7.6796 6.9796 8.8412 6.6505 9.9106L6.6144 10.0297C7.2912 10.1405 7.8878 10.5566 8.2238 11.1698C8.6203 11.8929 8.589 12.7728 8.1427 13.4667L7.8396 13.9383C7.8396 13.9383 8.1558 14.3033 8.3893 14.3549C10.4034 14.7999 12.5941 14.2448 14.1592 12.6796L15.3966 11.4423C15.7869 11.0519 15.7869 10.4184 15.3966 10.028Z";
// Thân đặc chưa khoét: hai cạnh đầu cắm và cung tròn phía sau.
const DAC = "M15.9268 9.498L8.502 2.0728C7.8184 1.392 6.709 1.3915 6.0274 2.0732L4.7901 3.3105A7 7 0 0 0 14.6895 13.21L15.9268 11.9732C16.2569 11.6426 16.4395 11.2032 16.4395 10.7354S16.2569 9.8282 15.9268 9.498Z";
const CHAU = ["M9.7396 4.3713L11.8609 2.25", "M13.6287 8.2604L15.75 6.1391"], chau = (c) => CHAU.map((d) => net("chau", d, c)).join("");
const D = SET(4.25, 12.5), HO = hoSet(D, "than"), DUR = 900;
// Đi dọc trục phích cắm (chĩa lên phải): số dương là cắm tới. k: chiếu xuống ngang hay dọc.
const TRUC = "160O -1.05, 205G -1.05, 320F 1.35, 400O 1.05, 515L 1.05, 580O 1.4, 755G -.3, 870G 0", doc = (k) => TRUC.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
// Sét chỉ rút lên khi phích đã chạm, đánh xuống mạnh rồi giật thêm một nhát nhỏ.
const danh = (k) => ({ o: "4 15.75", ty: `322L 0, 412O ${-2.3 * k}, 432L ${-2.3 * k}, 520F ${0.35 * k}, 610O ${-0.85 * k}, 700F ${0.12 * k}, 800G 0`, tx: `322L 0, 412O ${0.4 * k}, 432L ${0.4 * k}, 520F 0, 610O ${0.15 * k}, 700F 0`, r: `322L 0, 412O ${6 * k}, 432L ${6 * k}, 520F 0, 610O ${2.5 * k}, 700F 0`, sy: `322L 1, 412O ${1 - 0.14 * k}, 432L ${1 - 0.14 * k}, 520F 1, 610O ${1 - 0.05 * k}, 700F 1` });
export default {
  y: "Phích cắm rút lùi theo trục rồi cắm phập tới, hai chấu lút vào ổ; đúng lúc chạm thì tia sét sau lưng rút lên, đánh xuống đẩy phích lút thêm một nấc, giật thêm một nhát nhỏ",
  spec: spec(DUR, {
    than: { o: "9.74 8.26", tx: doc(1), ty: doc(-1) },
    // Chấu ngắn lại từ đầu mút: phần ấy đã nằm trong ổ.
    chau: { o: "9.74 8.26", up: "than", d: "308L 0, 324L .43, 400O .31, 515L .31, 580O .47, 700G 0" },
    set: danh(1), setn: danh(0.5),
  }, { tron: true }),
  ve: {
    outline: chau(1) + net("than", VO) + veSet(D, 2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("than", VO) + chau(1) + veSet(D, 1),
    fill: chau(2) + khoet(HO, mang("than", DAC)) + veSet(D, 2),
    "fill-duo": khoet(HO, mang("than", DAC, 2, 'opacity=".4"')) + veSet(D, 1) + khoet(den("than", DAC), chau(1), "c"),
  },
};
