import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
const NHA = "M4.1933 7.9333 11.1933 2.6133C11.6707 2.2507 12.3307 2.2507 12.8067 2.6133L19.8067 7.9333C20.1387 8.1853 20.3333 8.5787 20.3333 8.9947V19C20.3333 20.4733 19.14 21.6667 17.6667 21.6667H6.3333C4.86 21.6667 3.6667 20.4733 3.6667 19V8.9947C3.6667 8.5773 3.8613 8.1853 4.1933 7.9333Z";
// Lúc động nhà tách ba khúc cắt đầu phẳng (mái, tường co giãn, nền), chỉ chồng ,3 nên mép không đậm; hai lõi hẹp (bề dày 1,2) lót trong nét che chỗ nối; lúc nghỉ là nét liền gốc.
const MAI = "M3.6667 9.6V8.9947C3.6667 8.5773 3.8613 8.1853 4.1933 7.9333L11.1933 2.6133C11.6707 2.2507 12.3307 2.2507 12.8067 2.6133L19.8067 7.9333C20.1387 8.1853 20.3333 8.5787 20.3333 8.9947V9.6", COT = "M3.6667 9.3V18.7M20.3333 9.3V18.7", NEN = "M3.6667 18.4V19C3.6667 20.4733 4.86 21.6667 6.3333 21.6667H17.6667C19.14 21.6667 20.3333 20.4733 20.3333 19V18.4";
const khuc = [["mai", MAI], ["cot", COT], ["nen", NEN]].map(([n, d]) => net(n, d, 1, AN + ' style="stroke-linecap:butt"')).join("") + [["mai", "M3.6667 9V10.8M20.3333 9V10.8"], ["nen", "M3.6667 17.4V19M20.3333 17.4V19"]].map(([n, d]) => net(n, d, 1, AN).replace('stroke-width="2"', 'stroke-width="1.2"')).join("");
const NHAD = "M13.4121 2.1509C12.5777 1.5154 11.4226 1.5166 10.5884 2.1504L3.5887 7.4701C3.0079 7.9113 2.6667 8.5982 2.6667 9.328V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V9.328C21.3333 8.6001 20.9931 7.912 20.4117 7.4705L13.4121 2.1509Z";
const VIENT = "M11.7983 3.4096L4.7984 8.7295C4.7156 8.7924 4.6667 8.89 4.6667 8.9947V19C4.6667 19.9211 5.4123 20.6667 6.3333 20.6667H17.6667C18.5877 20.6667 19.3333 19.9211 19.3333 19V8.9947C19.3333 8.8908 19.2844 8.7924 19.2021 8.7299L12.2016 3.4095C12.0841 3.32 11.9186 3.3183 11.7983 3.4096ZM13.4121 1.8175C12.5777 1.1821 11.4226 1.1833 10.5884 1.8171L3.5887 7.1368C3.0079 7.5779 2.6667 8.2649 2.6667 8.9947V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V8.9947C21.3333 8.2668 20.9931 7.5786 20.4117 7.1372L13.4121 1.8175Z";
const lot = (...k) => k.map(([n, d]) => mang(n, d, 2, AN)).join("");
const tron = (y, r) => `M12 ${y - r}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
// Thân vẽ dài thêm xuống dưới nền rồi cắt ở nền: người nhổm lên mà không hở chân.
const THAN = "M6.708 32V21.6667C7.036 19.036 9.28 17 12 17C14.72 17 16.964 19.036 17.292 21.6667V32", than = (y, d) => khoet(den("dat", `M0 ${y}H24V40H0Z`), d, "t");
const THANT = "M5.7157 32V21.5429C6.1053 18.418 8.7692 16 12 16C15.2308 16 17.8947 18.418 18.2843 21.5429V32Z";
/** Mái theo đầu: dau là dãy mốc của đầu, khe là quãng đầu phải đi thì chạm mái, thup là mái chùng xuống lúc lấy đà, sap là dãy mốc mái từ lúc b (đầu rút xuống) trở đi. Tường co giãn theo đúng quãng của mái. */
export const nha = (dur, dau, khe, thup, b, sap) => {
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`, D = track("ty", dau, dur), T = track("ty", thup, dur), S = track("ty", sap, dur);
  const cao = (t) => (t < b ? Math.min(tai(T, t), tai(D, t) + khe) : tai(S, t));
  return {
    yen: { o: "12 18.6667", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, nen: { o: "12 18.6667", op },
    mai: { ...khung(dur, "12 8.9947", undefined, (t) => ({ ty: cao(t) }), [b]), op }, cot: { ...khung(dur, "12 18.6667", undefined, (t) => ({ sy: 1 - cao(t) / 9.672 }), [b]), op },
  };
};
const DUR = 960, DAU = (d, l = 1.5) => `150O ${l}, 190L ${l}, 420O ${d}, 485L ${d}, 610F 1.2, 670O 2.2, 730L 2.2, 860G -.2, 930G 0`, THANTY = (d) => `150O 1.3, 190L 1.3, 420O ${d}, 485L ${d}, 610F 1, 670O 1.9, 730L 1.9, 860G -.1, 930G 0`;
const SX = "150O 1.04, 190L 1.04, 420O .93, 485L .93, 610F 1, 670O 1.06, 730L 1.06, 860G 1";
export default {
  y: "Người trong nhà rướn dần lên cho đầu đội mái, mái bị nhấc khỏi tường rồi sập mạnh xuống quá chỗ cũ, ấn người rụt đầu thụp vai, rồi mái được tường đẩy về",
  spec: spec(DUR, {
    ...nha(DUR, DAU(-3.9), 2.7, "150O 1.6", 485, "485L -1.2, 610F 2.6, 660O 2.9, 810G -.25, 910G 0"),
    dau: { o: "12 11", ty: DAU(-3.9) }, than: { o: "12 21.6667", ty: THANTY(-3), sx: SX },
    // Bản Fill đầu nằm thấp hơn nên rướn cao hơn mới chạm mái.
    dauf: { o: "12 11", ty: DAU(-5.1) }, thanf: { o: "12 21.6667", ty: THANTY(-4.1), sx: SX },
  }, { tron: true }),
  ve: {
    outline: than(21.6667, net("than", THAN, 2)) + net("dau", tron(11, 2.6667), 2) + net("yen", NHA) + khuc,
    "outline-duo": mo(0.3, khoet(den("dau", tron(11, 2.6667)) + den("than", THAN), mang("yen", NHA, 2) + lot(["mai", MAI + "V12.6H3.6667Z"], ["cot", "M3.6667 9H20.3333V18.9H3.6667Z"], ["nen", NEN + "V16H3.6667Z"]), "n")) + than(21.6667, net("than", THAN)) + net("dau", tron(11, 2.6667)) + net("yen", NHA) + khuc,
    fill: mang("dauf", tron(11.6667, 3), 2) + than(21.5429, mang("thanf", THANT, 2)) + mang("yen", VIENT, 1, 'fill-rule="evenodd"') + khuc,
    "fill-duo": mo(0.4, mang("yen", NHAD, 2), lot(["mai", "M2.6667 9.8V9.328C2.6667 8.5982 3.0079 7.9113 3.5887 7.4701L10.5884 2.1504C11.4226 1.5166 12.5777 1.5154 13.4121 2.1509L20.4117 7.4705C20.9931 7.912 21.3333 8.6001 21.3333 9.328V9.8H20V12.6H4V9.8Z"], ["cot", "M2.6667 9.3H21.3333V18.9H2.6667Z"], ["nen", "M2.6667 18.4V19C2.6667 21.0256 4.3077 22.6667 6.3333 22.6667H17.6667C19.6923 22.6667 21.3333 21.0256 21.3333 19V18.4H20V16H4V18.4Z"])) + mang("dau", tron(11, 3.3333)) + than(22.6467, mang("than", "M5.708 32V21.6667C5.708 21.6253 5.7106 21.584 5.7157 21.5429C6.1053 18.418 8.7692 16 12 16C15.2308 16 17.8947 18.418 18.2843 21.5429C18.2895 21.584 18.292 21.6253 18.292 21.6667V32Z")),
  },
};
