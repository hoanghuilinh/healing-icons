import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { dai } from "./file-bookmark.mjs";
const DAU1 = "M7 7.00049C8.2426 7.00049 9.25 5.99309 9.25 4.75049C9.25 3.50789 8.2426 2.50049 7 2.50049C5.7574 2.50049 4.75 3.50789 4.75 4.75049C4.75 5.99309 5.7574 7.00049 7 7.00049Z", DAU2 = "M11.7371 6.97559C11.824 6.98659 11.9101 7.00049 12 7.00049C13.243 7.00049 14.25 5.99339 14.25 4.75049C14.25 3.50759 13.243 2.50049 12 2.50049C11.91 2.50049 11.8239 2.51419 11.7369 2.52519";
const tronT = (x) => `M${x} 7.50049a2.75 2.75 0 1 0 0-5.5a2.75 2.75 0 1 0 0 5.5Z`;
const VAIT = "M7 8.74951C4.56096 8.74951 2.45324 10.1468 1.42474 12.181C.805407 13.4059 1.47805 14.8468 2.71401 15.276C3.80715 15.6556 5.26802 16.0005 7 16.0005C8.73198 16.0005 10.19285 15.6556 11.28599 15.276C12.52195 14.8468 13.19459 13.4059 12.57526 12.181C11.54676 10.1468 9.43904 8.74951 7 8.74951Z";
// Khe giữa hai đầu đi theo đầu người trước: đầu người sau vẽ đủ vòng, lùi ra tới đâu lộ ra tới đó.
const KHED = den("dau1", "M7 9.00049a4.25 4.25 0 1 0 0-8.5a4.25 4.25 0 1 0 0 8.5Z");
export const DAU5 = "M7 7a2.25 2.25 0 1 0 0-4.499 2.25 2.25 0 0 0 0 4.5";
/** Hai người dùng chung cho users-<dấu> (cùng cách vẽ với users-plus): bộ phận truoc (cả người trước) mang vai, dau1; dau2 là đầu người sau.
 * vai: nét vai hở chỗ dấu; nen2: nền đầu sau của Outline Duo; khe: lỗ quanh dấu ở bản tô; phu(c, style), phut(c, style): dấu bản nét và bản tô; dau: đầu trước của Outline; DAU5 cho hình gốc có đầu ở y 4,7505, đúng cung tròn mà web vẽ sau khi rút gọn SVG (lệch 0,05). */
export const haiNguoi = ({ vai, nen2, khe, phu, phut = phu, dau = DAU1 }) => ({
  outline: net("dau2", DAU2) + net("vai", vai) + net("dau1", dau) + phu(2, "outline"),
  "outline-duo": mo(0.3, mang("dau2", nen2, 2), mang("dau1", DAU1, 2)) + net("dau2", DAU2) + net("vai", vai) + net("dau1", DAU1) + phu(1, "outline-duo"),
  fill: khoet(KHED, mang("dau2", tronT(12)), "d") + khoet(khe, mang("vai", VAIT)) + mang("dau1", tronT(7)) + phut(2, "fill"),
  "fill-duo": khoet(KHED, mang("dau2", tronT(12), 2, 'opacity=".4"'), "d") + khoet(khe, mang("vai", VAIT, 2, 'opacity=".4"')) + mang("dau1", tronT(7), 2, 'opacity=".4"') + phut(1, "fill-duo"),
});
const DUR = 880, T = 340, D = dai(14, 10.75);
// Bộ phận dau2 của dải trùng tên với đầu người sau: đổi thành dinh. Hai cạnh dải có sẵn độ dài nghỉ từ mốc 0, không lóe dài ra ở 2 ms đầu.
const doi = ({ dau2: dinh, nua, ...bp }) => ({ ...bp, dinh, nua: { ...nua, d: `0L .2809, ${nua.d}` } });
export default {
  y: "Dải đánh dấu nhấc lên cuộn đuôi rồi thả tuột xuống dài hết cỡ, đuôi chữ V chạm đáy làm người trước nhún xuống, người sau nhún theo trễ hơn, dải co lại thì cả hai bật thẳng lên",
  spec: spec(DUR, {
    // Đáy dải chạm 18: lúc động giữ lùi vào 0,12. Đầu dải chỉ kéo cao thêm 1,4 để chừa đầu người sau.
    ...doi(D.bp(DUR, [[2, "L", 0, -0.12], [150, "O", -0.9, -2.1], [180, "G", -0.9, -2.1], [T, "F", -1.4, -0.12], [T + 45, "L", -1.4, -0.12], [T + 180, "G", 0.1, -0.75], [690, "G", -0.12, -0.12], [878.6, "G", 0, -0.12], [879.3, "L", 0, 0]], "0L 0")),
    truoc: { o: "7 16", ty: `${T}L 0, 430O .95, 455L .95, 590G -.35, 710G .06, 810G 0`, r: `${T}L 0, 430O -3, 455L -3, 600G .6, 720G 0` },
    vai: { o: "7 16", up: "truoc", sy: `${T}L 1, 435O .95, 460L .95, 590G 1.03, 710G 1` },
    dau1: { o: "7 4.75", up: "truoc", ty: `${T + 15}L 0, 450O .5, 470L .5, 605G -.35, 725G .05, 820G 0` },
    dau2: { o: "12 4.75", ty: `${T + 70}L 0, 510O .9, 530L .9, 670G -.3, 780G .04, 860G 0`, tx: `${T + 70}L 0, 510O -.35, 530L -.35, 680G 0` },
  }, { tron: true }),
  ve: haiNguoi({
    vai: "M9.1852 9.97339C8.5146 9.67729 7.7807 9.50049 7 9.50049C4.855 9.50049 3 10.7295 2.094 12.5205C1.694 13.3115 2.12201 14.2773 2.96001 14.5684C3.99101 14.9266 5.368 15.2515 7 15.2515C7.6273 15.2515 8.2033 15.1934 8.75 15.114",
    nen2: "M11.0194 6.77564C11.3158 6.91939 11.6485 7 12 7C13.2427 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2427 2.5 12 2.5C11.6485 2.5 11.3158 2.58061 11.0194 2.72436C11.3268 3.33318 11.5 4.02137 11.5 4.75C11.5 5.47863 11.3268 6.16682 11.0194 6.77564Z",
    // Khoảng hở 1,5 như hình gốc, một mảng kéo thẳng xuống dưới đầu dải: đuôi rụt lên thì vai không lòi góc ra.
    khe: den("dinh", "M9.5 24V11.75A3.25 3.25 0 0 1 12.75 8.5H22V24z"),
    phu: (c, s) => D.ve(c, s).replaceAll('"dau2"', '"dinh"'),
  }),
};
