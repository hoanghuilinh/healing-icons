import { spec, net, den } from "./_dung.mjs";
import { thuMuc, hich } from "./folder-bookmark.mjs";
// Mẫu dấu mắt xích như file-link, cùng chỗ trong khung.
const M1 = "M12 16.75H11.5C10.5335 16.75 9.75 15.9665 9.75 15V14C9.75 13.0335 10.5335 12.25 11.5 12.25H12", M2 = "M15 16.75H15.5C16.4665 16.75 17.25 15.9665 17.25 15V14C17.25 13.0335 16.4665 12.25 15.5 12.25H15";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M12.25 14.5H13.9", G2 = "M13.1 14.5H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
const DUR = 860, DAU = {
  xich: { o: "13.5 14.5", r: "160O 7, 335F -12, 460L -11, 630G 2, 770G 0", tx: "160O 0, 335F -.2, 460L -.2, 630G -.1, 857L -.1, 859L 0", ty: "160O 0, 335F -.32, 460L -.32, 630G 0" },
  m1: { o: "11 14.5", up: "xich", tx: "160O .42, 335F -.85, 460L -.8, 630G .12, 770G 0" },
  m2: { o: "16 14.5", up: "xich", tx: "160O -.42, 335F .05, 460L .05, 630G -.12, 770G 0" },
  t1: { o: "13 14.5", up: "xich", tx: "160O .1, 335F -.7, 460L -.66, 630G .1, 770G 0" },
  t2: { o: "14 14.5", up: "xich", tx: "160O -.1, 335F .04, 460L .04, 630G 0" },
};
// Khoảng hở 1,35 đi theo từng mắt xích; góc khuyết của hình gốc đi theo thư mục.
const HO = den("m1", "M14 10.15H11.5C9.37 10.15 7.65 11.87 7.65 14V15C7.65 17.13 9.37 18.85 11.5 18.85H14z") + den("m2", "M13 10.15H15.5C17.63 10.15 19.35 11.87 19.35 14V15C19.35 17.13 17.63 18.85 15.5 18.85H13z");
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, mắt trong giật thư mục nảy góc, nắp bật hé ra rồi khép lại",
  spec: spec(DUR, { ...hich(325, { dai: 115, ve: 205, ngang: .4 }), ...DAU }, { tron: true }),
  ve: thuMuc({
    lung: 9.094, vai: "M15.75 9.25V8.75C15.75 7.646 14.855 6.75 13.75 6.75", day: 6.75, ho: HO,
    nen: "M13.75 6.75C14.855 6.75 15.75 7.645 15.75 8.75V10.0078C14.3427 9.92103 12.9098 10 11.5 10C9.29086 10 7.48828 11.7909 7.48828 14C7.48828 14.4157 7.46268 14.8348 7.48828 15.25H4.25C3.145 15.25 2.25 14.355 2.25 13.25V8.75C2.25 7.645 3.145 6.75 4.25 6.75H13.75Z",
    khuyet: "M7.62602 16C7.54375 15.6804 7.5 15.3453 7.5 15V14C7.5 11.7909 9.29086 10 11.5 10H15.5C15.8453 10 16.1804 10.0438 16.5 10.126H20V20H7.62602Z",
  }, xich),
};
