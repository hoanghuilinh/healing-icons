import { spec, net, mang, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// ---- Dùng chung cho các kính lúp có vành hở (magnifier-alert, -check, -slash, -star) ----
export const CAN = "m21 21-5.4813-5.4813", CAND = "M15.4764 16.8907L20.2929 21.7071C20.6833 22.0976 21.3165 22.0976 21.7071 21.7071C22.0976 21.3165 22.0976 20.6835 21.7071 20.2929L16.8907 15.4764C16.4775 16.0024 16.0024 16.4775 15.4764 16.8907Z";
export const NEN = "M10.3333 17.6667a7.3333 7.3333 0 1 0 0-14.6667 7.3333 7.3333 0 0 0 0 14.6667", MAT = "M2 10.3333a8.3333 8.3333 0 1 1 16.6667 0 8.3333 8.3333 0 0 1-16.6667 0";
// Nét vành dài hơn một vòng một đoạn, để lúc khép kín hai đầu tròn chồng hẳn lên nhau, không gồ chỗ nối.
const DAI = 372, diem = (g) => [Math.cos, Math.sin].map((f) => +(10.3333 + 7.3333 * f((g * Math.PI) / 180)).toFixed(4)).join(" ");
// d chia 1,01 vì bộ máy nhân sẵn d với 1,01.
// Vành ghép từ các cung 6 độ: Chromium vẽ nét đứt trên một cung dài bị ngắn hơn thật (tới 7 độ), đầu vành sẽ nhảy lúc đổi với hình nghỉ.
const cungTron = (a, b) => `M${diem(a)}${Array.from({ length: Math.round((b - a) / 6) }, (_, i) => `A7.3333 7.3333 0 0 1 ${diem(a + 6 * (i + 1))}`).join("")}`;
/** Vành hở: cung chạy theo chiều kim đồng hồ từ góc dau tới góc cuoi (độ, 0 là hướng 3 giờ, 90 là 6 giờ). moDau, moCuoi: track chữ, mỗi đầu vành thụt lại bao nhiêu độ (dương là hở rộng thêm, âm là khép lại).
 * Cả vành là một nét duy nhất: dài ngắn bằng d, xoay bằng r, nên độ dày và đầu tròn không đổi và không có chỗ nối. up: bộ phận mang vành.
 * ve(màu, goc): goc là mảng gốc của bản tô, dùng lúc nghỉ; nếu mảng gốc liền cả cán thì thêm can(màu) để vẽ cán lúc động. */
export const vanhHo = (dur, id, dau, cuoi, moDau = "0L 0", moCuoi = "0L 0", up = "kinh") => {
  const [a, b] = [moDau, moCuoi].map((s) => track("d", s, dur)), P = cungTron(dau, dau + DAI);
  const hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return {
    bp: {
      [id]: { ...khung(dur, "10.3333 10.3333", up, (t) => ({ r: tai(a, t), d: Math.max(0, 1 - (cuoi - dau - tai(a, t) - tai(b, t)) / DAI) / 1.01 })), op: hien },
      [id + "c"]: { o: "10.3333 10.3333", up, op: hien },
      [id + "0"]: { o: "10.3333 10.3333", up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    },
    ve: (c, goc) => (goc ? mang(id + "0", goc, c) : net(id + "0", `M${diem(dau)}A7.3333 7.3333 0 ${cuoi - dau > 180 ? 1 : 0} 1 ${diem(cuoi)}`, c)) + net(id, P, c, AN),
    can: (c) => net(id + "c", CAN, c, AN),
  };
};

const GOC = "M10.3333 2a8.3333 8.3333 0 1 0 5.1427 14.8907l4.8173 4.816a1 1 0 1 0 1.4133-1.4133l-4.816-4.8173a8.2933 8.2933 0 0 0 1.7747-5.2827 1 1 0 1 0-2 .0333l.0013.1067a6.32 6.32 0 0 1-1.8827 4.5067 6.3333 6.3333 0 1 1-2.3213-10.472 1 1 0 1 0 .672-1.8853A8.2667 8.2667 0 0 0 10.3333 2";
const TICH = "M9 7.6667L12 11L17.6667 3.6667", DUR = 840;
// Vành khép kín khi nét tích đã rút hẳn vào trong, rồi bị đầu nét tích húc bung ra rộng hơn cỡ cũ.
const V = vanhHo(DUR, "vanh", -0.96, 289.64, "55L 0, 175O -36, 232L -36, 335S 15, 425L 15, 600G -3, 740G 0", "55L 0, 175O -36, 232L -36, 335S 15, 425L 15, 600G -3, 740G 0");
export default {
  y: "Nét tích rút vào trong kính cho vành khép kín lại, rồi quất ra húc bung vành, hất cả kính theo hướng nét, vành hở quá một chút rồi về cỡ cũ",
  spec: spec(DUR, {
    kinh: { o: "12 12", tx: "316L 0, 435O 1.3333, 460L 1.3333, 630G -.16, 765G 0", ty: "316L 0, 435O -1.3333, 460L -1.3333, 630G .16, 765G 0" },
    ...V.bp,
    tich: { o: "12 11", d: "120O .28, 215L .28, 330F 0", r: "140O -7, 215L -7, 330F 2, 425O 4, 600G -1, 740G 0", s: "215L 1, 330F 1.02, 425O 1.12, 445L 1.12, 610G .98, 740G 1", tx: "140O -1.2667, 215L -1.2667, 330F .2667, 425O 1.2667, 445L 1.2667, 610G -.1333, 740G 0", ty: "140O 1.3333, 215L 1.3333, 330F -.1333, 425O -1, 445L -1, 610G .1333, 740G 0" },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + net("tich", TICH, 2),
    "outline-duo": mang("kinh", NEN, 2, 'opacity=".3"') + net("kinh", CAN) + V.ve(1) + net("tich", TICH),
    fill: V.ve(1, GOC) + V.can(1) + net("tich", TICH, 2),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("kinh", CAND) + net("tich", TICH),
  },
};
