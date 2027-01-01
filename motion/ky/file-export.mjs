import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { gap, netGoc, netDen, khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { doc } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { phim, vePhim } from "./export.mjs";
// Mũi tên là con rắn bò trên đúng vệt của nó: thân thẳng dài theo đầu, khúc móc là vệt đứng yên, đuôi chạy dọc vệt.
// Bản Fill vẽ đầu tên lùi 0,667 so với các style khác, nên có bộ đầu riêng (hậu tố f).
const Y = 14.3333, XD = 5.3333, R = 2.3333, CUNG = Math.PI * R, KEO = 5, DAI = 22, s = (n) => +n.toFixed(4);
const P = (g) => [s(XD - R * Math.sin(g)), s(Y + R * (1 - Math.cos(g)))];
const MOC = `M${XD} ${Y}` + Array.from({ length: 18 }, (_, i) => `A${R} ${R} 0 0 0 ${P(((i + 1) * Math.PI) / 18).join(" ")}`).join("") + `H${s(XD + KEO)}`;
const MOC0 = "c-1.2887 0-2.3333 1.0447-2.3333 2.3333c0 1.2887 1.0447 2.3333 2.3333 2.3333";
// Trang giấy: cạnh phải là bộ phận riêng để phồng ra; phần còn lại cứng.
const TRAI = "M5 10.3333V5C5 3.5273 6.1947 2.3333 7.6667 2.3333H13.7813C14.1347 2.3333 14.4733 2.4736 14.724 2.7236L19.9427 7.9427", DUOI = "M7.6667 21.6667H17.584";
// Cạnh phải phồng ra b: kéo cả hai góc bo hai đầu theo nên đường luôn liền hướng, không thắt. x, y, z: mép phải lúc nghỉ, đầu trên, đầu dưới của cạnh.
const bung = (b, x, x2, y, z) => `${s(x + 0.13 * b)} ${s(y - 0.35)} ${s(x + 0.25 * b)} ${s(y + 0.1 * b)}C${s(x + 0.81 * b)} ${s(y + 1.6 + 0.1 * b)} ${s((x + x2) / 2 + b)} 12 ${s((x + x2) / 2 + b)} ${Y}C${s((x + x2) / 2 + b)} 16.6 ${s(x2 + 0.7 * b)} 17.6 ${s(x2 + 0.35 * b)} ${z}`;
const canh = (b) => `19.9427 7.9427C20.1933 8.1927 ${bung(b, 20.3333, 20.2507, 8.8858, 19.0371)}C20.2293 20.4955 19.0413 21.6667 17.584 21.6667`, tamP = (b) => `M15 9L20.6493 7.236C21.0873 7.6737 ${bung(b, 21.3333, 21.3333, 8.8873, 19)}C21.3333 21.0251 19.6917 22.6667 17.6667 22.6667L15 20Z`;
const TRANGN = "M7.6667 2.3333H13.7813C14.1347 2.3333 14.4733 2.4736 14.724 2.7236L19.9427 7.9427C20.1933 8.1927 20.3333 8.5319 20.3333 8.8857L20.25 19.0371C20.2297 20.4955 19.0419 21.6667 17.5836 21.6667H7.6667C6.1939 21.6667 5 20.4727 5 19V5C5 3.5273 6.1939 2.3333 7.6667 2.3333Z";
const KHOI = "M20.6493 7.236L15.4293 2.016C14.9923 1.5788 14.3995 1.3333 13.7813 1.3333H7.6667C5.6416 1.3333 4 2.9749 4 5V19C4 21.0251 5.6416 22.6667 7.6667 22.6667H17.6667C19.6917 22.6667 21.3333 21.0251 21.3333 19V8.8873C21.3333 8.2679 21.0873 7.6737 20.6493 7.236Z";
const LO = "M14 3.4387c.012-.0053.0053-.0013.0173-.0067l5.2293 5.228-.0027.0067h-3.9093c-.7333 0-1.3333-.6-1.3333-1.3333z", TAM = "M14.3333 2.4693V7a1.3333 1.3333 0 0 0 1.3333 1.3333H20.2133z", GD = "M21.1588 8.0013H16C15.2667 8.0013 14.6667 7.4013 14.6667 6.668V1.508C14.9493 1.6241 15.2091 1.7957 15.4293 2.016L20.6493 7.236C20.8703 7.4569 21.0424 7.7176 21.1588 8.0013Z";
// Cạnh phải đổi dáng theo từng khung nên đi trước mũi tên SOM ms cho mũi không lẫn vào cạnh; mốc đổi dáng né khung của mọi màn để không thấy hai cạnh chồng nhau.
const SOM = 12, MAN = [60, 75, 90, 120, 144];
/** ten: mui (đầu dời sang phải), duoi (đuôi bò tới dọc vệt), cup; giay: mốc của trang; phong: cạnh phải phồng ra; goc: góc gập. */
export const ran = (dur, { mui, duoi, cup, giay, phong, goc }) => {
  const m = doc("tx", mui, dur), q = doc("tx", duoi, dur), c = doc("tx", cup, dur), ph = doc("tx", phong, dur), op = yenDong(dur), F = phim(dur, "c", (t) => [ph(t ? t + SOM : 0)], [0.12], "than", MAN), DOI = [1, 2, dur - 3, dur - 2], LM = CUNG + KEO;
  const dau = (k, x) => ({ ["tren" + k]: khung(dur, `${x} ${Y}`, undefined, (t) => ({ tx: m(t), r: -c(t) })), ["duoi" + k]: khung(dur, `${x} ${Y}`, undefined, (t) => ({ tx: m(t), r: c(t) })), ["can" + k]: { ...khung(dur, `${x} ${Y}`, undefined, (t) => ({ tx: m(t), d: (1 - (x - XD + m(t) - Math.max(0, q(t) - CUNG)) / DAI) / 1.01 }), DOI), op: op.dong } });
  // Đuôi đã tuột hết khỏi móc thì khúc móc tắt (nét ngắn bằng không vẫn để lại một chấm).
  const con = (t) => CUNG - q(t) > 0.05, doi = Array.from({ length: dur - 6 }, (_, i) => i + 3).filter((t) => con(t) !== con(t - 1)).map((t) => `${t - 1}L ${+con(t - 1)}, ${t}L ${+con(t)}`);
  return {
    spec: spec(dur, {
      ...F.bp, than: giay, ...gap(dur, goc),
      ...nhe({ ...dau("", 12.3333), ...dau("f", 11.6667), moc: { ...khung(dur, "12 12", undefined, (t) => ({ d: (1 - Math.max(0.02, CUNG - q(t)) / LM) / 1.01 }), DOI), op: ["0L 0, 1L 1", ...doi, `${dur - 3}L 1, ${dur - 2}L 0`].join(", ") } }),
      yen: { o: "12 12", op: op.yen },
    }, { tron: true }),
    ve: ve(F),
  };
};
const ten = (v, k, x, moc = true) => v("tren" + k, `M${x} ${Y}l-3-3`) + v("duoi" + k, `M${x} ${Y}l-3 3`) + v("can" + k, `M${x} ${Y}H${s(x - DAI)}`, AN) + (moc ? v("yen", `M${x} ${Y}H${XD}` + MOC0) + v("moc", MOC, AN) : v("yen", `M${x} ${Y}H${XD}`));
const ve = (F) => {
  const vien = net("than", TRAI) + net("than", DUOI) + vePhim(F, ([b], a, part) => net(part, "M" + canh(b), 1, a)), n = (c) => (p, d, a) => net(p, d, c, a), them = (v) => vePhim(F, ([b], a, part) => (b > 0 ? v(part, tamP(b), a) : ""));
  return {
    outline: netGoc(1) + ten(n(2), "", 12.3333) + vien,
    "outline-duo": mo(0.3, khoet(den("gm", TAM), mang("than", TRANGN, 2) + vePhim(F, ([b], a, part) => (b > 0 ? mang(part, `M${canh(b)}L15 20V9Z`, 2, a) : "")), "n")) + netGoc(1) + ten(n(1), "", 12.3333) + vien,
    fill: khoet(den("lo", LO) + ten((p, d, a) => netDen(p, d, 6, a), "f", 11.6667), mang("than", KHOI) + them((p, d, a) => mang(p, d, 1, a)), "f") + ten(n(2), "f", 11.6667),
    // Fill Duo: khúc móc dưới luồn ra sau trang giấy.
    "fill-duo": mo(0.4, mang("than", KHOI, 2) + them((p, d, a) => mang(p, d, 2, a))) + mang("gd", GD) + ten(n(1), "", 12.3333, false) + khoet(den("than", "M4 16.6667H40V60H4Z"), net("yen", `M${XD} ${Y}` + MOC0) + net("moc", MOC, 1, AN), "m"),
  };
};
export default {
  y: "Mũi tên như con rắn cuộn đuôi lùi dọc theo khúc móc, rồi trườn vút vào trang, đuôi chạy vòng hết khúc móc tuột theo thành mũi tên thẳng, đầu thúc vào cạnh phải làm giấy phồng ra, góc gập bị luồng gió ép xẹp, rồi nó lùi ra cuộn đuôi lại vào móc, giấy chùng xuống và góc gập bật lên như cũ",
  ...ran(960, {
    mui: "175S -1.6, 215L -1.6, 345F 6, 395O 8, 450S 7.2, 495L 7.2, 690S -.5, 840G 0", duoi: "175S -2, 215L -2, 385S 9, 450O 10.6, 500L 10.5, 720S -.5, 870G 0", cup: "175S 12, 215L 12, 300S 16, 345L 16, 420S 10, 500L 10, 680S 0",
    giay: { o: "12 22.6667", r: "175S -1.5, 345L -1.5, 420O 3, 490L 3, 680S -1.2, 840G 0", tx: "345L 0, 420O .5, 490L .5, 680S -.2, 830G 0" },
    phong: "345L 0, 415O 1.5, 490L 1.4, 600S 0", goc: "262L 1, 365S .5, 515L .5, 650S 1.1, 770S .93, 880S 1",
  }),
};
