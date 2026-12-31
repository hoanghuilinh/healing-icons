import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Nhà khuyết góc dưới phải, dùng chung cho cả họ house-* có dấu phụ ở góc. Cùng tính với house-heart, house-lock: nhấc một bên quanh góc đáy trái, đập xuống rồi lún.
/** Nhà và dấu ở bốn style.
 * mep: [y đầu tường phải, x đầu nét đáy] của hình gốc; nen, to, toD: riêng đoạn viền khuyết của Outline Duo, Fill, Fill Duo (từ tường phải y 6,746 tới đáy, trước "H4.75");
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,1 đến 0,2 (hoD nếu Fill Duo khác); dau(màu, style). */
export const nhaKhuyet = ({ mep: [vai, day], nen, to, toD = to, ho, hoD = ho }, dau) => {
  const khung = net("nha", `M20.3333 ${vai}V8.9948C20.3333 8.5788 20.1387 8.1852 19.8067 7.9333L12.8067 2.6133C12.3293 2.2507 11.6693 2.2507 11.1933 2.6133L4.1933 7.9333C3.8613 8.1853 3.6667 8.5788 3.6667 8.9948V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H${day}`);
  const khoi = (d) => `M10.5884 1.8171C11.4226 1.1832 12.5777 1.1821 13.4121 1.8175L20.4117 7.1371C20.9931 7.5786 21.3333 8.2667 21.3333 8.9946${d}H6.3333C4.3077 22.6667 2.6667 21.0256 2.6667 19V8.9946C2.6667 8.2649 3.0079 7.5779 3.5887 7.1368Z`;
  const nhat = `M11.1927 2.6134C11.67 2.2507 12.3313 2.2507 12.8073 2.6134L19.8073 7.9337C20.1389 8.1857 20.3333 8.5792 20.3333 8.9949${nen}H6.3333C4.86 21.6668 3.6667 20.4733 3.6667 19.0001V8.9949C3.6667 8.5778 3.8611 8.1857 4.1927 7.9337Z`;
  return {
    outline: khung + dau(2, "outline"),
    "outline-duo": khoet(ho, mang("nha", nhat, 2, 'opacity=".3"')) + khung + dau(1, "outline-duo"),
    fill: khoet(ho, mang("nha", khoi(to))) + dau(2, "fill"),
    "fill-duo": khoet(hoD, mang("nha", khoi(toD), 2, 'opacity=".4"')) + dau(1, "fill-duo"),
  };
};
/** Nhà bị dấu hích lúc T: một bên nhấc lên `do_` độ trong `dai` ms, giữ `giu`, đập xuống trong `roi` rồi lún. tx: dạt sang trái lúc nhấc; lang: thời gian lún rồi yên, T + dai + giu + roi + lang phải nhỏ hơn thời lượng. */
export const hichNha = (T, { do_ = 5.5, dai = 150, giu = 40, roi = 140, tx = 0, lun = 0.945, lang = 270, cong = "S" } = {}) => {
  const a = T + dai, b = a + giu, c = b + roi;
  return { nha: {
    o: "3.6667 22.6667", r: `${T}L 0, ${a}${cong} ${-do_}, ${b}L ${-do_}, ${c}F 0`,
    sy: `${c - 2}L 1, ${c + Math.round(lang * .24)}O ${lun}, ${c + Math.round(lang * .66)}G 1.012, ${c + lang}G 1`,
    ...(tx ? { tx: `${T}L 0, ${a}${cong} ${tx}, ${b}L ${tx}, ${c + 40}G 0` } : {}),
  } };
};

const M1 = "M16 23H15.3333C14.0447 23 13 21.9553 13 20.6667V19.3333C13 18.0447 14.0447 17 15.3333 17H16", M2 = "M20 23H20.6667C21.9553 23 23 21.9553 23 20.6667V19.3333C23 18.0447 21.9553 17 20.6667 17H20";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng, như bag-link.
const G1 = "M16.3333 20H18.5333", G2 = "M17.4667 20H19.6667", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Khoảng hở 1,35 đi theo từng mắt xích.
const HO = den("m1", "M18.6667 14.2H15.3333C12.4933 14.2 10.2 16.4933 10.2 19.3333V20.6667C10.2 23.5067 12.4933 25.8 15.3333 25.8H18.6667z") + den("m2", "M17.3333 14.2H20.6667C23.5067 14.2 25.8 16.4933 25.8 19.3333V20.6667C25.8 23.5067 23.5067 25.8 20.6667 25.8H17.3333z");
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, hích một bên nhà nhấc khỏi mặt đất, dây thả lỏng thì nhà đập xuống lún một nhịp",
  spec: spec(880, {
    // Dây chạm mép 24: lúc động lùi vào 0,12 tới sát lúc hết.
    xich: { o: "18 20", r: "160O 7, 320S -10, 460L -9.5, 630G 1.5, 770G 0", tx: "2L -.2, 160O -.3333, 320S -1, 460L -.96, 630G -.2, 878.2L -.2, 878.9L 0", ty: "2L -.2, 160O -.5333, 320S -.8267, 460L -.8267, 630G -.24, 770G -.2, 878.2L -.2, 878.9L 0" },
    m1: { o: "14.6667 20", up: "xich", tx: "160O .32, 320S -.56, 460L -.5333, 630G .16, 770G 0" },
    m2: { o: "21.3333 20", up: "xich", tx: "160O -.32, 320S .56, 460L .5333, 630G -.16, 770G 0" },
    t1: { o: "17.3333 20", up: "xich", tx: "160O .1333, 320S -.6, 460L -.56, 630G .1333, 770G 0" },
    t2: { o: "18.6667 20", up: "xich", tx: "160O -.1333, 320S .5333, 460L .5067, 630G 0" },
    ...hichNha(208, { do_: 5.2, tx: -0.7333, dai: 130, giu: 110 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [13, 9.1012], ho: HO,
    nen: "V14.0001H15.3333C12.3878 14.0001 10 16.388 10 19.3335V20.6668C10 21.0087 10.0336 21.3428 10.0951 21.6668",
    to: "V14.0412C21.1149 14.014 20.8924 14 20.6667 14H15.3333C12.3878 14 10 16.3879 10 19.3333V20.6667C10 21.3739 10.1377 22.0491 10.3877 22.6667",
  }, xich),
};
