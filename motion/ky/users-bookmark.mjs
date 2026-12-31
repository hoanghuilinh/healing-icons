import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
const DAU1 = "M9.3333 9.334C10.9901 9.334 12.3333 7.9908 12.3333 6.334C12.3333 4.6772 10.9901 3.334 9.3333 3.334C7.6765 3.334 6.3333 4.6772 6.3333 6.334C6.3333 7.9908 7.6765 9.334 9.3333 9.334Z", DAU2 = "M15.6495 9.3008C15.7653 9.3155 15.8801 9.334 16 9.334C17.6573 9.334 19 7.9912 19 6.334C19 4.6768 17.6573 3.334 16 3.334C15.88 3.334 15.7652 3.3523 15.6492 3.3669";
const tronT = (x) => `M${x} 10.0007a3.6667 3.6667 0 1 0 0-7.3333a3.6667 3.6667 0 1 0 0 7.3333Z`;
const VAIT = "M9.3333 11.666C6.0813 11.666 3.271 13.5291 1.8997 16.2413C1.0739 17.8745 1.9707 19.7957 3.6187 20.368C5.0762 20.8741 7.024 21.334 9.3333 21.334C11.6426 21.334 13.5905 20.8741 15.048 20.368C16.6959 19.7957 17.5928 17.8745 16.767 16.2413C15.3957 13.5291 12.5854 11.666 9.3333 11.666Z";
// Khe giữa hai đầu đi theo đầu người trước: đầu người sau vẽ đủ vòng, lùi ra tới đâu lộ ra tới đó.
const KHED = den("dau1", "M9.3333 12.0007a5.6666 5.6666 0 1 0 0-11.3333a5.6666 5.6666 0 1 0 0 11.3333Z");
export const DAU5 = "M9.3333 9.3333a3 3 0 1 0 0-5.9987 3 3 0 0 0 0 6";
/** Hai người dùng chung cho users-<dấu> (cùng cách vẽ với users-plus): bộ phận truoc (cả người trước) mang vai, dau1; dau2 là đầu người sau.
 * vai: nét vai hở chỗ dấu; nen2: nền đầu sau của Outline Duo; khe: lỗ quanh dấu ở bản tô; phu(c, style), phut(c, style): dấu bản nét và bản tô; dau: đầu trước của Outline; DAU5 cho hình gốc có đầu ở y 4,7505, đúng cung tròn mà web vẽ sau khi rút gọn SVG (lệch 0,05). */
export const haiNguoi = ({ vai, nen2, khe, phu, phut = phu, dau = DAU1 }) => ({
  outline: net("dau2", DAU2) + net("vai", vai) + net("dau1", dau) + phu(2, "outline"),
  "outline-duo": mo(0.3, mang("dau2", nen2, 2), mang("dau1", DAU1, 2)) + net("dau2", DAU2) + net("vai", vai) + net("dau1", DAU1) + phu(1, "outline-duo"),
  fill: khoet(KHED, mang("dau2", tronT(16)), "d") + khoet(khe, mang("vai", VAIT)) + mang("dau1", tronT(9.3333)) + phut(2, "fill"),
  "fill-duo": khoet(KHED, mang("dau2", tronT(16), 2, 'opacity=".4"'), "d") + khoet(khe, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau1", tronT(9.3333), 2, 'opacity=".4"') + phut(1, "fill-duo"),
});
const DUR = 880, T = 340, D = dai(18.6667, 14.3333);
// Bộ phận dau2 của dải trùng tên với đầu người sau: đổi thành dinh. Hai cạnh dải có sẵn độ dài nghỉ từ mốc 0, không lóe dài ra ở 2 ms đầu.
const doi = ({ dau2: dinh, nua, ...bp }) => ({ ...bp, dinh, nua: { ...nua, d: `0L .2809, ${nua.d}` } });
export default {
  y: "Dải đánh dấu nhấc lên cuộn đuôi rồi thả tuột xuống dài hết cỡ, đuôi chữ V chạm đáy làm người trước nhún xuống, người sau nhún theo trễ hơn, dải co lại thì cả hai bật thẳng lên",
  spec: spec(DUR, {
    // Đáy dải chạm 24: lúc động giữ lùi vào 0,12. Đầu dải chỉ kéo cao thêm 1,4 để chừa đầu người sau.
    ...doi(D.bp(DUR, [[2, "L", 0, -0.16], [150, "O", -1.2, -2.8], [180, "G", -1.2, -2.8], [T, "F", -1.8667, -0.16], [T + 45, "L", -1.8667, -0.16], [T + 180, "G", 0.1333, -1], [690, "G", -0.16, -0.16], [878.6, "G", 0, -0.16], [879.3, "L", 0, 0]], "0L 0")),
    truoc: { o: "9.3333 21.3333", ty: `${T}L 0, 430O 1.2667, 455L 1.2667, 590G -.4667, 710G .08, 810G 0`, r: `${T}L 0, 430O -3, 455L -3, 600G .6, 720G 0` },
    vai: { o: "9.3333 21.3333", up: "truoc", sy: `${T}L 1, 435O .95, 460L .95, 590G 1.03, 710G 1` },
    dau1: { o: "9.3333 6.3333", up: "truoc", ty: `${T + 15}L 0, 450O .6667, 470L .6667, 605G -.4667, 725G .0667, 820G 0` },
    dau2: { o: "16 6.3333", ty: `${T + 70}L 0, 510O 1.2, 530L 1.2, 670G -.4, 780G .0533, 860G 0`, tx: `${T + 70}L 0, 510O -.4667, 530L -.4667, 680G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M12.2469 13.2979C11.3528 12.9031 10.3743 12.6673 9.3333 12.6673C6.4733 12.6673 4 14.306 2.792 16.694C2.2587 17.7487 2.8293 19.0364 3.9467 19.4245C5.3213 19.9021 7.1573 20.3353 9.3333 20.3353C10.1697 20.3353 10.9377 20.2579 11.6667 20.152",
    nen2: "M14.6925 9.0342C15.0877 9.2259 15.5313 9.3333 16 9.3333C17.6569 9.3333 19 7.9902 19 6.3333C19 4.6765 17.6569 3.3333 16 3.3333C15.5313 3.3333 15.0877 3.4408 14.6925 3.6325C15.1024 4.4442 15.3333 5.3618 15.3333 6.3333C15.3333 7.3048 15.1024 8.2224 14.6925 9.0342Z",
    // Khoảng hở 1,5 như hình gốc, một mảng kéo thẳng xuống dưới đầu dải: đuôi rụt lên thì vai không lòi góc ra.
    khe: den("dinh", "M12.6667 32V15.6667A4.3333 4.3333 0 0 1 17 11.3333H29.3333V32z"),
    phu: (c, s) => D.ve(c, s).replaceAll('"dau2"', '"dinh"'),
  }),
};
