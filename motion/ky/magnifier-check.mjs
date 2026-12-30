import { spec, net, mang, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
// ---- Dùng chung cho các kính lúp có vành hở (magnifier-alert, -check, -slash, -star) ----
export const CAN = "m15.75 15.75-4.111-4.111", CAND = "M11.6073 12.668L15.2197 16.2803C15.5125 16.5732 15.9874 16.5732 16.2803 16.2803C16.5732 15.9874 16.5732 15.5126 16.2803 15.2197L12.668 11.6073C12.3581 12.0018 12.0018 12.3581 11.6073 12.668Z";
export const NEN = "M7.75 13.25a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11", MAT = "M1.5 7.75a6.25 6.25 0 1 1 12.5 0 6.25 6.25 0 0 1-12.5 0";
// Nét vành dài hơn một vòng một đoạn, để lúc khép kín hai đầu tròn chồng hẳn lên nhau, không gồ chỗ nối.
const DAI = 372, diem = (g) => [Math.cos, Math.sin].map((f) => +(7.75 + 5.5 * f((g * Math.PI) / 180)).toFixed(4)).join(" ");
// d chia 1,01 vì bộ máy nhân sẵn d với 1,01.
// Vành ghép từ các cung 6 độ: Chromium vẽ nét đứt trên một cung dài bị ngắn hơn thật (tới 7 độ), đầu vành sẽ nhảy lúc đổi với hình nghỉ.
const cungTron = (a, b) => `M${diem(a)}${Array.from({ length: Math.round((b - a) / 6) }, (_, i) => `A5.5 5.5 0 0 1 ${diem(a + 6 * (i + 1))}`).join("")}`;
/** Vành hở: cung chạy theo chiều kim đồng hồ từ góc dau tới góc cuoi (độ, 0 là hướng 3 giờ, 90 là 6 giờ). moDau, moCuoi: track chữ, mỗi đầu vành thụt lại bao nhiêu độ (dương là hở rộng thêm, âm là khép lại).
 * Cả vành là một nét duy nhất: dài ngắn bằng d, xoay bằng r, nên độ dày và đầu tròn không đổi và không có chỗ nối. up: bộ phận mang vành.
 * ve(màu, goc): goc là mảng gốc của bản tô, dùng lúc nghỉ; nếu mảng gốc liền cả cán thì thêm can(màu) để vẽ cán lúc động. */
export const vanhHo = (dur, id, dau, cuoi, moDau = "0L 0", moCuoi = "0L 0", up = "kinh") => {
  const [a, b] = [moDau, moCuoi].map((s) => track("d", s, dur)), P = cungTron(dau, dau + DAI);
  const hien = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  return {
    bp: {
      [id]: { ...khung(dur, "7.75 7.75", up, (t) => ({ r: tai(a, t), d: Math.max(0, 1 - (cuoi - dau - tai(a, t) - tai(b, t)) / DAI) / 1.01 })), op: hien },
      [id + "c"]: { o: "7.75 7.75", up, op: hien },
      [id + "0"]: { o: "7.75 7.75", up, op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` },
    },
    ve: (c, goc) => (goc ? mang(id + "0", goc, c) : net(id + "0", `M${diem(dau)}A5.5 5.5 0 ${cuoi - dau > 180 ? 1 : 0} 1 ${diem(cuoi)}`, c)) + net(id, P, c, AN),
    can: (c) => net(id + "c", CAN, c, AN),
  };
};

const GOC = "M7.75 1.5a6.25 6.25 0 1 0 3.857 11.168l3.613 3.612a.75.75 0 1 0 1.06-1.06l-3.612-3.613a6.22 6.22 0 0 0 1.331-3.962.75.75 0 1 0-1.5.025l.001.08a4.74 4.74 0 0 1-1.412 3.38 4.75 4.75 0 1 1-1.741-7.854.75.75 0 1 0 .504-1.414A6.2 6.2 0 0 0 7.75 1.5";
const TICH = "M6.75 5.75L9 8.25L13.25 2.75", DUR = 840;
// Vành khép kín khi nét tích đã rút hẳn vào trong, rồi bị đầu nét tích húc bung ra rộng hơn cỡ cũ.
const V = vanhHo(DUR, "vanh", -0.96, 289.64, "55L 0, 175O -36, 232L -36, 335S 15, 425L 15, 600G -3, 740G 0", "55L 0, 175O -36, 232L -36, 335S 15, 425L 15, 600G -3, 740G 0");
export default {
  y: "Nét tích rút vào trong kính cho vành khép kín lại, rồi quất ra húc bung vành, hất cả kính theo hướng nét, vành hở quá một chút rồi về cỡ cũ",
  spec: spec(DUR, {
    kinh: { o: "9 9", tx: "316L 0, 435O 1, 460L 1, 630G -.12, 765G 0", ty: "316L 0, 435O -1, 460L -1, 630G .12, 765G 0" },
    ...V.bp,
    tich: { o: "9 8.25", d: "120O .28, 215L .28, 330F 0", r: "140O -7, 215L -7, 330F 2, 425O 4, 600G -1, 740G 0", s: "215L 1, 330F 1.02, 425O 1.12, 445L 1.12, 610G .98, 740G 1", tx: "140O -.95, 215L -.95, 330F .2, 425O .95, 445L .95, 610G -.1, 740G 0", ty: "140O 1, 215L 1, 330F -.1, 425O -.75, 445L -.75, 610G .1, 740G 0" },
  }, { tron: true }),
  ve: {
    outline: net("kinh", CAN) + V.ve(1) + net("tich", TICH, 2),
    "outline-duo": mang("kinh", NEN, 2, 'opacity=".3"') + net("kinh", CAN) + V.ve(1) + net("tich", TICH),
    fill: V.ve(1, GOC) + V.can(1) + net("tich", TICH, 2),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("kinh", CAND) + net("tich", TICH),
  },
};
