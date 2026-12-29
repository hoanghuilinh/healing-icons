import { spec, net, mang, khoet, den } from "./_dung.mjs";
// Nhà khuyết góc dưới phải, dùng chung cho cả họ house-* có dấu phụ ở góc. Cùng tính với house-heart, house-lock: nhấc một bên quanh góc đáy trái, đập xuống rồi lún.
/** Nhà và dấu ở bốn style.
 * mep: [y đầu tường phải, x đầu nét đáy] của hình gốc; nen, to, toD: riêng đoạn viền khuyết của Outline Duo, Fill, Fill Duo (từ tường phải y 6,746 tới đáy, trước "H4.75");
 * ho: khoảng hở đi theo dấu, hẹp hơn chỗ khuyết 0,1 đến 0,2 (hoD nếu Fill Duo khác); dau(màu, style). */
export const nhaKhuyet = ({ mep: [vai, day], nen, to, toD = to, ho, hoD = ho }, dau) => {
  const khung = net("nha", `M15.25 ${vai}V6.7461C15.25 6.4341 15.104 6.13889 14.855 5.94999L9.605 1.96C9.247 1.688 8.752 1.688 8.395 1.96L3.145 5.94999C2.896 6.13899 2.75 6.4341 2.75 6.7461V14.25C2.75 15.354 3.645 16.25 4.75 16.25H${day}`);
  const khoi = (d) => `M7.94127 1.3628C8.56694 .88743 9.4333 .886554 10.0591 1.36311L15.3088 5.35286C15.7448 5.68397 16 6.20006 16 6.74598${d}H4.75C3.23079 17 2 15.7692 2 14.25V6.74598C2 6.19865 2.2559 5.68344 2.69155 5.35258Z`;
  const nhat = `M8.39453 1.96006C8.75253 1.68806 9.24847 1.68806 9.60547 1.96006L14.8555 5.95029C15.1042 6.13931 15.25 6.43438 15.25 6.74619${nen}H4.75C3.64503 16.2501 2.75006 15.355 2.75 14.2501V6.74619C2.75 6.43338 2.8958 6.1393 3.14453 5.95029Z`;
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
    o: "2.75 17", r: `${T}L 0, ${a}${cong} ${-do_}, ${b}L ${-do_}, ${c}F 0`,
    sy: `${c - 2}L 1, ${c + Math.round(lang * .24)}O ${lun}, ${c + Math.round(lang * .66)}G 1.012, ${c + lang}G 1`,
    ...(tx ? { tx: `${T}L 0, ${a}${cong} ${tx}, ${b}L ${tx}, ${c + 40}G 0` } : {}),
  } };
};

const M1 = "M12 17.25H11.5C10.5335 17.25 9.75 16.4665 9.75 15.5V14.5C9.75 13.5335 10.5335 12.75 11.5 12.75H12", M2 = "M15 17.25H15.5C16.4665 17.25 17.25 16.4665 17.25 15.5V14.5C17.25 13.5335 16.4665 12.75 15.5 12.75H15";
// Thanh giữa là hai nét gối lên nhau, tách về hai đầu khi dây căng, như bag-link.
const G1 = "M12.25 15H13.9", G2 = "M13.1 15H14.75", xich = (c) => net("m1", M1, c) + net("m2", M2, c) + net("t1", G1, c) + net("t2", G2, c);
// Khoảng hở 1,35 đi theo từng mắt xích.
const HO = den("m1", "M14 10.65H11.5C9.37 10.65 7.65 12.37 7.65 14.5V15.5C7.65 17.63 9.37 19.35 11.5 19.35H14z") + den("m2", "M13 10.65H15.5C17.63 10.65 19.35 12.37 19.35 14.5V15.5C19.35 17.63 17.63 19.35 15.5 19.35H13z");
export default {
  y: "Hai mắt xích dồn vào nhau cho chùng rồi giật căng ra hai đầu, hích một bên nhà nhấc khỏi mặt đất, dây thả lỏng thì nhà đập xuống lún một nhịp",
  spec: spec(880, {
    // Dây chạm mép 18: lúc động lùi vào 0,12 tới sát lúc hết.
    xich: { o: "13.5 15", r: "160O 7, 320S -10, 460L -9.5, 630G 1.5, 770G 0", tx: "2L -.15, 160O -.25, 320S -.75, 460L -.72, 630G -.15, 878.2L -.15, 878.9L 0", ty: "2L -.15, 160O -.4, 320S -.62, 460L -.62, 630G -.18, 770G -.15, 878.2L -.15, 878.9L 0" },
    m1: { o: "11 15", up: "xich", tx: "160O .24, 320S -.42, 460L -.4, 630G .12, 770G 0" },
    m2: { o: "16 15", up: "xich", tx: "160O -.24, 320S .42, 460L .4, 630G -.12, 770G 0" },
    t1: { o: "13 15", up: "xich", tx: "160O .1, 320S -.45, 460L -.42, 630G .1, 770G 0" },
    t2: { o: "14 15", up: "xich", tx: "160O -.1, 320S .4, 460L .38, 630G 0" },
    ...hichNha(208, { do_: 5.2, tx: -0.55, dai: 130, giu: 110 }),
  }, { tron: true }),
  ve: nhaKhuyet({
    mep: [9.75, 6.8259], ho: HO,
    nen: "V10.5001H11.5C9.29086 10.5001 7.5 12.291 7.5 14.5001V15.5001C7.50001 15.7565 7.52517 16.0071 7.57129 16.2501",
    to: "V10.5309C15.8362 10.5105 15.6693 10.5 15.5 10.5H11.5C9.29086 10.5 7.5 12.2909 7.5 14.5V15.5C7.5 16.0304 7.60325 16.5368 7.79076 17",
  }, xich),
};
