import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { doiHinh } from "./table-cols-plus.mjs";
import { truCo } from "./table-cols-minus.mjs";
// Dùng chung cho họ table-rows-*: bảng hai hàng, đường kẻ ngang ("ke") trượt lên xuống trong khung ("than"); hai đầu kẻ luôn nằm trên cạnh bên.
const VUONG = "M17.6667 2.6667H6.3333C4.3107 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z";
const NEN = "M17.6667 3.6667H6.3333C4.86 3.6667 3.6667 4.86 3.6667 6.3333V16H20.3333V6.3333C20.3333 4.86 19.14 3.6667 17.6667 3.6667Z";
// Khung lúc động vẽ từ đầu cạnh đáy vòng tới cạnh phải, dài thêm THEM, d rút lại: đầu cạnh phải đi theo đường kẻ một nửa quãng để không thành cục ở chỗ nối.
const THEM = 1.6, NUA = 0.5;
/** moc: [lúc, đường cong, đường kẻ dời dọc (dương là xuống, tối đa 2)]; x, y: chỗ dứt của cạnh đáy và cạnh phải. "khuyet" là chỗ khuyết quanh dấu, đi cùng đầu cạnh phải. */
export const keNgang = (dur, x, y, moc) => {
  const op = doiHinh(dur), dai = x - 6.3333 + 11.3333 + 11.3333 + y - 6.3333 + THEM + 3 * 4.1827, o = "12 12", up = "than";
  return {
    ke: { o, up, ty: ghi(moc, (v) => v) }, khuyet: { o, up, ty: ghi(moc, (v) => v * NUA) },
    yen: { o, up, op: op.nghi }, vien: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...moc], (v) => (THEM - v * NUA) / dai) },
  };
};
/** x, y: chỗ dứt của cạnh đáy và cạnh phải; dau(màu); ho: chỗ khuyết của hàng dưới quanh dấu (mặt nạ). */
export const haiHang = ({ x, y, ho }, dau) => {
  const vien = (them) => `M${x} 20.3333H6.3333C4.86 20.3333 3.6667 19.1467 3.6667 17.6667V6.3333C3.6667 4.8533 4.86 3.6667 6.3333 3.6667H17.6667C19.14 3.6667 20.3333 4.8533 20.3333 6.3333V${y + them}`;
  const ve = net("ke", "M20.3333 12H3.6667") + net("yen", vien(0)) + net("vien", vien(THEM), 1, AN), duoi = (y) => den("ke", `M-26.6667 ${y}H53.3333V53.3333H-26.6667z`), tren = (y) => den("ke", `M-26.6667 ${y}H53.3333V-26.6667H-26.6667z`);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(duoi(12), mang("than", NEN, 2, 'opacity=".3"')) + ve + dau(1),
    fill: khoet(den("ke", "M-26.6667 11H53.3333V13H-26.6667z") + ho, mang("than", VUONG)) + dau(2),
    "fill-duo": khoet(duoi(12), mang("than", VUONG), "a") + khoet(tren(12) + ho, mang("than", VUONG, 2, 'opacity=".4"'), "b") + dau(1),
  };
};
const TRU = "M23 19H16.3333", DUR = 880;
export default {
  y: "Dấu trừ co ngắn và chùng xuống, đường kẻ ngang hạ theo làm hàng dưới thấp lại, rồi dấu trừ kéo dài bật lên hất đường kẻ về chỗ",
  spec: spec(DUR, {
    tru: truCo("19.6667 19", [[2, "L", 6.6667, -0.16], [165, "O", 2.2667, 0, 1.2], [290, "L", 2.2667, 0, 1.2], [400, "F", 6.6667, -0.16, 0], [465, "O", 7.0667, -0.4, -0.4667], [500, "L", 7.0667, -0.4, -0.4667], [660, "G", 6.4667, -0.16, 0.1067], [780, "G", 6.6667, -0.16, 0], [DUR - 1.4, "L", 6.6667, -0.16], [DUR - 0.7, "L", 6.6667, 0]]),
    than: { o: "12 21.3333", ty: "350L 0, 485S -.6667, 520L -.6667, 680G .1333, 800G 0" },
    ...keNgang(DUR, 12.5611, 15, [[60, "L", 0], [235, "S", 2.4], [340, "L", 2.4], [480, "S", -1.0667], [520, "L", -1.0667], [680, "G", 0.2], [800, "G", 0]]),
  }, { tron: true }),
  ve: haiHang({
    x: 12.5611, y: 15,
    // Chỗ khuyết đi theo cạnh phải, không co theo dấu, để góc bảng không lòi ra.
    ho: netDen("khuyet", TRU, 6) + den("than", "M17.3333 19.3333H26.6667V26.6667H17.3333z"),
  }, (c) => net("tru", TRU, c)),
};
