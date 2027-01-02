import { spec } from "./_td.mjs";
import goc from "../ky/envelope-plus.mjs";
import { moc, dua, roi } from "./_vien.mjs";
import { thieuThu, hinhThu } from "./_thu.mjs";
const DUR = 980, HAI = thieuThu(12.836, 11.236);
const cong = { o: "18.3333 18.3333", deu: 90, r: "140S -18, 155L -18, 370S 96, 470G 90", tx: "140S 1.3, 155L 1.3, 370S 0, 500S .2, 640G 0", ty: "140S 2.4, 155L 2.4, 370S 2.2, 500S 2.3, 640G 0, 720O .7, 860G 0", s: "140S .9, 155L .9, 300S 1.08, 420S 1" };
// Gốc xoay ở tâm góc bo dưới trái: góc ấy lăn sát mặt bàn, phong bì dựng lên mà không rời chỗ tựa.
const than = { o: "5 17", r: `205L 0, 400S -22, 490S -24, ${roi(490, 650, -24, 0)}, 715O -3.5, 790F 0, 900G 0`, sy: "650L 1, 690O .97, 790G 1" };
const M = dua(DUR, cong), d4 = [[15, 18.3333], [21.6667, 18.3333], [18.3333, 15], [18.3333, 21.6667]];
export default {
  y: "Dấu cộng chui xuống gầm góc phải, xoay bật một phần tư vòng như cái kích bẩy phong bì dựng chéo hẳn trên góc trái, nắp thư há ra, rồi phong bì đổ sập về nằm phẳng",
  spec: spec(DUR, {
    than, cong,
    nap: { o: "12 7.6667", up: "than", ty: "250L 0, 430S -1.7333, 560S -1.6, 660F .15, 780G 0", sx: "250L 1, 430S .98, 560L .98, 660F 1" },
    napd: { o: "12 6.2667", up: "than", sy: "250L 1, 430S .7, 560S .73, 660F 1.03, 780G 1" },
    ...moc(DUR, HAI, than, null, (t) => { const q = d4.map((p) => M(t, p)); return [[q[0], q[1]], [q[2], q[3]]]; }, { ho: 3.8, v: 2.2 }),
  }, { tron: true }),
  ve: hinhThu(goc.ve, HAI),
};
