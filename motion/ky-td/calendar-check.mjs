import { spec } from "./_td.mjs";
import goc from "../ky/calendar-check.mjs";
import { moc, dua, netThieu } from "./_vien.mjs";
const DUR = 980;
// Hai đoạn viền còn thiếu ở góc dưới phải: cạnh phải đi xuống, cạnh đáy đi sang, gặp nhau giữa góc bo.
const goc8 = (a, b) => Array.from({ length: 7 }, (_, i) => { const g = ((a + ((b - a) * i) / 6) * Math.PI) / 180; return [18.3333 + 2.6667 * Math.cos(g), 18.3333 + 2.6667 * Math.sin(g)]; });
const HAI = [[[21, 10.75], ...goc8(0, 45)], [[10.6662, 21], ...goc8(90, 45)]];
const dau = { o: "18.6667 18.6667", tx: "95O -.5, 115L -.5, 320G 3.3, 350L 3.3, 465F 0, 535O 1.8, 720G -.3, 860G 0", ty: "95O -.5, 115L -.5, 320G 3.3, 350L 3.3, 465F 0, 535O 2.1, 720G -.3, 860G 0", r: "115L 0, 320G -16, 350L -16, 465F 0" };
const than = { o: "12 12", tx: "95O .3, 115L .3, 320G -3, 350L -3, 465F 0, 535O 1.3, 720G -.3, 860G 0", ty: "95O .3, 115L .3, 320G -3.3, 350L -3.3, 465F 0, 535O 1.7, 720G -.4, 860G 0", r: "115L 0, 320G -8, 350L -8, 465F 0, 545O 3, 720G -1.5, 870G 0" };
const M = dua(DUR, dau), TAM = [18.6667, 18.6667];
const TO = "M2 7.3333H22V18.3333a3.6667 3.6667 0 0 1-3.6667 3.6667H5.6667a3.6667 3.6667 0 0 1-3.6667-3.6667Z";
export default {
  y: "Tờ lịch nhấc bổng chếch lên trái, con dấu lùi chéo ra ngoài góc dưới phải, rồi hai bên lao vào nhau đóng phập, cùng dúi xuống một nhịp, khoen nảy lên và nét tích vẽ dài ra",
  spec: spec(DUR, {
    than, dau,
    v1: { o: "7.6667 4.3333", up: "than", ty: "465L 0, 545O -1, 660F 0" },
    v2: { o: "16.3333 4.3333", up: "than", ty: "465L 0, 530O -1.2, 645F 0" },
    tich: { o: "18.1333 18.9333", up: "dau", d: "350L 0, 455G .1, 467L .1, 590O 0", s: "350L 1, 455G .95, 467L .95, 590O 1.2, 760G 1" },
    ...moc(DUR, HAI, than, null, (t) => { const c = M(t, TAM); return [[c, c]]; }, { ho: 8.2, v: 1.8 }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, s === "fill-duo" ? h.replace(/(data-part="than"[^>]*? d=")m11\.3333[^"]*/, `$1${TO}`) : netThieu(HAI) + h])),
};
