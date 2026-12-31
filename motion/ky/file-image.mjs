import { spec, net, mang, khoet, den, track } from "./_dung.mjs";
import { gap, khung, tai, netGoc, nenDuo, trangTo, trangDuo } from "./file.mjs";
const VIEN = "M3.6667 19V5c0-1.4733 1.1933-2.6667 2.6667-2.6667h7.448c.3533 0 .6933.14.9427.3907l5.2187 5.2187c.2507.2507.3907.5893.3907.9427v10.1147c0 1.4733-1.1933 2.6667-2.6667 2.6667H6.3333c-1.4733 0-2.6667-1.1933-2.6667-2.6667Z";
const TRANG = "M20.6493 7.236L15.4307 2.0173C14.9893 1.576 14.404 1.3333 13.7813 1.3333H6.3333C4.3107 1.3333 2.6667 2.9773 2.6667 5V19C2.6667 21.0227 4.3107 22.6667 6.3333 22.6667H17.6667C19.6893 22.6667 21.3333 21.0227 21.3333 19V8.8853C21.3333 8.2627 21.0907 7.676 20.6493 7.236Z";
// Sườn núi vẽ dài thêm đúng độ dốc ra ngoài hai mép trang rồi cắt theo trang, nên núi trồi sụt mà chân núi luôn liền trang.
const SUON = "M-.2641 27.6L13.1147 14.2187c1.0413-1.0413 2.7293-1.0413 3.7707 0L26.4 23.7333", NUI = SUON + "V36H-.2641z", MOR = SUON + "V36H-.2641z";
const NUIF = "M-.9 26.82L12.4073 13.5117c1.4297-1.4297 3.7552-1.4297 5.1849 0L26.4 22.3195V36H-.9z";
const TRON = "M8.3333 13.3334a1.6667 1.6667 0 1 0 0-3.3334 1.6667 1.6667 0 0 0 0 3.3334Z";
const trong = (d) => den("than", `M-53-53h130v130h-130z${d}`, 'fill-rule="evenodd"');
/** Mặt trời khuất sau núi, chừa một khe để ở một màu không dính vào sườn núi. */
const matTroi = (khe, c) => khoet(den("nui", NUIF, `stroke="#000" stroke-width="${khe}"`), mang("troi", TRON, c), "t");
// Bản Fill: mặt trời và núi là lỗ khoét; mặt trời khoét chỉ hiện phần trời cách sườn núi 1,1 đơn vị nên hai lỗ không chạm nhau; núi khoét trong lòng khung trang.
const FILL_T = `<mask id="IDs" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path fill="#fff" d="M-54-54h132v132h-132z"/>${den("nui", NUIF, 'stroke="#000" stroke-width="2.2"')}</mask><mask id="IDk" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48"><path data-part="than" fill="#fff" stroke="#000" stroke-width="2" d="${VIEN}"/></mask>`;
const DO = Math.PI / 180;
/** Mặt trời đi theo cung tâm (16.6667, 14.6667): troi là góc cung, s là độ to quanh chính nó. */
export const canh = (dur, { nui, troi, s }) => {
  const R = track("r", troi, dur), S = track("s", s, dur);
  return { nui: { o: "15 20.6667", up: "than", ...nui }, troi: khung(dur, "8.3333 11.6667", "than", (t) => { const g = tai(R, t) * DO, c = Math.cos(g), k = Math.sin(g); return { tx: 8.3333 - 8.3333 * c + 3 * k, ty: 3 - 8.3333 * k - 3 * c, s: tai(S, t) }; }) };
};
const DUR = 940;
export default {
  y: "Núi thụt xuống lấy đà rồi trồi vọt lên giữa trang, mặt trời lặn khuất sau sườn núi rồi vọt lên theo cung, đúng lúc nó ló khỏi núi thì cả tờ giấy phồng ra như hít một hơi, góc giấy gập phất nhẹ, rồi tất cả lắng về",
  spec: spec(DUR, {
    than: { o: "12 12.6667", sx: "215S .95, 320L .95, 545O 1.055, 590L 1.055, 740G .992, 860G 1", sy: "215S .955, 320L .955, 545O 1.05, 590L 1.05, 740G .992, 860G 1" },
    ...gap(DUR, "215S 1.08, 320L 1.08, 570O .55, 610L .55, 770G 1.08, 880G 1"),
    ...canh(DUR, { nui: { ty: "150O 1.6, 185L 1.6, 370O -1.7, 430L -1.7, 640G .35, 800G 0" }, troi: "215S -46, 320L -46, 545O 15, 590L 15, 750G -2.5, 870G 0", s: "400L 1, 545O 1.2, 600L 1.2, 750G .97, 870G 1" }),
  }, { tron: true }),
  ve: {
    outline: khoet(trong(VIEN), net("nui", SUON, 2)) + matTroi(4, 2) + netGoc(1) + net("than", VIEN),
    "outline-duo": nenDuo(den("nui", NUI)) + khoet(trong(VIEN), net("nui", SUON)) + matTroi(4, 1) + netGoc(1) + net("than", VIEN),
    fill: FILL_T + trangTo(`<g data-lop="" mask="url(#IDk)">${den("nui", NUIF)}</g><g data-lop="" mask="url(#IDs)">${den("troi", TRON)}</g>`),
    "fill-duo": trangDuo() + khoet(trong(TRANG), mang("nui", NUIF)) + matTroi(2.4, 1),
  },
};
