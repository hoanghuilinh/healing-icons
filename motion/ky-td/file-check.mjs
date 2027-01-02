import { spec } from "./_td.mjs";
import goc from "../ky/file-check.mjs";
import { moc, dua } from "./_vien.mjs";
import { thieuGiay, phat, hinhGiay } from "./_giay.mjs";
const DUR = 1000, HAI = thieuGiay(10.5013, 10.892);
const dau = { o: "18.6667 18.6667", tx: "130S 2.6, 160L 2.6, 265F 0, 665L 0, 745O .5, 870G 0", ty: "130S 2.6, 160L 2.6, 265F 0, 345O .5, 480G 0, 665L 0, 750O .7, 880G 0", r: "130S 16, 160L 16, 265F 0", s: "160L 1, 265F 1, 330O .93, 470G 1" };
const than = { o: "12 12", ty: "60L 0, 190G 1, 282L 1, 420S -4.4, 530L -4.8, 715S .6, 860G 0", r: "282L 0, 440O -3, 540L -3, 715S .8, 860G 0" };
const M = dua(DUR, dau), C = [18.6667, 18.6667];
export default {
  y: "Tờ giấy đút sâu xuống khe, con dấu từ ngoài góc đóng phập vào, giấy bị rút phắt lên qua nóc khung như rút khỏi máy dập, góc gập phất theo, rồi giấy trượt xuống về chỗ",
  spec: spec(DUR, {
    than, ...phat(DUR, "282L 1, 420O .5, 600S 1.1, 760G .94, 880G 1"), dau,
    tich: { o: "18.1333 18.9333", up: "dau", d: "160L 0, 255G .05, 268L .05, 400O 0", s: "160L 1, 255G .98, 268L .98, 390O 1.18, 560G 1" },
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, C); return [[c, c]]; }, { ho: 8.25, v: 2 }),
  }, { tron: true }),
  ve: hinhGiay(goc.ve, HAI),
};
