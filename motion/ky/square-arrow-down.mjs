import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
import { k60 } from "./repeat-2.mjs";
import { RONG, netRong } from "./screen-sharing.mjs";
// ===== Dùng chung cho họ square-arrow-*: cái hộp nặng, cứng (bộ phận hop, chạy liên tục) và mũi tên trong hộp (tenManh). Mọi thứ là transform nên không có nấc, khe giữ đều ở mọi tần số. =====
//   spec: hopTen(DUR, H, { hop, ten, root }), ve: veHopTen(H, duo). Mốc viết bằng số khung 60 Hz. H: như tenManh (mui, huong, dai, toi, canh); duo: đường mũi tên của Fill Duo.
const W = 4.714, so = (n) => +n.toFixed(4), k = (o) => Object.fromEntries(Object.entries(o).map(([a, v]) => [a, ["o", "up", "deu"].includes(a) ? v : k60(v)]));
const VO = "M17.6667 20.3333H6.3333C4.8606 20.3333 3.6667 19.1395 3.6667 17.6667V6.3333C3.6667 4.8606 4.8606 3.6667 6.3333 3.6667H17.6667C19.1395 3.6667 20.3333 4.8606 20.3333 6.3333V17.6667C20.3333 19.1395 19.1395 20.3333 17.6667 20.3333Z";
const KHOI = "M17.6667 2.6667H6.3333C4.3107 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6893 4.3107 21.3333 6.3333 21.3333H17.6667C19.6893 21.3333 21.3333 19.6893 21.3333 17.6667V6.3333C21.3333 4.3107 19.6893 2.6667 17.6667 2.6667Z";
export const hopTen = (dur, H, { hop, ten, root, tam = 0 }) => spec(dur, { ...(root ? { root: k(root) } : {}), hop: k(hop), ...tenManh(dur, H, k(ten), tam) }, { tron: true });
export const veHopTen = (H, duo) => {
  const [dx, dy] = H.huong, c = H.canh * CHEO, p = (f, v) => `${so(H.mui[0] + f * dx - v * dy)} ${so(H.mui[1] + f * dy + v * dx)}`, O = p(0, 0), D = [["tl", `M${O}L${p(-H.toi, 0)}`], ["ct", `M${O}L${p(-c, -c)}`], ["cp", `M${O}L${p(-c, c)}`]], YEN = `M${p(-c, -c)}L${O}L${p(-c, c)}M${O}L${p(-H.dai, 0)}`;
  const ten = (m) => net("yen", YEN, m) + D.map(([n, d]) => net(n, d, m, AN)).join(""), vo = netRong("hop", VO);
  return {
    outline: vo + ten(2), "outline-duo": mang("hop", VO + RONG, 2, 'opacity=".3"') + vo + ten(1),
    fill: khoet(netDen("yen", YEN) + D.map(([n, d]) => netDen(n, d, 2, AN)).join(""), mang("hop", KHOI + RONG)),
    "fill-duo": mang("hop", KHOI + RONG, 2, 'opacity=".4"') + mang("yen", duo) + D.map(([n, d]) => net(n, d, 1, AN)).join(""),
  };
};
export const HINH = { mui: [12, 16.3333], huong: [0, 1], dai: 8.6667, toi: 10.5, canh: W };
export const DUO = "M16.04 13.7067 12.7067 17.04C12.512 17.2347 12.256 17.3333 12 17.3333 11.744 17.3333 11.488 17.236 11.2933 17.04L7.96 13.7067C7.5693 13.316 7.5693 12.6827 7.96 12.292 8.3507 11.9013 8.984 11.9013 9.3747 12.292L11.0013 13.9187V7.6667C11.0013 7.1147 11.4493 6.6667 12.0013 6.6667 12.5533 6.6667 13.0013 7.1147 13.0013 7.6667V13.9187L14.628 12.292C15.0187 11.9013 15.652 11.9013 16.0427 12.292 16.4333 12.6827 16.4333 13.316 16.0427 13.7067H16.04Z";
export default {
  y: "Thang máy đứt cáp: hộp được kéo lên rồi đứt dây rơi phịch xuống trước, mũi tên bị bỏ lại chạm trần co rúm, hộp chạm đất bẹp một cái thì mũi tên mới rớt dộng xuống sàn, rồi hộp kéo lên lại chỗ",
  spec: hopTen(1000, HINH, {
    hop: { o: "12 21.3333", ty: "10S -2.4, 13L -2.4, 19F 2.1, 41L 2.1, 53S -.3, 59S 0", sy: "19L 1, 21O .94, 25S 1, 28L 1, 30O .95, 35S 1.01, 41S 1", sx: "19L 1, 21O 1.03, 25S 1, 28L 1, 30O 1.025, 35S 1, 41S 1" },
    ten: { mui: "10S -2, 13L -2, 16S -2.3, 21L -1.4, 22.5L -1.3, 28F 3.5, 41L 3.1, 53S -.2, 59S 0", duoi: "10S -2.3, 13L -2.3, 16S -2, 19F 1.6, 21O 2.6, 23L 2.6, 28F 4.6, 31O 6.2, 38S 3.1, 41L 3.1, 53S -.2, 59S 0", cup: "13L 0, 20S 4, 23L 4, 28F 0, 30O -8, 38S 0" },
  }),
  ve: veHopTen(HINH, DUO),
};
