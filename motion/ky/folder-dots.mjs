import { spec, mang, den } from "./_dung.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const tron = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const nhip = (k, tre = 95) => ({ roi: 110 + tre * k, dinh: 255 + tre * k, cham: 365 + tre * k });
/** Dấu ba chấm dùng chung cho các họ (user-dots, calendar-dots...): (x, y) là tâm chấm giữa, `buoc` khoảng cách tâm, `r` bán kính. Bộ phận c1, c2, c3 từ trái sang.
 * Động từ: ba chấm nhún xuống rồi nhảy lần lượt như một làn sóng từ trái sang, rơi xuống lún một chút rồi yên. */
export const baCham = (x, y, { buoc = 4, r = 1.3333 } = {}) => {
  const TAM = [-1, 0, 1].map((k) => x + k * buoc), moi = (f) => TAM.map((cx, i) => f(`c${i + 1}`, cx, i)).join("");
  return {
    /** Ba chấm, màu c. */
    ve: (c) => moi((p, cx) => mang(p, tron(cx, y, r), c)),
    /** Khoảng hở rộng w quanh từng chấm, đi theo chấm. */
    ho: (w = 1.8667) => moi((p, cx) => den(p, tron(cx, y, r + w))),
    /** Góc khuyết đứng yên (đi theo vật mang dấu): hợp của ba vòng hở lúc nghỉ. */
    khuyet: (w = 2) => TAM.map((cx) => tron(cx, y, r + w)).join(""),
    /** Ba mốc của chấm k: rời đất, lên đỉnh, chạm đất. Dùng để vật bên cạnh phản ứng đúng lúc. */
    nhip,
    /** cao: mỗi chấm nhảy lên bao nhiêu; lun: nhún xuống bao nhiêu; tx: mỗi chấm né ngang bao nhiêu trong lúc nhảy (sát khung hay sát nét bên cạnh); phai: chỗ lùi khỏi mép khung giữ tới cuối lượt cho chấm phải; tre: chấm sau trễ hơn chấm trước (ms). */
    bp: (dur, { cao = [2.2, 2.2, 2.2], lun = 1.6, tx = [0, 0, 0], phai = 0, tre = 95 } = {}) => Object.fromEntries(TAM.map((cx, k) => {
      const s = 0.6 * tre * k, { roi: a, dinh: b, cham: c } = nhip(k, tre), d = c + 60, e = c + 200, d2 = k < 2 ? nhip(1, tre).cham + 60 : d, v = k === 2 ? -phai : 0;
      return [`c${k + 1}`, {
        o: `${cx} ${y}`,
        ty: `${s}L 0, ${a}O ${lun}, ${b}O ${-cao[k]}, ${c}F 0, ${d}O .5333, ${e}G 0`,
        sy: `${s}L 1, ${a}O .84, ${a + 50}O 1.18, ${b}G 1, ${c}F 1.12, ${d}O .82, ${e}G 1`,
        sx: `${s}L 1, ${a}O 1.12, ${a + 50}O .9, ${b}G 1, ${c}F .94, ${d}O 1.08, ${e}G 1`,
        ...(tx[k] || v ? { tx: `${v ? `2L ${v}, ` : ""}${s + 3}L ${v}, ${a}O ${tx[k]}, ${d2}L ${tx[k]}, ${d2 + 140}G ${v}, ${dur - 1.4}L ${v}, ${dur - 0.7}L 0` } : {}),
      }];
    })),
  };
};
const C = baCham(18.6667, 20), DUR = 900, T = C.nhip(2).roi + 15, CHAM = C.nhip(2).cham;
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm cuối hất góc thư mục nảy lên hé nắp, rồi tất cả rơi về chỗ",
  spec: spec(DUR, {
    // Chấm giữa né trái để không chạm cạnh phải thư mục; chấm cuối chạm mép 24 nên giữ lùi vào.
    ...C.bp(DUR, { cao: [3.3333, 3.0667, 2.9333], tx: [-0.8, -0.8, -0.4], phai: 0.16 }),
    than: { o: "3 21.3333", ty: `${T}L 0, ${T + 130}O -1.4667, ${CHAM}F .2667, ${CHAM + 170}G 0`, r: `${T}L 0, ${T + 130}O -2.6, ${CHAM}F .5, ${CHAM + 170}G 0` },
    lung: { o: "12 12", up: "than", sy: `${T + 5}L 1, ${T + 145}O 1.07, ${CHAM + 10}F .98, ${CHAM + 175}G 1` },
    truoc: { o: "12 21.3333", up: "than" },
  }, { tron: true }),
  ve: thuMuc({
    lung: 12.1253, vai: "M21 16.0204V11.6667a2.6667 2.6667 0 0 0-2.6667-2.6667", vaiD: "M21 16.3387V11.6667a2.6667 2.6667 0 0 0-2.6667-2.6667", day: 10.3471, ho: C.ho(),
    nen: "M18.3333 9H5.6667C4.1933 9 3 10.1933 3 11.6667V17.6667C3 19.14 4.1933 20.3333 5.6667 20.3333H11.3498C11.3389 20.2237 11.3333 20.1125 11.3333 20C11.3333 18.1581 12.8287 16.6667 14.6667 16.6667C15.4164 16.6667 16.1092 16.9148 16.6667 17.3337C17.2241 16.9148 17.9169 16.6667 18.6667 16.6667C19.3359 16.6667 19.9472 16.8392 20.4673 17.1741C20.7884 17.3809 21 16.7492 21 16.3673V11.6667C21 10.1933 19.8067 9 18.3333 9Z",
    khuyet: C.khuyet() + "M14.6667 20V28H26.6667V20z", khuyetD: "M11.6107 21.3333C11.432 20.9251 11.3333 20.4741 11.3333 20C11.3333 18.1581 12.8287 16.6667 14.6667 16.6667H26.6667V26.6667H11.6107Z",
  }, C.ve),
};
