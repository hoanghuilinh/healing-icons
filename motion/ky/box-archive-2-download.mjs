import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const THAN = "M3.6667 7H20.3333V18.3333C20.3333 19.8053 19.1387 21 17.6667 21H6.3333C4.8613 21 3.6667 19.8053 3.6667 18.3333V7Z", MUI = "M15 14L12 17L9 14", CAN = "M12 17V11", MUID = "M15 14.3333L12 17.3333L9 14.3333", CAND = "M12 17.3333V10.6667";
const ten = (c) => net("mui", MUI, c) + net("can", CAN, c), den = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Hai cánh nắp, mỗi cánh giữ mép giữa của mình: lúc nghỉ hai mép trùng nhau thành một vạch.
const TRAI = "M3.6667 7L6.6667 3H12V7", PHAI = "M20.3333 7L17.3333 3H12V7";
const THANT = "M6.3333 22C4.3107 22 2.6667 20.356 2.6667 18.3333V7C2.6667 6.448 3.1147 6 3.6667 6H20.3333C20.8853 6 21.3333 6.448 21.3333 7V18.3333C21.3333 20.356 19.6893 22 17.6667 22H6.3333Z";
const THAND = "M2.6667 6.3333C2.6667 5.7811 3.1144 5.3333 3.6667 5.3333H20.3333C20.8856 5.3333 21.3333 5.7811 21.3333 6.3333V19C21.3333 21.0243 19.6909 22.6667 17.6667 22.6667H6.3333C4.3091 22.6667 2.6667 21.0243 2.6667 19V6.3333Z";
const NAPD = "M6.6667 1.3333C6.3519 1.3333 6.0555 1.4815 5.8667 1.7333L2.873 5.7249C3.0558 5.4868 3.3433 5.3333 3.6667 5.3333H20.3333C20.6571 5.3333 20.9448 5.4871 21.1276 5.7257L18.1333 1.7333C17.9445 1.4815 17.6481 1.3333 17.3333 1.3333H6.6667Z";
const TRAID = "M6.6667 1.3333C6.352 1.3333 6.0555 1.4813 5.8667 1.7333L2.8733 5.7253C3.056 5.4867 3.3427 5.3333 3.6667 5.3333H12.4V1.3333Z", PHAID = "M17.3333 1.3333C17.648 1.3333 17.9445 1.4813 18.1333 1.7333L21.1276 5.7253C20.9448 5.4867 20.6571 5.3333 20.3333 5.3333H11.6V1.3333Z";
const T = 340, D = 90, S = T + D, V = S + 50;
// Hộp bị mũi tên dập xuống: lún cả khối (xuong) và bẹp thân (bep) quanh đáy; bản lề nắp hạ đúng bằng mép trên của thân.
const hopD = (day, cao, xuong, bep) => ({
  than: { o: `12 ${day}`, ty: `${T}L 0, ${S}O ${xuong}, ${V + 75}G ${xuong}, ${V + 215}G -.16, ${V + 330}G 0`, sy: `${T}L 1, ${S}O ${1 - bep}, ${V + 75}G ${1 - bep}, ${V + 215}G 1.01, ${V + 330}G 1` },
  le: `${T}L 0, ${S}O ${xuong + bep * cao}, ${V + 75}G ${xuong + bep * cao}, ${V + 215}G ${(-0.16 - 0.01 * cao).toFixed(3)}, ${V + 330}G 0`,
});
const net4 = hopD(22, 15, 1.2667, 0.07), duo = hopD(22.6667, 17.3333, 1.0667, 0.07);
const mo4 = (g, tre) => `${T + tre}L 0, ${S + 35 + tre}O ${g}, ${V + 10 + tre}G ${g}, ${V + 150 + tre}F 0`;
// Lúc mở, mép giữa mỗi cánh ngắn bớt ở đầu dưới, để miệng chữ V thông thoáng chứ không dính thành cục.
const canh = (o, g, tre) => ({ o, ty: net4.le, r: mo4(g, tre), d: mo4(0.16, tre) }), canhd = (o, g, tre) => ({ o, ty: duo.le, r: mo4(g, tre), ...HIEN });
const HIEN = { op: "0L 0, 1L 1, 898.8L 1, 899.4L 0" };
// Mũi tên rụt đuôi (thân ngắn lại) để nhấc cao hơn trong lòng hộp mà nét không mỏng đi.
const ten2 = (o, cham, sau, dai) => { const ty = `170O -2.6667, 215G -2.6667, ${T}F ${cham}, ${S}O ${sau}, ${V + 65}G ${sau}, ${V + 205}G -.2667, ${V + 310}G 0`; return [{ o, ty }, { o, ty, d: `170O ${1.6 / dai}, 215G ${1.6 / dai}, ${T}F 0` }].map((k) => ({ ...k, ...(k.d ? { d: k.d.replace(/\.(\d{4})\d+/g, ".$1") } : {}) })); };
const [mui, can] = ten2("12 17", 1.1333, 2.3333, 6), [muid, cand] = ten2("12 17.3333", 1.3333, 2.1333, 6.6667);
export default {
  y: "Mũi tên trong hộp rụt lên rồi rơi dộng xuống đáy, hộp lún nặng, hai cánh nắp bật mở ra hai bên rồi đậy sập lại",
  spec: spec(900, {
    mui, can, muid, cand,
    than: net4.than, trai: canh("3.6667 7", -22, 0), phai: canh("20.3333 7", 22, 0),
    thand: duo.than, traid: canhd("3.3333 5.3333", -15.5, 0), phaid: canhd("20.6667 5.3333", 15.5, 0),
    yend: { o: "12 5.3333", op: "0L 1, 1L 0, 898.8L 0, 899.4L 1" },
  }, { tron: true }),
  ve: {
    outline: net("trai", TRAI) + net("phai", PHAI) + net("than", THAN) + ten(2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("trai", TRAI) + net("phai", PHAI) + net("than", THAN) + ten(1),
    fill: net("trai", TRAI, 2) + net("phai", PHAI, 2) + khoet(den("mui", MUI) + den("can", CAN), mang("than", THANT)),
    "fill-duo": mang("thand", THAND, 2, 'opacity=".4"') + mang("yend", NAPD) + mang("traid", TRAID, 1, AN) + mang("phaid", PHAID, 1, AN) + net("muid", MUID) + net("cand", CAND),
  },
};
