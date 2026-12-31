import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
// Hình có thùng rác thật: thùng đứng sau, tờ giấy đứng trước che góc phải. Thùng vẽ đủ cả vách phải và đáy, phần sau tờ giấy bị che, nên giấy nhấc lên thì lộ ra thùng thật.
const THUNG = "M4.3333 4.3333L4.9049 15.7666C4.9581 16.831 5.8367 17.6667 6.9025 17.6667H12.4309C13.4966 17.6667 14.3752 16.831 14.4284 15.7666L14.6 12.3333", VACH = "M15 4.3333L14.7 10.3333";
/** Mẩu vách phải ló trên tờ giấy tụt xuống khuất sau giấy lúc nắp mở (từ a), nhô lại khi nắp sập (vụt lên trong khung cuối, xong đúng lúc b nắp chạm), để không trơ ra một chấm. */
export const vachPhai = (a, b) => ({ o: "15 4.3333", up: "thung", ty: `${a}L 0, ${a + 14}G 4, ${b - 16}L 4, ${b}F 0` });
const THUNGD = "M3.3821 5.3333L3.9062 15.8164C3.9869 17.4147 5.3021 18.6667 6.9023 18.6667H12.431C14.0312 18.6667 15.3464 17.4147 15.4271 15.8164L15.9512 5.3333Z";
const TO = "M12.3333 8.3333H19.6667a2 2 0 0 1 2 2V19.6667a2 2 0 0 1-2 2H12.3333a2 2 0 0 1-2-2V10.3333a2 2 0 0 1 2-2Z", TOT = "M19.6667 22.6667H12.3333C10.6797 22.6667 9.3333 21.321 9.3333 19.6667V10.3333C9.3333 8.679 10.6797 7.3333 12.3333 7.3333H19.6667C21.3203 7.3333 22.6667 8.679 22.6667 10.3333V19.6667C22.6667 21.321 21.3203 22.6667 19.6667 22.6667Z";
const NAPT = "M17 3.3333H12.6667V2.3333C12.6667 1.7812 12.2188 1.3333 11.6667 1.3333H7.6667C7.1146 1.3333 6.6667 1.7812 6.6667 2.3333V3.3333H2.3333C1.7812 3.3333 1.3333 3.7812 1.3333 4.3333S1.7812 5.3333 2.3333 5.3333H17C17.5521 5.3333 18 4.8854 18 4.3333S17.5521 3.3333 17 3.3333Z";
// Miếng lót lấp sợi hở trong tay nắp, nơi hai nét gốc chỉ vừa chạm nhau.
const nap = (c) => mang("nap", "M8.4 2.8H10.9333V3.9H8.4Z", c) + net("nap", "M2.3333 4.3333H17", c) + net("nap", "M7.6667 4.3333V2.3333H11.6667V4.3333", c), G1 = "M14.3333 13H17.6667", G2 = "M14.3333 17H17.6667", T1 = "M13.6667 13H18.3333", T2 = "M13.6667 17H18.3333", dong = (c) => net("g1", G1, c) + net("g2", G2, c);
const che = (hinh, d) => khoet(den("to", d), hinh, "c");
/** Hai dòng chữ trên giấy bị xoá ngắn lại rồi viết ra; a: lúc xoá, b: lúc viết lại. */
export const haiDong = (a, b) => Object.fromEntries([["g1", 13, 0], ["g2", 17, 50]].map(([n, y, t]) => [n, { o: `14.3333 ${y}`, up: "to", d: `${a + t}L 0, ${a + t + 120}G .75, ${b + t}L .75, ${b + t + 150}O 0` }]));
export default {
  y: "Thùng rác và tờ giấy nén xuống, nắp thùng bật ngửa quanh mép trái, tờ giấy nhảy bổng lên cho chữ bị xoá, rồi giấy rơi về, nắp sập xuống làm thùng lún, chữ hiện lại",
  spec: spec(960, {
    thung: { o: "9.6667 18.6667", ty: "150O 1.6, 180L 1.6, 340O 1.9, 440L 1.9, 565F .6, 780G 0", sy: "150O .88, 340O .95, 440L .95, 565F 1, 625O .87, 780G 1.02, 890G 1", sx: "150O 1.02, 330O 1, 560L 1, 625O 1.03, 780G 1" },
    nap: { o: "2.6667 4.3333", up: "thung", r: "150L 0, 345O -20, 445G -19, 565F 0, 640O -2.5, 740G 0" },
    vach: vachPhai(141, 565),
    to: { o: "16 22.6667", ty: "150O 1, 200L 1, 385O -1.6, 430L -1.6, 565F .2, 625O .9, 780G -.2, 890G 0", tx: "200G 0, 385O 1.25, 430L 1.25, 565F 0", r: "200G 0, 385O -5, 430L -5, 565F 0", sy: "150O .9, 330O 1.03, 430L 1, 565L 1, 625O .92, 780G 1.01, 890G 1" },
    ...haiDong(250, 580),
  }, { tron: true }),
  ve: {
    outline: che(net("thung", THUNG, 2) + net("vach", VACH, 2) + nap(2), TO) + net("to", TO) + dong(1),
    "outline-duo": mang("to", TO, 2, 'opacity=".3"') + che(net("thung", THUNG) + net("vach", VACH) + nap(1), TO) + net("to", TO) + dong(1),
    fill: che(net("thung", THUNG, 2) + net("vach", VACH, 2) + mang("nap", NAPT, 2), TO) + khoet(netDen("g1", T1) + netDen("g2", T2), mang("to", TOT), "g"),
    "fill-duo": che(mang("thung", THUNGD) + mang("nap", NAPT, 2, 'opacity=".4"'), TOT) + mang("to", TOT, 2, 'opacity=".4"') + net("g1", T1) + net("g2", T2),
  },
};
