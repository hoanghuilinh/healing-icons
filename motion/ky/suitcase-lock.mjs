import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { netDen } from "./file.mjs";
const CANG = "M12.75 12.75V11.25C12.75 10.422 13.422 9.75 14.25 9.75C15.078 9.75 15.75 10.422 15.75 11.25V12.75", KHOA = "M16.25 12.75H12.25C11.698 12.75 11.25 13.198 11.25 13.75V15.25C11.25 15.802 11.698 16.25 12.25 16.25H16.25C16.802 16.25 17.25 15.802 17.25 15.25V13.75C17.25 13.198 16.802 12.75 16.25 12.75Z";
const KHOAT = "M12.25 12H16.25A1.75 1.75 0 0 1 18 13.75V15.25A1.75 1.75 0 0 1 16.25 17H12.25A1.75 1.75 0 0 1 10.5 15.25V13.75A1.75 1.75 0 0 1 12.25 12Z";
// Vali riêng của icon này: khoá mở thì nửa trên vali hé lên như nắp, bản lề ở giữa cạnh trái, nên thân tách làm nắp (nap) và đáy (day). Lúc nghỉ là một khối liền (lien).
const Y = 10, QUAI = "M6.25 9V2.25C6.25 1.698 6.698 1.25 7.25 1.25H10.75C11.302 1.25 11.75 1.698 11.75 2.25V9", QUAID = "M7 2.25C7 2.112 7.112 2 7.25 2H10.75C10.888 2 11 2.112 11 2.25V9H12.5V2.25C12.5 1.284 11.716 .5 10.75 .5H7.25C6.284 .5 5.5 1.284 5.5 2.25V9H7z";
const QUAIT = "M11.75 5.5C11.336 5.5 11 5.164 11 4.75V2.25C11 2.112 10.888 2 10.75 2H7.25C7.112 2 7 2.112 7 2.25V4.75C7 5.164 6.664 5.5 6.25 5.5C5.836 5.5 5.5 5.164 5.5 4.75V2.25C5.5 1.285 6.285 .5 7.25 .5H10.75C11.715 .5 12.5 1.285 12.5 2.25V4.75C12.5 5.164 12.164 5.5 11.75 5.5Z";
const TO = "M9.08716 16C9.03016 15.7592 9 15.5081 9 15.25V13.75C9 12.5911 9.60521 11.5871 10.5073 11.0143C10.6292 9.0541 12.2611 7.5 14.25 7.5C15.3355 7.5 16.3146 7.96291 17 8.70212V6.75C17 5.232 15.768 4 14.25 4H3.75C2.232 4 1 5.232 1 6.75V13.25C1 14.768 2.232 16 3.75 16Z";
const NEN = "M10.5068 11.0176C10.6279 9.05758 12.2597 7.5 14.25 7.5C14.8536 7.5 15.4233 7.64492 15.9285 7.89972C16.0388 7.95542 16.1333 7.84311 16.25 7.63141V6.75C16.25 5.645 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.645 1.75 6.75V13.25C1.75 14.355 2.645 15.25 3.75 15.25H9V13.75C9 12.6206 9.59671 11.6006 10.5068 11.0176Z";
const HO = netDen("cang", CANG, 4.3) + den("khoa", KHOAT, 'stroke="#000" stroke-width="2.8" stroke-linejoin="round"');
/** Mảng thân d màu c, độ mờ op: lúc nghỉ liền khối, lúc động là đáy và nắp cắt ngang ở Y; cat mở khe rộng thêm phía trong bản lề để khe không thành sợi mảnh. */
const hai = (d, c, op, id) => { const h = khoet(HO, mang("lien", d, c) + khoet(den("than", `M-5-5H25V${Y}H2.5V${Y - 0.8}H-5z`), mang("day", d, c, AN), id + "d") + khoet(den("nap", `M-5 ${Y}H25V25H-5z`) + den("cat", `M25 ${Y}H2.9A.4 .4 0 0 0 2.5 ${Y + 0.4}V25H25z`), mang("napm", d, c, AN), id + "n"), id); return op ? mo(op, h) : h; };
const NAP = `M16.25 7.24219V6.75C16.25 5.646 15.355 4.75 14.25 4.75H3.75C2.645 4.75 1.75 5.646 1.75 6.75V${Y}`, DAY = `M1.75 ${Y}V13.25C1.75 14.354 2.645 15.25 3.75 15.25H8.25`;
const CHE = den("nap", "M4 5H14V13H4z"), vien = khoet(CHE, net("quai", QUAI), "q") + net("lien", NAP + DAY.slice(DAY.indexOf("V"))) + net("napm", NAP, 1, AN) + net("day", DAY, 1, AN);
const DUR = 900, T = 500, M = 175, LE = `1.75 ${Y}`;
const HE = `${M}L 0, 345O -9, 400L -8.7, ${T}F 0`, MO = `0L 0, ${M - 1}L 0, ${M}L 1, ${T}L 1, ${T + 1}L 0`;
export default {
  y: "Càng khoá bật mở, nắp vali được thả liền bung hé lên quanh bản lề bên trái, rồi càng sập xuống khoá lại, nắp sập theo, vali lún một nhịp, quai dập xuống rồi nảy lên",
  spec: spec(DUR, {
    // Mép phải ổ khoá chạm 18: lúc động giữ lùi vào 0,12.
    khoa: { o: "14.25 17", tx: `2L -.12, 60G -.2, 490L -.2, 570O -.32, 595L -.32, 740G -.2, 830G -.12, 898.6L -.12, 899.3L 0`, sy: `120O .85, 270O 1, ${T}L 1, ${T + 70}O .84, ${T + 95}L .84, ${T + 250}G 1.02, 840G 1`, sx: `${T}L 1, ${T + 70}O 1.03, ${T + 95}L 1.03, ${T + 250}G 1`, ty: `120O 0, 280O .5, 400L .5, ${T}F .6, ${T + 95}L .6, ${T + 260}G 0` },
    cang: { o: "15.75 12.75", up: "khoa", r: `120L 0, 325P 38, 400L 38, ${T}F 0`, ty: `120L 0, 280O -.45, 400L -.45, ${T}F 0` },
    than: { o: "9 16", ty: `${M}L 0, 345O .8, ${T}L .8, ${T + 95}L .8, ${T + 260}G -.05, 860G 0`, sy: `${T}L 1, ${T + 75}O .93, ${T + 100}L .93, ${T + 260}G 1.01, 860G 1` },
    lien: { o: "9 16", up: "than", op: MO.replace(/ ([01])(?=,|$)/g, (_, v) => ` ${1 - v}`) },
    day: { o: "9 16", up: "than", op: MO },
    nap: { o: LE, up: "than", r: HE }, cat: { o: LE, up: "than", r: HE, ty: `${M}L 0, ${M + 70}O -.45, ${T - 45}L -.45, ${T}F 0` },
    napm: { o: LE, up: "than", r: HE, op: MO },
    // Chỉ bản Outline: mép dưới của nắp vẽ dài ra từ bản lề khi nắp nhấc, rút hết về bản lề trước khi sập.
    mep: { o: LE, up: "than", r: HE, d: `0L 1, ${M + 10}L 1, 300O 0, 425L 0, ${T - 5}S 1`, op: `0L 0, ${M + 10}L 0, ${M + 11}L 1, ${T - 7}L 1, ${T - 6}L 0` },
    quai: { o: LE, up: "than", r: HE, ty: `${M}L 0, 330O .6, 400L .55, ${T}F 0, ${T + 85}O .75, ${T + 105}L .75, ${T + 245}G -.12, 860G 0` },
  }, { tron: true }),
  ve: {
    outline: vien + net("mep", `M1.75 ${Y}H10.6`, 1, AN) + net("cang", CANG, 2) + net("khoa", KHOA, 2),
    "outline-duo": hai(NEN, 2, 0.3, "a") + mang("khoa", KHOA, 2, 'opacity=".3"') + vien + net("cang", CANG) + net("khoa", KHOA),
    fill: hai(TO, 1, 0, "f") + mang("quai", QUAIT) + net("cang", CANG, 2) + mang("khoa", KHOAT, 2),
    "fill-duo": hai(TO, 2, 0.4, "g") + khoet(den("nap", "M1 4H17V10.5H1z"), mang("quai", QUAID), "q") + net("cang", CANG) + mang("khoa", KHOAT),
  },
};
