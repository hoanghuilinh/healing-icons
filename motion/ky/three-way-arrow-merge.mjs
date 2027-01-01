import { spec, net, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
// Ba chân chạy dọc theo chính đường của mình dồn vào thân (kênh `d`), cả hình chao quanh một gốc theo phía bị xô. Nhánh vẽ từ chỗ nhập ra ngoài, nét động dài hơn DU ở phía đuôi.
const T = { chop: [12, 2.3333], canh: [[7.6667, 6.6667], [16.3333, 6.6667]], duoi: [12, 20.6667] }, DU = 4, DAI = 2.0407 + 6.552 * Math.SQRT2;
const NHANH = { t: -1, p: 1 }, duong = (h, du) => { const k = du / Math.SQRT2; return `M12 10.5627c0 .7066 ${h * 0.2813} 1.3853 ${h * 0.7813} 1.8853l${+(h * (6.552 + k)).toFixed(3)} ${+(6.552 + k).toFixed(3)}`; };
/** trai, phai: đuôi hai nhánh chạy vào bao nhiêu (âm là lùi ra); ten: mốc mũi tên (duoi là chân giữa chạy lên); chao: mốc r, tx, ty của cả hình. */
export const don = (dur, { trai, phai, chao }, ten) => {
  const op = yenDong(dur), o = "12 10.5627", nhanh = (m) => { const f = doc("tx", m, dur); return { ...khung(dur, o, "than", (t) => ({ d: (1 - (DAI - f(t)) / (DAI + DU)) / 1.01 }), [1, 2, dur - 3, dur - 2]), op: op.dong }; };
  const K = Object.fromEntries(Object.entries(tenKeo(dur, T, ten)).map(([k, v]) => [k, { ...v, up: "than" }])), yen = { o, up: "than", op: op.yen };
  return spec(dur, { than: { o: "12 19", ...chao }, ...nhe({ ...K, td: nhanh(trai), pd: nhanh(phai), ty: yen, py: yen }) }, { tron: true });
};
const chan = (c) => Object.entries(NHANH).map(([k, h]) => net(`${k}y`, duong(h, 0), c) + net(`${k}d`, duong(h, DU), c, AN)).join("");
const ve = (c, dau) => veTen(T, c, (p, d, them) => (p.startsWith("canh") === dau ? net(p, d, c, them) : "")), hai = chan(2) + ve(2, false) + ve(1, true);
export default {
  y: "Ba chân cùng xô một thân: chân trái chạy dồn vào trước, xô cả hình chao sang phải, chân phải dồn vào xô trả sang trái, rồi chân giữa thúc thẳng từ dưới lên, thân bật đứng thẳng và mũi vọt lên, xong ba chân duỗi ra về chỗ",
  spec: don(900, {
    trai: "130S -1.5, 155L -1.5, 290G 5, 560L 5, 800S -.2, 880S 0", phai: "150S -1.5, 250L -1.5, 385G 5, 560L 5, 810S -.2, 880S 0",
    chao: { r: "165L 0, 290S 7.5, 385S -7, 500S 0, 590S 1, 700S 0", tx: "165L 0, 290S .6, 385S -.6, 500S 0" },
  }, { mui: "130S -.4, 200L -.4, 345S -.4, 490G 1.1, 570L 1.1, 790S -.2, 880S 0", duoi: "140S -.8, 345L -.8, 480G 5.6, 560L 5.6, 810S -.2, 885S 0", cup: "345L 0, 440S 8, 520S -4, 700S 0" }),
  ve: { outline: hai, "outline-duo": chan(1) + ve(1, false) + ve(1, true), fill: hai, "fill-duo": mo(0.4, chan(2), ve(2, false)) + ve(1, true) },
};
