import { spec, net, mang, khoet, den, track, AN } from "./_dung.mjs";
import { khung, netDen, tai } from "./file.mjs";
const GIAY = "M20.3333 19V5C20.3333 3.5272 19.1395 2.3333 17.6667 2.3333L6.3333 2.3333C4.8606 2.3333 3.6667 3.5272 3.6667 5V19C3.6667 20.4728 4.8606 21.6667 6.3333 21.6667H17.6667C19.1395 21.6667 20.3333 20.4728 20.3333 19Z";
const DAC = "M17.6667 1.3333H6.3333c-2.0227 0-3.6667 1.644-3.6667 3.6667V19c0 2.0227 1.644 3.6667 3.6667 3.6667H17.6667c2.0227 0 3.6667-1.644 3.6667-3.6667V5c0-2.0227-1.644-3.6667-3.6667-3.6667Z";
const ANH = "M6.6667 6.3333a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1Z", DAI = 8.6667;
const DONG = [["c1", 8.3333], ["c2", 12.3333], ["c3", 16.3333]];
/** Ba dòng chữ neo ở lề phải. Mỗi dòng: { x: đầu trái lùi vào bao nhiêu, tx, ty }. Dòng đầu lúc nghỉ ngắn 2,6667 nên có nét gốc riêng ("n1"). */
export const xepDong = (dur, ...bang) => ({
  n1: { o: "12 12", up: "giay", op: `0L 1, 1L 0, ${dur - 1.4}L 0, ${dur - 0.7}L 1` },
  ...Object.fromEntries(DONG.map(([n, y], i) => {
    const nghi = i ? 0 : 6, { x = "0L 0", ...k } = bang[i], T = track("x", `0L ${nghi}, ${x}`, dur);
    return [n, { ...khung(dur, `16.3333 ${y}`, "giay", (t) => ({ d: tai(T, t) / DAI / 1.01 })), ...k, ...(i ? {} : { op: `0L 0, 1L 1, ${dur - 1.4}L 1, ${dur - 0.7}L 0` }) }];
  })),
});
const dong = (f) => f("n1", "M13.6667 8.3333H16.3333", "") + DONG.map(([n, y], i) => f(n, `M16.3333 ${y}H7.6667`, i ? "" : AN)).join("");
const DUR = 920;
export default {
  y: "Khối ảnh tụt xuống giữa trang, chữ dạt sang phải nhường chỗ, rồi ảnh nhảy trở lại góc trên đẩy dòng ngắn dạt sang phải, hai dòng dài trượt về trễ hơn, như đang xếp trang",
  spec: spec(DUR, {
    giay: { o: "12 12", ty: "120O -.5, 235G 0, 345O 1, 415L 1, 510G .7, 620O -.95, 650L -.95, 790G .25, 895G 0" },
    anh: { o: "8.6667 7.3333", up: "giay", ty: "120O -.8, 330S 5, 410L 5, 560S -.7, 600L -.7, 740G .2, 860G 0", sx: "120O 1.08, 230G .93, 340G 1.08, 410L 1.08, 485G .92, 575G 1.06, 720G 1", sy: "120O .9, 230G 1.1, 340G .92, 410L .92, 485G 1.12, 575G .94, 720G 1" },
    ...xepDong(DUR, { x: "285L 6, 385O 0, 405L 0, 475G 6", ty: "285L 0, 385O -.5, 405L -.5, 520G 0", tx: "490L 0, 580O 1.1, 620L 1.1, 770G -.2, 880G 0" }, { x: "70L 0, 190S 6, 500L 6, 660S 0", tx: "120L 0, 210O .8, 500L .8, 670G 1, 800G -.2, 890G 0" }, { ty: "240L 0, 340O .8, 415L .8, 560G 0", tx: "540L 0, 660O 1, 690L 1, 820G -.2, 900G 0" }),
  }, { tron: true }),
  ve: {
    outline: net("giay", GIAY) + dong((n, d, a) => net(n, d, 2, a)) + mang("anh", ANH, 2),
    "outline-duo": mang("giay", GIAY, 2, 'opacity=".3"') + net("giay", GIAY) + dong((n, d, a) => net(n, d, 1, a)) + mang("anh", ANH),
    fill: khoet(dong((n, d, a) => netDen(n, d, 2, a)) + den("anh", ANH), mang("giay", DAC)),
    "fill-duo": mang("giay", DAC, 2, 'opacity=".4"') + dong((n, d, a) => net(n, d, 1, a)) + mang("anh", ANH),
  },
};
