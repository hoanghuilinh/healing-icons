import { spec, mang, den } from "./_dung.mjs";
import { thuMuc } from "./folder-bookmark.mjs";
const tron = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const nhip = (k, tre = 95) => ({ roi: 110 + tre * k, dinh: 255 + tre * k, cham: 365 + tre * k });
/** Dấu ba chấm dùng chung cho các họ (user-dots, calendar-dots...): (x, y) là tâm chấm giữa, `buoc` khoảng cách tâm, `r` bán kính. Bộ phận c1, c2, c3 từ trái sang.
 * Động từ: ba chấm nhún xuống rồi nhảy lần lượt như một làn sóng từ trái sang, rơi xuống lún một chút rồi yên. */
export const baCham = (x, y, { buoc = 3, r = 1 } = {}) => {
  const TAM = [-1, 0, 1].map((k) => x + k * buoc), moi = (f) => TAM.map((cx, i) => f(`c${i + 1}`, cx, i)).join("");
  return {
    /** Ba chấm, màu c. */
    ve: (c) => moi((p, cx) => mang(p, tron(cx, y, r), c)),
    /** Khoảng hở rộng w quanh từng chấm, đi theo chấm. */
    ho: (w = 1.4) => moi((p, cx) => den(p, tron(cx, y, r + w))),
    /** Góc khuyết đứng yên (đi theo vật mang dấu): hợp của ba vòng hở lúc nghỉ. */
    khuyet: (w = 1.5) => TAM.map((cx) => tron(cx, y, r + w)).join(""),
    /** Ba mốc của chấm k: rời đất, lên đỉnh, chạm đất. Dùng để vật bên cạnh phản ứng đúng lúc. */
    nhip,
    /** cao: mỗi chấm nhảy lên bao nhiêu; lun: nhún xuống bao nhiêu; tx: mỗi chấm né ngang bao nhiêu trong lúc nhảy (sát khung hay sát nét bên cạnh); phai: chỗ lùi khỏi mép khung giữ tới cuối lượt cho chấm phải; tre: chấm sau trễ hơn chấm trước (ms). */
    bp: (dur, { cao = [2.2, 2.2, 2.2], lun = 1.2, tx = [0, 0, 0], phai = 0, tre = 95 } = {}) => Object.fromEntries(TAM.map((cx, k) => {
      const s = 0.6 * tre * k, { roi: a, dinh: b, cham: c } = nhip(k, tre), d = c + 60, e = c + 200, d2 = k < 2 ? nhip(1, tre).cham + 60 : d, v = k === 2 ? -phai : 0;
      return [`c${k + 1}`, {
        o: `${cx} ${y}`,
        ty: `${s}L 0, ${a}O ${lun}, ${b}O ${-cao[k]}, ${c}F 0, ${d}O .4, ${e}G 0`,
        sy: `${s}L 1, ${a}O .84, ${a + 50}O 1.18, ${b}G 1, ${c}F 1.12, ${d}O .82, ${e}G 1`,
        sx: `${s}L 1, ${a}O 1.12, ${a + 50}O .9, ${b}G 1, ${c}F .94, ${d}O 1.08, ${e}G 1`,
        ...(tx[k] || v ? { tx: `${v ? `2L ${v}, ` : ""}${s + 3}L ${v}, ${a}O ${tx[k]}, ${d2}L ${tx[k]}, ${d2 + 140}G ${v}, ${dur - 1.4}L ${v}, ${dur - 0.7}L 0` } : {}),
      }];
    })),
  };
};
const C = baCham(14, 15), DUR = 900, T = C.nhip(2).roi + 15, CHAM = C.nhip(2).cham;
export default {
  y: "Ba chấm nhún xuống rồi nhảy lần lượt như làn sóng, chấm cuối hất góc thư mục nảy lên hé nắp, rồi tất cả rơi về chỗ",
  spec: spec(DUR, {
    // Chấm giữa né trái để không chạm cạnh phải thư mục; chấm cuối chạm mép 18 nên giữ lùi vào.
    ...C.bp(DUR, { cao: [2.5, 2.3, 2.2], tx: [-0.6, -0.6, -0.3], phai: 0.12 }),
    than: { o: "2.25 16", ty: `${T}L 0, ${T + 130}O -1.1, ${CHAM}F .2, ${CHAM + 170}G 0`, r: `${T}L 0, ${T + 130}O -2.6, ${CHAM}F .5, ${CHAM + 170}G 0` },
    lung: { o: "9 9", up: "than", sy: `${T + 5}L 1, ${T + 145}O 1.07, ${CHAM + 10}F .98, ${CHAM + 175}G 1` },
    truoc: { o: "9 16", up: "than" },
  }, { tron: true }),
  ve: thuMuc({
    lung: 9.094, vai: "M15.75 12.0153V8.75a2 2 0 0 0-2-2", vaiD: "M15.75 12.254V8.75a2 2 0 0 0-2-2", day: 7.7603, ho: C.ho(),
    nen: "M13.75 6.75H4.25C3.145 6.75 2.25 7.645 2.25 8.75V13.25C2.25 14.355 3.145 15.25 4.25 15.25H8.51236C8.50418 15.1678 8.5 15.0844 8.5 15C8.5 13.6186 9.62155 12.5 11 12.5C11.5623 12.5 12.0819 12.6861 12.5 13.0003C12.9181 12.6861 13.4377 12.5 14 12.5C14.5019 12.5 14.9604 12.6294 15.3505 12.8806C15.5913 13.0357 15.75 12.5619 15.75 12.2755V8.75C15.75 7.645 14.855 6.75 13.75 6.75Z",
    khuyet: C.khuyet() + "M11 15V21H20V15z", khuyetD: "M8.708 16C8.574 15.6938 8.5 15.3556 8.5 15C8.5 13.6186 9.62155 12.5 11 12.5H20V20H8.708Z",
  }, C.ve),
};
