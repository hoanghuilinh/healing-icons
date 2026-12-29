import { spec, net, mang, khoet, AN } from "./_dung.mjs";
const THAN = "M2.75 5.25H15.25V13.75C15.25 14.854 14.354 15.75 13.25 15.75H4.75C3.646 15.75 2.75 14.854 2.75 13.75V5.25Z", MUI = "M11.25 10.5L9 12.75L6.75 10.5", CAN = "M9 12.75V8.25", MUID = "M11.25 10.75L9 13L6.75 10.75", CAND = "M9 13V8";
const ten = (c) => net("mui", MUI, c) + net("can", CAN, c), den = (p, d) => `<path data-part="${p}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Hai cánh nắp, mỗi cánh giữ mép giữa của mình: lúc nghỉ hai mép trùng nhau thành một vạch.
const TRAI = "M2.75 5.25L5 2.25H9V5.25", PHAI = "M15.25 5.25L13 2.25H9V5.25";
const THANT = "M4.75 16.5C3.233 16.5 2 15.267 2 13.75V5.25C2 4.836 2.336 4.5 2.75 4.5H15.25C15.664 4.5 16 4.836 16 5.25V13.75C16 15.267 14.767 16.5 13.25 16.5H4.75Z";
const THAND = "M2 4.75C2 4.33579 2.33579 4 2.75 4H15.25C15.6642 4 16 4.33579 16 4.75V14.25C16 15.7682 14.7682 17 13.25 17H4.75C3.23179 17 2 15.7682 2 14.25V4.75Z";
const NAPD = "M5 1C4.76393 1 4.54163 1.11115 4.4 1.3L2.15472 4.29369C2.29182 4.11512 2.50746 4 2.75 4H15.25C15.4928 4 15.7086 4.11536 15.8457 4.29426L13.6 1.3C13.4584 1.11115 13.2361 1 13 1H5Z";
const TRAID = "M5 1C4.764 1 4.5416 1.111 4.4 1.3L2.155 4.294C2.292 4.115 2.507 4 2.75 4H9.3V1Z", PHAID = "M13 1C13.236 1 13.4584 1.111 13.6 1.3L15.8457 4.294C15.7086 4.115 15.4928 4 15.25 4H8.7V1Z";
const T = 340, D = 90, S = T + D, V = S + 50;
// Hộp bị mũi tên dập xuống: lún cả khối (xuong) và bẹp thân (bep) quanh đáy; bản lề nắp hạ đúng bằng mép trên của thân.
const hopD = (day, cao, xuong, bep) => ({
  than: { o: `9 ${day}`, ty: `${T}L 0, ${S}O ${xuong}, ${V + 75}G ${xuong}, ${V + 215}G -.12, ${V + 330}G 0`, sy: `${T}L 1, ${S}O ${1 - bep}, ${V + 75}G ${1 - bep}, ${V + 215}G 1.01, ${V + 330}G 1` },
  le: `${T}L 0, ${S}O ${xuong + bep * cao}, ${V + 75}G ${xuong + bep * cao}, ${V + 215}G ${(-0.12 - 0.01 * cao).toFixed(3)}, ${V + 330}G 0`,
});
const net4 = hopD(16.5, 11.25, 0.95, 0.07), duo = hopD(17, 13, 0.8, 0.07);
const mo4 = (g, tre) => `${T + tre}L 0, ${S + 35 + tre}O ${g}, ${V + 10 + tre}G ${g}, ${V + 150 + tre}F 0`;
// Lúc mở, mép giữa mỗi cánh ngắn bớt ở đầu dưới, để miệng chữ V thông thoáng chứ không dính thành cục.
const canh = (o, g, tre) => ({ o, ty: net4.le, r: mo4(g, tre), d: mo4(0.16, tre) }), canhd = (o, g, tre) => ({ o, ty: duo.le, r: mo4(g, tre), ...HIEN });
const HIEN = { op: "0L 0, .5L 1, 898.8L 1, 899.4L 0" };
// Mũi tên rụt đuôi (thân ngắn lại) để nhấc cao hơn trong lòng hộp mà nét không mỏng đi.
const ten2 = (o, cham, sau, dai) => { const ty = `170O -2, 215G -2, ${T}F ${cham}, ${S}O ${sau}, ${V + 65}G ${sau}, ${V + 205}G -.2, ${V + 310}G 0`; return [{ o, ty }, { o, ty, d: `170O ${1.2 / dai}, 215G ${1.2 / dai}, ${T}F 0` }].map((k) => ({ ...k, ...(k.d ? { d: k.d.replace(/\.(\d{4})\d+/g, ".$1") } : {}) })); };
const [mui, can] = ten2("9 12.75", 0.85, 1.75, 4.5), [muid, cand] = ten2("9 13", 1, 1.6, 5);
export default {
  y: "Mũi tên trong hộp rụt lên rồi rơi dộng xuống đáy, hộp lún nặng, hai cánh nắp bật mở ra hai bên rồi đậy sập lại",
  spec: spec(900, {
    mui, can, muid, cand,
    than: net4.than, trai: canh("2.75 5.25", -22, 0), phai: canh("15.25 5.25", 22, 15),
    thand: duo.than, traid: canhd("2.5 4", -15.5, 0), phaid: canhd("15.5 4", 15.5, 15),
    yend: { o: "9 4", op: "0L 1, .5L 0, 898.8L 0, 899.4L 1" },
  }, { tron: true }),
  ve: {
    outline: net("trai", TRAI) + net("phai", PHAI) + net("than", THAN) + ten(2),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("trai", TRAI) + net("phai", PHAI) + net("than", THAN) + ten(1),
    fill: net("trai", TRAI, 2) + net("phai", PHAI, 2) + khoet(den("mui", MUI) + den("can", CAN), mang("than", THANT)),
    "fill-duo": mang("thand", THAND, 2, 'opacity=".4"') + mang("yend", NAPD) + mang("traid", TRAID, 1, AN) + mang("phaid", PHAID, 1, AN) + net("muid", MUID) + net("cand", CAND),
  },
};
