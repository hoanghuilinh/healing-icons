import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { SET, veSet, hoSet } from "./folder-bolt.mjs";
const VO = "M11.2695 19.1624C13.9316 19.7197 16.8139 18.9709 18.8785 16.9063L20.5284 15.2565C21.0488 14.736 21.0488 13.8913 20.5284 13.3708L10.6291 3.4713C10.1087 2.9508 9.2639 2.9508 8.7435 3.4713L7.0936 5.1213C6.1284 6.0865 5.4568 7.2324 5.0647 8.4491";
const NEN = "M20.5285 13.3708L10.6291 3.4713C10.1087 2.9508 9.2639 2.9508 8.7435 3.4713L7.0936 5.1213C6.0851 6.1297 5.3939 7.3339 5.0127 8.612C4.9143 8.9417 5.1511 9.4648 5.3464 9.4165C5.5583 9.3641 5.7773 9.3345 6.0027 9.3345C6.4376 9.3345 6.8581 9.4263 7.254 9.6073C8.616 10.2395 9.3061 11.7883 8.8673 13.2141L8.8192 13.3729C9.7216 13.5207 10.5171 14.0755 10.9651 14.8931C11.4937 15.8572 11.452 17.0304 10.8569 17.9556L10.4528 18.5844C10.4528 18.5844 10.8744 19.0711 11.1857 19.1399C13.8712 19.7332 16.7921 18.9931 18.8789 16.9061L20.5288 15.2564C21.0492 14.7359 21.0492 13.8912 20.5288 13.3707Z";
// Thân đặc chưa khoét: hai cạnh đầu cắm và cung tròn phía sau.
const DAC = "M21.2357 12.664L11.336 2.7637C10.4245 1.856 8.9453 1.8553 8.0365 2.7643L6.3868 4.414A9.3333 9.3333 0 0 0 19.586 17.6133L21.2357 15.9643C21.6759 15.5235 21.9193 14.9376 21.9193 14.3139S21.6759 13.1043 21.2357 12.664Z";
const CHAU = ["M12.9861 5.8284L15.8145 3", "M18.1716 11.0139L21 8.1855"], chau = (c) => CHAU.map((d) => net("chau", d, c)).join("");
const D = SET(5.6667, 16.6667), HO = hoSet(D, "than"), DUR = 900;
// Đi dọc trục phích cắm (chĩa lên phải): số dương là cắm tới. k: chiếu xuống ngang hay dọc.
const TRUC = "160O -1.05, 205G -1.05, 320F 1.35, 400O 1.05, 515L 1.05, 580O 1.4, 755G -.3, 870G 0", doc = (k) => TRUC.replace(/(-?[\d.]+)(?=,|$)/g, (v) => +(v * k).toFixed(3));
// Sét chỉ rút lên khi phích đã chạm, đánh xuống mạnh rồi giật thêm một nhát nhỏ.
const danh = (k) => ({ o: "5.3333 21", ty: `322L 0, 412O ${-3.0667 * k}, 432L ${-3.0667 * k}, 520F ${0.4667 * k}, 610O ${-1.1333 * k}, 700F ${0.16 * k}, 800G 0`, tx: `322L 0, 412O ${0.5333 * k}, 432L ${0.5333 * k}, 520F 0, 610O ${0.2 * k}, 700F 0`, r: `322L 0, 412O ${6 * k}, 432L ${6 * k}, 520F 0, 610O ${2.5 * k}, 700F 0`, sy: `322L 1, 412O ${1 - 0.14 * k}, 432L ${1 - 0.14 * k}, 520F 1, 610O ${1 - 0.05 * k}, 700F 1` });
export default {
  y: "Phích cắm rút lùi theo trục rồi cắm phập tới, hai chấu lút vào ổ; đúng lúc chạm thì tia sét sau lưng rút lên, đánh xuống đẩy phích lút thêm một nấc, giật thêm một nhát nhỏ",
  spec: spec(DUR, {
    than: { o: "12.9867 11.0133", tx: doc(1.3333), ty: doc(-1.3333) },
    // Chấu ngắn lại từ đầu mút: phần ấy đã nằm trong ổ.
    chau: { o: "12.9867 11.0133", up: "than", d: "308L 0, 324L .43, 400O .31, 515L .31, 580O .47, 700G 0" },
    set: danh(1), setn: danh(0.5),
  }, { tron: true }),
  ve: {
    outline: chau(1) + net("than", VO) + veSet(D, 2),
    "outline-duo": khoet(HO, mang("than", NEN, 2, 'opacity=".3"')) + net("than", VO) + chau(1) + veSet(D, 1),
    fill: chau(2) + khoet(HO, mang("than", DAC)) + veSet(D, 2),
    "fill-duo": khoet(HO, mang("than", DAC, 2, 'opacity=".4"')) + veSet(D, 1) + khoet(den("than", DAC), chau(1), "c"),
  },
};
