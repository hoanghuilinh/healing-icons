import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
const KINH = "M13.5 15.25a2.25 2.25 0 1 0 0-4.5a2.25 2.25 0 1 0 0 4.5", CAN = "M15.09 14.59L16.75 16.25";
// Hai bản tô: kính liền cán của hình gốc; mắt kính ở Fill Duo của hình gốc hơi méo, giữ nguyên.
const VANH = "M13.5 10C11.8433 10 10.5 11.3427 10.5 13C10.5 14.6573 11.8433 16 13.5 16C14.0564 16 14.5774 15.8486 15.024 15.5847L16.2197 16.7803C16.5126 17.0732 16.9874 17.0732 17.2803 16.7803C17.5732 16.4874 17.5732 16.0126 17.2803 15.7197L16.0847 14.524C16.3486 14.0774 16.5 13.5564 16.5 13C16.5 11.3427 15.1567 10 13.5 10Z", MAT = "M12 13C12 12.1713 12.6715 11.5 13.5 11.5C14.3285 11.5 15 12.1713 15 13C15 13.8287 14.3285 14.5 13.5 14.5C12.6715 14.5 12 13.8287 12 13Z", MATD = "M15 13C15 12.1713 14.3285 11.5 13.5 11.5C12.6715 11.5 12 12.1713 12 13C12 13.8287 12.6715 14.5 13.5 14.5C14.3125 14.5 15 13.8086 15 13Z";
const dia = (r) => `M13.5 ${13 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-3.6, -2.7], L = Math.hypot(DX, DY), RONG = 0.45;
// Kính đi chéo vào lòng vali qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó, như folder-search.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) + 2.2 * a * (1 - a); return { tx: DX * a - (DY / L) * w, ty: DY * a + (DX / L) * w }; };
const lia = khung(DUR, "13.5 13", undefined, tam);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
const HO = den("quang", dia(4.42)) + netDen("quang", CAN, 4.4);
export default {
  y: "Kính lúp lia một vòng vào giữa lòng vali để tìm, vali chao ngả ra cho soi, kính lùi về thì vali đu lại, quai chùng xuống rồi bật lên",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G .96, 470L .96, 590G 1, 680G .95, 820G 1" },
    quang: { o: "13.5 13", up: "kinh", s: "130L 1, 250G .95, 470L .95, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty), s: "130L 1, 300G 1.08, 460L 1.08, 590G 1" },
    than: { o: "9 1.5", r: "195L 0, 375S 4.4, 480L 4.4, 655G -1, 800G 0", ty: "195L 0, 375S -.65, 480L -.65, 655G .15, 800G 0" },
    quai: { o: "9 1.25", ty: "520L 0, 700G .6, 860G 0" },
  }, { tron: true }),
  ve: vali({
    mep: [8.52948, 8.7574], mepD: [8.55591, 8.7784], ho: HO + den("giua", dia(4.2)), hoN: HO + den("giua", dia(4.2)),
    nen: "M9 13C9 10.5186 11.0186 8.5 13.5 8.5C14.3465 8.5 15.1311 8.74443 15.8051 9.15613C15.9594 9.25033 16.25 9.15298 16.25 8.87848V6.75012C16.25 5.64512 15.355 4.75012 14.25 4.75012H3.75C2.645 4.75012 1.75 5.64512 1.75 6.75012V13.2501C1.75 14.3551 2.645 15.2501 3.75 15.2501H9C9.2784 15.2501 9.4929 15.011 9.434 14.887C9.1612 14.3129 9 13.6771 9 13Z",
    to: "M10.1457 16C9.43326 15.204 9 14.1527 9 13C9 10.5141 11.015 8.5 13.5 8.5C14.9135 8.5 16.175 9.15168 17 10.1712V",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", VANH + (s === "fill" ? MAT : MATD), c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c))),
};
