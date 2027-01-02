import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/house-heart.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, bot } from "./_giay.mjs";
import { hinhNha } from "./_nha.mjs";
const DUR = 1040, HAI = thieuGiay(11.3555, 11.3789);
// Nhà lăn trên góc đáy trái (tâm góc bo): nghiêng bao nhiêu thì vừa lăn vừa trượt sang trái bấy nhiêu.
const NGA = "178L 0, 330O -14, 405S -17, 480S -15, 600F 0, 680O -3.6, 755F 0";
const R = doc("r", NGA, DUR);
const nha = { o: "6.3333 19", r: NGA, tx: bot(ghi((t) => (R(t) * Math.PI * 7) / 180, DUR), 0.03) };
const dau = { o: "18.6667 21", s: "110S .84, 140L .84, 300O 1.2, 390S 1.12, 470S 1.17, 585G .9, 720S 1.04, 860S 1", r: "110S -7, 140L -7, 300O 5, 470S -3, 590G 0", tx: "110S .5, 140L .5, 300O .4, 470S .9, 610G .5, 800S 0", ty: "110S .5, 140L .5, 300O -1, 470S -.4, 590G .5, 720S 0" };
const TIM = [[18.67, 16.38], [16.7, 15.33], [14.33, 17.68], [15.3, 20.5], [18.67, 23], [22, 20.5], [23, 17.68], [20.63, 15.33], [18.67, 16.38]];
const M = dua(DUR, dau);
export default {
  y: "Tim bóp lại rồi phồng to đội bổng một bên nhà, nhà nghiêng hẳn lên góc trái, chênh vênh lắc lư ở điểm thăng bằng, rồi tim xẹp xuống, nhà mất chỗ tựa đổ sập về nền, nhà nẩy nhẹ một cái và đứng yên",
  spec: spec(DUR, {
    nha, dau,
    ...moc(DUR, HAI, nha, null, (t) => { const q = TIM.map((p) => M(t, p)); return q.slice(1).map((p, i) => [q[i], p]); }, { ho: 3.6, v: 1.8 }),
  }, { tron: true }),
  ve: hinhNha(goc.ve, HAI, "3.7333", "4"),
};
