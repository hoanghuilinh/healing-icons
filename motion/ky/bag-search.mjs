import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { khung, netDen } from "./file.mjs";
import { tuiXach } from "./bag-user.mjs";
const KINH = "M14 16.25C15.2426 16.25 16.25 15.2426 16.25 14C16.25 12.7574 15.2426 11.75 14 11.75C12.7574 11.75 11.75 12.7574 11.75 14C11.75 15.2426 12.7574 16.25 14 16.25Z", CAN = "M15.59 15.59L17.25 17.25";
const KINHT = "M17.78,16.72l-1.205-1.205c.263-.446,.425-.96,.425-1.514,0-1.654-1.346-3-3-3s-3,1.346-3,3,1.346,3,3,3c.555,0,1.068-.162,1.514-.425l1.205,1.205c.146,.146,.338,.22,.53,.22s.384-.073,.53-.22c.293-.293,.293-.768,0-1.061Zm-5.28-2.72c0-.827,.673-1.5,1.5-1.5s1.5,.673,1.5,1.5c0,.413-.168,.787-.438,1.058,0,0-.002,0-.002,.002s0,.002-.002,.002c-.271,.271-.645,.438-1.058,.438-.827,0-1.5-.673-1.5-1.5Z";
const KINHD = "M14 11C12.3432 11 11 12.3432 11 14C11 15.6568 12.3432 17 14 17C14.5563 17 15.0773 16.8485 15.524 16.5846L16.7197 17.7803C17.0126 18.0732 17.4874 18.0732 17.7803 17.7803C18.0732 17.4874 18.0732 17.0126 17.7803 16.7197L16.5846 15.524C16.8485 15.0773 17 14.5563 17 14C17 12.3432 15.6568 11 14 11ZM12.5 14C12.5 13.1716 13.1716 12.5 14 12.5C14.8284 12.5 15.5 13.1716 15.5 14C15.5 14.8284 14.8284 15.5 14 15.5C13.1716 15.5 12.5 14.8284 12.5 14Z";
const dia = (r) => `M14 ${14 - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0-${2 * r}`;
// 1 ms cuối kính thôi nép 0,16 và cán về chạm mép 18 như hình gốc (mực 0,66, ngưỡng của motion:ky 0,6). Đổi 930 thì phép đo có thể rơi đúng mốc đó.
const DUR = 930, T0 = 130, T1 = 590, [DX, DY] = [-3.7, -2.7], L = Math.hypot(DX, DY), RONG = 0.5;
// Kính đi chéo vào lòng túi qua khoảng trống giữa hai đầu nét, lượn một vòng hẹp rồi ra lại đúng khoảng trống đó, như suitcase-search. Cán chạm mép 18 nên nép vào 0,16 tới sát lúc hết.
const tam = (t) => { const u = Math.min(1, Math.max(0, (t - T0) / (T1 - T0))), e = 0.5 * u + 0.5 * u * u * (3 - 2 * u), a = (1 - Math.cos(2 * Math.PI * e)) / 2, w = RONG * a ** 3 * Math.sin(2 * Math.PI * e) - 0.05 * a, nep = t < 2 ? -0.08 * t : t >= DUR - 1 ? 0 : -0.16; return { tx: nep + DX * a - (DY / L) * w, ty: nep + DY * a + (DX / L) * w }; };
const lia = khung(DUR, "14 14", undefined, tam, [2, DUR - 3, DUR - 1]);
delete lia.up;
const nua = (v) => v.replace(/L (-?[\d.]+)/g, (_, x) => `L ${(x / 2).toFixed(4)}`);
const HO = den("quang", dia(4.3)) + netDen("quang", CAN, 4.2) + den("giua", dia(4.2));
const nen = "M12.667 4.75H5.334C4.297 4.75 3.431 5.543 3.341 6.577L2.689 14.077C2.587 15.245 3.508 16.25 4.681 16.25C5.14919 16.25 9.94127 16.4329 9.94127 15.9458C9.65845 15.3569 9.5 14.6969 9.5 14C9.5 11.5147 11.5147 9.5 14 9.5C14.2418 9.5 14.4791 9.51907 14.7105 9.55578C15.1018 9.61785 14.6879 6.88347 14.659 6.577C14.57 5.543 13.704 4.75 12.667 4.75Z";
const ve = tuiXach({
  mep: ["14.8552 8.8364", 9.27649], ho: HO, nen,
  to: "M9.5,14c0-2.481,2.019-4.5,4.5-4.5,.6,0,1.171,.123,1.695,.337l-.289-3.325c-.125-1.432-1.302-2.512-2.739-2.512H5.333c-1.437,0-2.615,1.08-2.739,2.512l-.652,7.5c-.067,.766,.193,1.53,.712,2.097s1.258,.892,2.027,.892h5.989c-.72-.798-1.17-1.843-1.17-3Z",
  toD: "M12.6675 4C14.1045 4 15.2805 5.08 15.4055 6.512L15.6939 9.82972C15.1711 9.61712 14.5992 9.5 14 9.5C11.5148 9.5 9.5 11.5148 9.5 14C9.5 15.153 9.93366 16.2047 10.6468 17.001H4.6815C3.9125 17.001 3.1735 16.676 2.6545 16.109C2.1355 15.542 1.8755 14.778 1.9425 14.012L2.5945 6.512C2.7185 5.08 3.8965 4 5.3335 4H12.6675Z",
}, (c, s) => (/fill/.test(s) ? mang("kinh", s === "fill" ? KINHT : KINHD, c, 'fill-rule="evenodd"') : net("kinh", KINH, c) + net("kinh", CAN, c)));
// Kính vào lòng túi nên nền nhạt Outline Duo cũng hở theo kính, lỗ hẹp hơn chỗ khuyết sẵn để lúc nghỉ không đụng mép.
const nhat = mang("tui", nen, 2, 'opacity=".3"');
ve["outline-duo"] = ve["outline-duo"].replace(nhat, khoet(HO, nhat, "n"));
// Chân quai của bản Fill dài xuống trong lòng túi: kính lên cao thì phải khoét cả nó, nếu không lòi mẩu trong lỗ.
ve.fill = ve.fill.replace(/<path data-part="quai"[^>]*>/, (q) => khoet(HO, q, "k"));
export default {
  y: "Kính lúp lia một vòng vào giữa lòng túi để tìm, túi đu ngả ra quanh tay cầm cho soi, quai chùng lại, kính lùi về thì túi rơi về kéo quai căng, đáy túi quật theo sau",
  spec: spec(DUR, {
    kinh: { ...lia, r: "130O -6, 330G 14, 590G 0, 680G -3, 820G 0", s: "130O .88, 280G .88, 470L .88, 590G 1, 680G .95, 820G 1" },
    quang: { o: "14 14", up: "kinh", s: "130L 1, 250G .95, 470L .95, 600G 1" },
    giua: { ...lia, tx: nua(lia.tx), ty: nua(lia.ty), s: "130L 1, 300G 1.08, 460L 1.08, 590G 1" },
    deo: { o: "9 .75", r: "195L 0, 375S 4.5, 470L 4.5, 660G -.75, 800G 0", ty: "195L 0, 225L .1, 660L .1, 800G 0" },
    tui: { o: "9 4.75", up: "deo", k: "215L 0, 410S -4, 515L -4, 705G 1.2, 840G 0", ty: "195L 0, 375S -.9, 470L -.9, 630F .2, 790G 0", sy: "195L 1, 375S .96, 470L .96, 660G 1.025, 820G 1" },
    quai: { o: "9 4.75", up: "deo", ty: "225L 0, 415G .35, 510L .35, 650F 0" },
  }, { tron: true }),
  ve,
};
