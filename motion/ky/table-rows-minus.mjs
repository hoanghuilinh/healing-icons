import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { ghi } from "./square-dashed-download.mjs";
import { doiHinh } from "./table-cols-plus.mjs";
import { truCo } from "./table-cols-minus.mjs";
// Dùng chung cho họ table-rows-*: bảng hai hàng, đường kẻ ngang ("ke") trượt lên xuống trong khung ("than"); hai đầu kẻ luôn nằm trên cạnh bên.
const VUONG = "M13.25 2H4.75C3.233 2 2 3.233 2 4.75V13.25C2 14.767 3.233 16 4.75 16H13.25C14.767 16 16 14.767 16 13.25V4.75C16 3.233 14.767 2 13.25 2Z";
const NEN = "M13.25 2.75H4.75C3.645 2.75 2.75 3.645 2.75 4.75V12H15.25V4.75C15.25 3.645 14.355 2.75 13.25 2.75Z";
// Khung lúc động vẽ từ đầu cạnh đáy vòng tới cạnh phải, dài thêm THEM, d rút lại: đầu cạnh phải đi theo đường kẻ một nửa quãng để không thành cục ở chỗ nối.
const THEM = 1.2, NUA = 0.5;
/** moc: [lúc, đường cong, đường kẻ dời dọc (dương là xuống, tối đa 2)]; x, y: chỗ dứt của cạnh đáy và cạnh phải. "khuyet" là chỗ khuyết quanh dấu, đi cùng đầu cạnh phải. */
export const keNgang = (dur, x, y, moc) => {
  const op = doiHinh(dur), dai = x - 4.75 + 8.5 + 8.5 + y - 4.75 + THEM + 3 * 3.137, o = "9 9", up = "than";
  return {
    ke: { o, up, ty: ghi(moc, (v) => v) }, khuyet: { o, up, ty: ghi(moc, (v) => v * NUA) },
    yen: { o, up, op: op.nghi }, vien: { o, up, op: op.dong, d: ghi([[0, "L", 0], ...moc], (v) => (THEM - v * NUA) / dai) },
  };
};
/** x, y: chỗ dứt của cạnh đáy và cạnh phải; dau(màu); ho: chỗ khuyết của hàng dưới quanh dấu (mặt nạ). */
export const haiHang = ({ x, y, ho }, dau) => {
  const vien = (them) => `M${x} 15.25H4.75C3.645 15.25 2.75 14.36 2.75 13.25V4.75C2.75 3.64 3.645 2.75 4.75 2.75H13.25C14.355 2.75 15.25 3.64 15.25 4.75V${y + them}`;
  const ve = net("ke", "M15.25 9H2.75") + net("yen", vien(0)) + net("vien", vien(THEM), 1, AN), duoi = (y) => den("ke", `M-20 ${y}H40V40H-20z`), tren = (y) => den("ke", `M-20 ${y}H40V-20H-20z`);
  return {
    outline: ve + dau(2),
    "outline-duo": khoet(duoi(9), mang("than", NEN, 2, 'opacity=".3"')) + ve + dau(1),
    fill: khoet(den("ke", "M-20 8.25H40V9.75H-20z") + ho, mang("than", VUONG)) + dau(2),
    "fill-duo": khoet(duoi(9), mang("than", VUONG), "a") + khoet(tren(9) + ho, mang("than", VUONG, 2, 'opacity=".4"'), "b") + dau(1),
  };
};
const TRU = "M17.25 14.25H12.25", DUR = 880;
export default {
  y: "Dấu trừ co ngắn và chùng xuống, đường kẻ ngang hạ theo làm hàng dưới thấp lại, rồi dấu trừ kéo dài bật lên hất đường kẻ về chỗ",
  spec: spec(DUR, {
    tru: truCo("14.75 14.25", [[2, "L", 5, -0.12], [165, "O", 1.7, 0, 0.9], [290, "L", 1.7, 0, 0.9], [400, "F", 5, -0.12, 0], [465, "O", 5.3, -0.3, -0.35], [500, "L", 5.3, -0.3, -0.35], [660, "G", 4.85, -0.12, 0.08], [780, "G", 5, -0.12, 0], [DUR - 1.4, "L", 5, -0.12], [DUR - 0.7, "L", 5, 0]]),
    than: { o: "9 16", ty: "345L 0, 480O -.5, 520L -.5, 680G .1, 800G 0" },
    ...keNgang(DUR, 9.42081, 11.25, [[60, "L", 0], [235, "S", 1.8], [340, "L", 1.8], [480, "S", -0.8], [520, "L", -0.8], [680, "G", 0.15], [800, "G", 0]]),
  }, { tron: true }),
  ve: haiHang({
    x: 9.42081, y: 11.25,
    // Chỗ khuyết đi theo cạnh phải, không co theo dấu, để góc bảng không lòi ra.
    ho: netDen("khuyet", TRU, 4.5) + den("than", "M13 14.5H20V20H13z"),
  }, (c) => net("tru", TRU, c)),
};
