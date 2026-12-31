import { spec, net, mang, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { vali } from "./suitcase-refresh.mjs";
const KINH = "M18 20.3333a3 3 0 1 0 0-6a3 3 0 1 0 0 6", CAN = "M20.12 19.4533L22.3333 21.6667";
// Hai bản tô: kính liền cán của hình gốc; mắt kính ở Fill Duo của hình gốc hơi méo, giữ nguyên.
const VANH = "M18 13.3333C15.7911 13.3333 14 15.1236 14 17.3333C14 19.5431 15.7911 21.3333 18 21.3333C18.7419 21.3333 19.4365 21.1315 20.032 20.7796L21.6263 22.3737C22.0168 22.7643 22.6499 22.7643 23.0404 22.3737C23.4309 21.9832 23.4309 21.3501 23.0404 20.9596L21.4463 19.3653C21.7981 18.7699 22 18.0752 22 17.3333C22 15.1236 20.2089 13.3333 18 13.3333Z", MAT = "M16 17.3333C16 16.2284 16.8953 15.3333 18 15.3333C19.1047 15.3333 20 16.2284 20 17.3333C20 18.4383 19.1047 19.3333 18 19.3333C16.8953 19.3333 16 18.4383 16 17.3333Z", MATD = "M20 17.3333C20 16.2284 19.1047 15.3333 18 15.3333C16.8953 15.3333 16 16.2284 16 17.3333C16 18.4383 16.8953 19.3333 18 19.3333C19.0833 19.3333 20 18.4115 20 17.3333Z";
const dia = (r) => `M18 ${17.3333 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
const DUR = 940, T0 = 130, T1 = 590, [DX, DY] = [-4.8, -3.6], L = Math.hypot(DX, DY), RONG = 0.6;
// Kính đi chéo vào lòng vali qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó, như folder-search.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a * Math.sin(2 * Math.PI * e) + 2.9333 * a * (1 - a); return { tx: DX * a - (DY / L) * w, ty: DY * a + (DX / L) * w }; };
const lia = khung(DUR, "18 17.3333", undefined, tam);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
const HO = den("quang", dia(5.8933)) + netDen("quang", CAN, 5.8667);
export default {
  y: "Kính lúp lia một vòng vào giữa lòng vali để tìm, vali chao ngả ra cho soi, kính lùi về thì vali đu lại, quai chùng xuống rồi bật lên",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -8, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G .96, 470L .96, 590G 1, 680G .95, 820G 1" },
    quang: { o: "18 17.3333", up: "kinh", s: "130L 1, 250G .95, 470L .95, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty), s: "130L 1, 300G 1.08, 460L 1.08, 590G 1" },
    than: { o: "12 2", r: "195L 0, 375S 4.4, 480L 4.4, 655G -1, 800G 0", ty: "195L 0, 375S -.8667, 480L -.8667, 655G .2, 800G 0" },
    quai: { o: "12 1.6667", ty: "520L 0, 700G .8, 860G 0" },
  }, { tron: true }),
  ve: vali({
    mep: [11.3726, 11.6765], mepD: [11.4079, 11.7045], ho: HO + den("giua", dia(5.6)), hoN: HO + den("giua", dia(5.6)),
    nen: "M12 17.3333C12 14.0248 14.6915 11.3333 18 11.3333C19.1287 11.3333 20.1748 11.6592 21.0735 12.2082C21.2792 12.3338 21.6667 12.204 21.6667 11.838V9.0002C21.6667 7.5268 20.4733 6.3335 19 6.3335H5C3.5267 6.3335 2.3333 7.5268 2.3333 9.0002V17.6668C2.3333 19.1401 3.5267 20.3335 5 20.3335H12C12.3712 20.3335 12.6572 20.0147 12.5787 19.8493C12.2149 19.0839 12 18.2361 12 17.3333Z",
    to: "M13.5276 21.3333C12.5777 20.272 12 18.8703 12 17.3333C12 14.0188 14.6867 11.3333 18 11.3333C19.8847 11.3333 21.5667 12.2022 22.6667 13.5616V",
  }, (c, s) => (/fill/.test(s) ? mang("kinh", VANH + (s === "fill" ? MAT : MATD), c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c))),
};
