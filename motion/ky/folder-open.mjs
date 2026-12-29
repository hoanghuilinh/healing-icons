import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const LUNG = "M2.25 4.75a2 2 0 0 1 2-2h1.951a2 2 0 0 1 1.56.748l.603.752h5.386a2 2 0 0 1 2 2";
// Nắp tách thành miệng, hai sườn, đáy: miệng dịch xuống nguyên nét, chỉ sườn ngắn lại, nên nét không mỏng đi như khi co cả nắp.
const MIENG = "M1.254 9.636C1 8.684 1.717 7.75 2.703 7.75h12.595c.986 0 1.703.934 1.449 1.886", SUONT = "M1.254 9.636l1.101 4.129", SUONP = "M16.747 9.636l-1.101 4.129", DAY = "M2.355 13.765c.233.876 1.026 1.485 1.932 1.485h9.427c.906 0 1.699-.609 1.932-1.485";
const NAPD = "M2.702 7.75h12.596c.986 0 1.703.934 1.449 1.886l-1.101 4.129c-.233.876-1.026 1.485-1.932 1.485H4.287c-.906 0-1.699-.609-1.932-1.485L1.254 9.636C1 8.684 1.718 7.75 2.702 7.75";
const LUNGT = "M15.75 8.5a.75.75 0 0 1-.75-.75v-1.5C15 5.561 14.439 5 13.75 5H8.364a.75.75 0 0 1-.585-.281l-.603-.752a1.24 1.24 0 0 0-.975-.467H4.25C3.561 3.5 3 4.061 3 4.75v3a.75.75 0 0 1-1.5 0v-3A2.753 2.753 0 0 1 4.25 2h1.951c.838 0 1.62.375 2.145 1.029l.378.471h5.026a2.753 2.753 0 0 1 2.75 2.75v1.5a.75.75 0 0 1-.75.75";
const NAPT = "M17.082 7.879A2.24 2.24 0 0 0 15.297 7H2.703a2.24 2.24 0 0 0-1.785.879 2.23 2.23 0 0 0-.39 1.951l1.101 4.128A2.756 2.756 0 0 0 4.286 16h9.427a2.756 2.756 0 0 0 2.657-2.042l1.101-4.128a2.23 2.23 0 0 0-.39-1.951";
const NAPD2 = "M15.298 7a2.25 2.25 0 0 1 2.174 2.829l-1.101 4.129A2.75 2.75 0 0 1 13.714 16H4.287a2.75 2.75 0 0 1-2.657-2.042L.529 9.829A2.25 2.25 0 0 1 2.701 7z";
// m: miệng nắp đi xuống bao nhiêu; l: lưng đi lên bao nhiêu. Mọi mảnh tính từ hai số này, cùng mốc nên khớp nhau từng khung.
const MOC = [["140G", -0.7, -0.7], ["360F", 2.15, -0.7], ["460O", 2, -1.3], ["540G", 1.95, -1.2], ["720G", -0.3, -0.3], ["860G", 0, 0]];
const chay = (f) => MOC.map(([t, m, l]) => `${t} ${+f(m, l).toFixed(4)}`).join(", ");
// Chân lưng nối dài xuống theo miệng nắp (chỉ hiện lúc động): vẽ thêm nét chứ không kéo giãn.
const chan = (y) => ({ o: "9 4", up: "lung", d: `0L ${(1 - (7.75 - y) / 9).toFixed(4)}, ` + chay((m, l) => 1 - (7.75 + m - l - y) / 9), op: "0L 0, 1L 1, 859L 1, 860L 0" });
const CHAN = net("ct", "M2.25 4.75v9", 1, AN), CHANP = net("cp", "M15.75 6.25v9", 1, AN);
const nghieng = (m) => (Math.atan((0.12 * m) / (4.129 - m)) * 180) / Math.PI;
export default {
  y: "Nắp khép lên lấy đà rồi đổ ập xuống mở toang miệng thư mục, lưng bật lên, rồi nắp gập về dáng hé",
  spec: spec(900, {
    root: { o: "9 16", sy: "150G 1, 350L 1, 440O .94, 640G 1" },
    lung: { o: "9 4", ty: chay((m, l) => l) },
    ct: chan(4.75), cp: chan(6.25),
    // Miệng hẹp vào một chút khi hạ (0,12 mỗi đơn vị), hai sườn nghiêng theo để đầu sườn luôn nối thẳng vào góc miệng.
    mieng: { o: "9 7.75", ty: chay((m) => m), sx: chay((m) => 1 - (0.12 * m) / 7.746) },
    st: { o: "2.355 13.765", sy: chay((m) => 1 - m / 4.129), k: chay((m) => -nghieng(m)) },
    sp: { o: "15.646 13.765", sy: chay((m) => 1 - m / 4.129), k: chay(nghieng) },
    nen: { o: "9 15.25", sy: chay((m) => 1 - m / 7.5) },
    nap: { o: "9 16", sy: chay((m) => 1 - m / 9) },
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG + "v1.5M2.25 4.75v3", 2) + net("ct", "M2.25 4.75v9", 2, AN) + net("cp", "M15.75 6.25v9", 2, AN) + net("st", SUONT) + net("sp", SUONP) + net("day", DAY) + net("mieng", MIENG),
    "outline-duo": mang("nen", NAPD, 2, 'opacity=".3"') + net("lung", LUNG + "v1.5M2.25 4.75v3") + CHAN + CHANP + net("st", SUONT) + net("sp", SUONP) + net("day", DAY) + net("mieng", MIENG),
    fill: mang("lung", LUNGT, 2) + net("ct", "M2.25 4.75v9", 2, AN) + net("cp", "M15.75 6.25v9", 2, AN) + mang("nap", NAPT),
    "fill-duo": mang("nap", NAPD2, 2, 'opacity=".4"') + khoet(den("nap", NAPD2), mang("lung", "M4.25 2A2.75 2.75 0 0 0 1.5 4.75V12.5h15V6.25a2.75 2.75 0 0 0-2.75-2.75H8.724l-.378-.472A2.75 2.75 0 0 0 6.201 2z")),
  },
};
