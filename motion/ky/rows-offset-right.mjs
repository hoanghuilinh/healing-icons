import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
const am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0), Y = [2.3333, 10, 17.6667];
/** tren, giua, duoi: kênh của ba cuốn sách (gốc co giãn ở mép trái, trên mặt dưới của cuốn; goc: gốc khác); mui: { tx, ty, gap }; gap: mỗi cánh khép vào bao nhiêu độ. */
export const chongSach = (dur, { tren, giua, duoi, mui: { gap, ...m } }, goc = "1.3333") => {
  const op = hienDong(dur), H = (i, k) => gon({ o: `${goc} ${Y[i] + (goc === "1.3333" ? 5 : 2)}`, ...k }), canh = (r) => gon({ o: "21.6667 12", ...m, r, op });
  return spec(dur, { h1: H(0, tren), h2: H(1, giua), h3: H(2, duoi), yen: yenNghi(dur), m1: canh(am(gap)), m2: canh(gap) }, { tron: true });
};
// Hai điểm phụ diện tích 0 nới khung bao để lúc sách nghiêng Chromium không vẽ mép thành bậc thang.
const NOI = (y) => `M-2 ${y - 4}h0ZM20 ${y + 8}h0Z`;
const sach = (y) => `M3.6667 ${y}h9.3333a1.3333 1.3333 0 0 1 1.3333 1.3333v1.3333a1.3333 1.3333 0 0 1-1.3333 1.3333h-9.3333a1.3333 1.3333 0 0 1-1.3333-1.3333v-1.3333a1.3333 1.3333 0 0 1 1.3333-1.3333Z`;
const ba = (f) => Y.map((y, i) => f("h" + (i + 1), y)).join("");
const vien = ba((k, y) => net(k, sach(y) + NOI(y)).replace('linecap="round"', 'linecap="butt"')), long = ba((k, y) => mang(k, sach(y) + NOI(y), 2));
const TO = (i, y = [2, 9.3333, 16.6667][i]) => `M3.6667 ${y}h9.3333a2.3333 2.3333 0 0 1 2.3333 2.3333v.6667a2.3333 2.3333 0 0 1-2.3333 2.3333h-9.3333a2.3333 2.3333 0 0 1-2.3333-2.3333v-.6667a2.3333 2.3333 0 0 1 2.3333-2.3333Z${NOI(y)}`;
const dac = (c) => ba((k, y) => mang(k, TO(k[1] - 1), c)), canh = (c) => net("m1", "M21.6667 12 18.3333 8.6667", c, AN) + net("m2", "M21.6667 12 18.3333 15.3333", c, AN), muiNet = (c) => net("yen", "M18.3333 15.3333 21.6667 12 18.3333 8.6667", c) + canh(c);
const FM = "M19.04 7.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333Z";
export const VE = {
  outline: vien + muiNet(2), "outline-duo": mo(0.3, long) + vien + muiNet(1),
  fill: mang("yen", FM, 2) + canh(2) + dac(1), "fill-duo": mo(0.4, dac(2)) + mang("yen", FM) + canh(1),
};
const DUR = 950;
export default {
  y: "Chồng sách bị xô sang phải: cuốn trên trượt xa nhất, cuốn giữa trượt nửa đường hích mũi tên dạt ra, cuốn dưới đứng yên thành bậc thang, rồi cả chồng được dồn về so cho bằng mép",
  spec: chongSach(DUR, {
    tren: { tx: "183.333L 0, 350O 5.6, 450L 5.6, 600G -.25, 733.333S 0", sx: "133.333S .84, 183.333L .84, 316.667O 1, 550L 1, 633.333S .92, 766.667S 1", ty: "183.333L 0, 300O -.7, 450L -.7, 566.667S 0" },
    giua: { tx: "200L 0, 366.667O 2.55, 466.667L 2.55, 616.667G -.25, 750S 0", sx: "133.333S .9, 200L .9, 333.333O 1, 566.667L 1, 650S .95, 783.333S 1" },
    duoi: { tx: "216.667L 0, 383.333O .5, 466.667L .5, 616.667G -.25, 750S 0", sx: "133.333S .96, 216.667L .96, 350O 1, 566.667L 1, 650S .97, 783.333S 1" },
    mui: { tx: "133.333S -.5, 200L -.5, 350O 1.25, 466.667L 1.25, 633.333S -.4, 783.333S 0", gap: "200L 0, 350O 7, 466.667L 7, 633.333S -3, 783.333S 0" },
  }),
  ve: VE,
};
