import { soiDay, chuU, em, DAI, NUT } from "./u-turn-to-left.mjs";
// mui: mũi lên xuống; nang: đáy móc nhấc lên; mo: móc bị banh rộng ra (dương) hay khép lại; duoi: ngạnh móc thò dài hơn (âm) hay ngắn lại; dua: móc đung đưa quanh mũi (độ).
export const MOC = {
  so: ["mui", "nang", "mo", "duoi", "dua"], nghi: "M15.6667 3.3333V16c0 2.7613-2.2387 5-5 5h0c-2.7613 0-5-2.2387-5-5v-5", chop: [15.6667, 3], canh: [[11, 7.6667], [20.3333, 7.6667]],
  day: ([mui, nang, mo, duoi, dua]) => ({
    C: (x) => { const [p, q] = chuU(x), u = em((p + 13) / 15), X = -5 - q - (mo * (q + 5)) / 10, Y = 13 + p - nang * u, g = (dua * u * Math.PI) / 180, c = Math.cos(g), n = Math.sin(g); return [15.6667 + X * c - Y * n, 3 - mui + X * n + Y * c]; },
    dau: duoi, cuoi: DAI, nut: NUT,
  }),
};
export const moiCau = (dur, moc, nac) => soiDay(dur, MOC, moc, nac);
export default {
  y: "Móc câu cắn cá: móc bị cá rỉa kéo chìm xuống, lòng móc banh ra, rồi cần giật phắt lên, cả đáy móc bốc lên cao, lòng móc khép chặt lại, mũi chọc lên trời, xong móc rơi về, nhún dây một cái rồi đứng yên",
  ...moiCau(900, {
    mui: "200S -.88, 230L -.88, 375O 1.75, 430L 1.75, 620S -.35, 790S 0", nang: "95S -.35, 120S .1, 200S .1, 230L .1, 385O 4.4, 410L 4.4, 590S -.5, 740S 0",
    mo: "95S .6, 120S .2, 200S 1.6, 235L 1.6, 380S -1.6, 420L -1.6, 600S .6, 760S 0", dua: "235L 0, 330S -7, 480S 11, 660S -3, 800S 0", cup: "230L 0, 320S 11, 410O -8, 450L -8, 650S 0",
  }, [0.3, 0.5, 0.5, 0.3, 2]),
};
