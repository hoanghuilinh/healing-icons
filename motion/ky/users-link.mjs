import { spec, net, den } from "./_dung.mjs";
import { haiNguoi } from "./users-bookmark.mjs";
// Mẫu dấu mắt xích như user-link.
const DAU1 = "M7 7C8.24264 7 9.25 5.99264 9.25 4.75C9.25 3.50736 8.24264 2.5 7 2.5C5.75736 2.5 4.75 3.50736 4.75 4.75C4.75 5.99264 5.75736 7 7 7Z";
const M1 = "M12 15.75H11.5C10.5335 15.75 9.75 14.9665 9.75 14V13C9.75 12.0335 10.5335 11.25 11.5 11.25H12", M2 = "M15 15.75H15.5C16.4665 15.75 17.25 14.9665 17.25 14V13C17.25 12.0335 16.4665 11.25 15.5 11.25H15";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng: thanh dài ra mà nét vẫn đủ dày.
const G1 = "M12.25 13.5H13.9", G2 = "M13.1 13.5H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
const N1 = "M12 9.12H11.5C9.36 9.12 7.62 10.86 7.62 13V14C7.62 16.14 9.36 17.88 11.5 17.88H14V9.65z", N2 = "M12.9 8.6H15.5C17.7 8.6 19.5 10.79 19.5 13V14C19.5 16.2 17.7 18 15.5 18H12.9z";
// Nét vai của hai bản Outline mang tên riêng: chỉ nét mới rụt lại nhường chỗ dấu, mảng vai ở bản tô giữ nguyên.
const net2 = (ve) => ({ ...ve, ...Object.fromEntries(["outline", "outline-duo"].map((s) => [s, ve[s].replaceAll('"vai"', '"vain"')])) });
const DUR = 880, T = 320;
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, cú giật kéo người trước chúi về phía dây, người sau bị kéo theo trễ hơn, rồi cả hai bật ngửa về thẳng",
  spec: spec(DUR, {
    // Mép phải mắt xích chạm 18: lúc động giữ lùi vào 0,12 đến ms cuối.
    xich: { o: "13.5 13.5", r: "160O 8, 190L 8, 330F -12, 455L -11, 625G 2, 770G 0", tx: "160O -.05, 330F -.25, 455L -.25, 625G -.12, 878L -.12, 879L 0", ty: "160O .5, 190L .5, 330F .2, 455L .2, 625G 0" },
    m1: { o: "11 13.5", up: "xich", tx: "160O .42, 190L .42, 330F -.75, 455L -.7, 625G .12, 770G 0" },
    m2: { o: "16 13.5", up: "xich", tx: "160O -.42, 190L -.42, 330F .05, 455L .05, 625G -.12, 770G 0" },
    t1: { o: "13 13.5", up: "xich", tx: "160O .1, 190L .1, 330F -.7, 455L -.65, 625G .1, 770G 0" },
    t2: { o: "14 13.5", up: "xich", tx: "160O -.1, 190L -.1, 330F .04, 455L .04, 625G 0" },
    truoc: { o: "7 16", r: `${T}L 0, 435O 7, 475L 7, 645G -1.6, 800G 0` },
    vai: { o: "7 16", up: "truoc" },
    vain: { o: "7 16", up: "truoc", d: "250L 0, 330F .06, 475L .06, 645G 0" },
    dau1: { o: "7 4.75", up: "truoc", tx: `${T}L 0, 400O -.7, 500G -.05, 530L -.05, 690G -.25, 830G 0`, ty: `${T}L 0, 400L 0, 500G .2, 530L .2, 690G 0` },
    dau2: { o: "12 4.75", tx: `${T + 40}L 0, 490O 1.25, 520L 1.25, 690G -.2, 840G 0`, ty: `${T + 40}L 0, 490O .7, 520L .7, 690G -.1, 840G 0` },
  }, { tron: true }),
  ve: net2(haiNguoi({
    vai: "M8.1599 9.62868C7.786 9.54688 7.3989 9.50049 7 9.50049C4.855 9.50049 3 10.7295 2.094 12.5205C1.694 13.3115 2.122 14.2773 2.96 14.5684C3.9773 14.9217 5.334 15.24 6.9377 15.2486",
    nen2: "M12 7C13.2426 7 14.25 5.99264 14.25 4.75C14.25 3.50736 13.2426 2.5 12 2.5C11.9218 2.5 10.9783 2.63614 11.0612 2.80937C11.3425 3.39695 11.5 4.05508 11.5 4.75C11.5 5.44048 11.3445 6.09465 11.0666 6.67937C10.9959 6.82819 11.9204 7 12 7Z",
    khe: den("vai", "M12 9H20V18H11.5C9.29 18 7.5 16.2 7.5 14V13C7.5 10.7909 9.29086 9 11.5 9z") + den("m1", N1) + den("m2", N2),
    // Hình gốc Outline Duo vẽ nét đầu người trước hai lần.
    phu: (c, s) => (s === "outline-duo" ? net("dau1", DAU1) : "") + xich(c),
  })),
};
