import { spec, track, mang, den } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { gat, veDau } from "./side-profile-heart.mjs";
// Nét cổ của side-profile-heart dài 5,0667; ở đây dài 8 để đầu nhấc cao vẫn nối với sọ, vẽ bao nhiêu thì dài bấy nhiêu; vạch đáy cổ đứng yên.
const DAI = 5.0667, DAIM = 8, KHOP = [11.6667, 18], TREN = 17.87, DAY = 21.6667;
export const coDai = (ve) => Object.fromEntries(Object.entries(ve).map(([k, s]) => [k, s.replaceAll(`v-${DAI}`, `v-${DAIM}`).replaceAll('data-part="co" fill="none"', 'data-part="day" fill="none"')]));
/** Như gat của side-profile-heart, thêm phần cổ rướn: nét cổ dài thêm, mảng cổ ("co") xô và giãn quanh đáy theo chỗ nối với sọ nên không hở. */
export const gatVuon = (dur, m) => {
  const g = gat(dur, m), dai = (c) => ({ ...c, d: c.d.replace(/L (-?[\d.]+)/g, (_, v) => `L ${(1 - ((1 - v) * DAI) / DAIM).toFixed(4)}`) });
  const [R, X, Y] = ["r", "tx", "ty"].map((k) => track(k, m[k] || "0L 0", dur));
  const co = khung(dur, `${KHOP[0]} ${DAY}`, undefined, (t) => {
    const a = (tai(R, t) * Math.PI) / 180, b = TREN - KHOP[1], u = tai(X, t) - b * Math.sin(a), h = DAY - KHOP[1] - b * Math.cos(a) - tai(Y, t);
    return { k: (-Math.atan(u / h) * 180) / Math.PI, sy: h / (DAY - TREN) };
  });
  return { ...g, ct: dai(g.ct), cp: dai(g.cp), co };
};
const tron = (x, y, r) => `M${x} ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
const MAT = tron(16.3333, 9.6667, 1), MATT = tron(16.6667, 9.3333, 1.3333), MATD = tron(17.3333, 9.3333, 1.3333);
export const DUR = 940;
/** Mắt đi trước, cổ theo sau; chớp là mắt dẹt lại quanh giữa mắt. */
export const nhinXa = ({ dau, mat }) => spec(DUR, { ...gatVuon(DUR, dau), mat: { o: "16.6667 9.4667", up: "so", ...mat } }, { tron: true });
export default {
  y: "Mắt liếc xuống rồi đưa lên nhìn xa trước, cổ rướn dài và đầu ngẩng theo sau, chớp mắt một cái trên cao rồi hạ về",
  spec: nhinXa({
    dau: { r: "150O 3.5, 210L 3.5, 460G -14, 610L -14, 790G 1.5, 900G 0", tx: "210L 0, 460G .9, 610L .9, 790G 0", ty: "150O .3, 210L .3, 460G -.7, 610L -.7, 790G .1, 900G 0" },
    mat: { tx: "110O .3, 140L .3, 290G -.3, 610L -.3, 760G 0", ty: "110O 1.2, 140L 1.2, 290G -2, 600L -2, 750G .3, 880G 0", sy: "470L 1, 530S .45, 555L .45, 630S 1", sx: "470L 1, 530S 1.4, 555L 1.4, 630S 1" },
  }),
  ve: coDai({ ...veDau((c) => mang("mat", MAT, c), den("mat", MATT)), "fill-duo": veDau((c) => mang("mat", MATD, c), "")["fill-duo"] }),
};
