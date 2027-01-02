import { spec, net, mang } from "./_dung.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
// ===== Chẻ củi: vạch là lưỡi rìu, hai nửa lưới là hai thanh củi toác ra quanh chân thớ =====
const C = luoi((c) => c === 2), DEN = 'data-color="color-2" style="fill:var(--hi-c2,currentColor)"';
/** riu: mốc lên xuống của vạch; toac: mốc góc toác của nửa phải (độ), nửa trái ngược lại; ra: mốc dạt ngang; chan: độ cao của tâm xoay; h: cả hình. */
export const che = (dur, { riu, toac, ra, chan = 21, h }) => ({
  spec: spec(dur, { ...(h ? { root: { o: "12 12", ...h } } : {}), vach: { o: "12 12", ty: riu }, phai: { o: `12 ${chan}`, r: toac, ...(ra ? { tx: ra } : {}) }, trai: { o: `12 ${chan}`, r: nhan(toac, -1), ...(ra ? { tx: nhan(ra, -1) } : {}) } }),
  ve: veVien({
    vach: (c) => net("vach", "M12 3.6667V20.3333", c),
    nen: `<path data-part="trai" ${DEN} d="M12 3.3333H3.3333V20.6667H12Z"/><path data-part="phai" ${DEN} d="M12 3.3333H20.6667V20.6667H12Z"/>`,
    nhom: [["trai", C.filter((o) => o.c < 2)], ["phai", C.filter((o) => o.c > 2)]],
  }),
});
export default {
  y: "Chẻ củi: vạch giữa là lưỡi rìu giơ lên rồi bổ phập xuống, hai nửa lưới chấm như khúc củi toác ra hai bên từ trên xuống thành hình chữ V, khựng một nhịp, rồi khép lại kẹp lấy lưỡi rìu",
  ...che(860, { riu: "125S -.8, 155L -.8, 250F 2.3, 400L 2.3, 590S -.35, 720S 0", toac: "238L 0, 345O 10, 420L 10, 595G -1.3, 700S .4, 790S 0", chan: 17.5 }),
};
