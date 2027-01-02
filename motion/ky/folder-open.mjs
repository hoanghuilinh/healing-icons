import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const LUNG = "M3 6.3333a2.6667 2.6667 0 0 1 2.6667-2.6667h2.6013a2.6667 2.6667 0 0 1 2.08.9973l.804 1.0027h7.1813a2.6667 2.6667 0 0 1 2.6667 2.6667";
// Nắp tách thành miệng, hai sườn, đáy: miệng dịch xuống nguyên nét, chỉ sườn ngắn lại, nên nét không mỏng đi như khi co cả nắp.
const MIENG = "M1.672 12.848C1.3333 11.5787 2.2893 10.3333 3.604 10.3333h16.7933c1.3147 0 2.2707 1.2453 1.932 2.5147", SUONT = "M1.672 12.848l1.468 5.5053", SUONP = "M22.3293 12.848l-1.468 5.5053", DAY = "M3.14 18.3533c.3107 1.168 1.368 1.98 2.576 1.98h12.5693c1.208 0 2.2653-.812 2.576-1.98";
const NAPD = "M3.6027 10.3333h16.7947c1.3147 0 2.2707 1.2453 1.932 2.5147l-1.468 5.5053c-.3107 1.168-1.368 1.98-2.576 1.98H5.716c-1.208 0-2.2653-.812-2.576-1.98L1.672 12.848C1.3333 11.5787 2.2907 10.3333 3.6027 10.3333";
const LUNGT = "M21 11.3333a1 1 0 0 1-1-1v-2C20 7.4147 19.252 6.6667 18.3333 6.6667H11.152a1 1 0 0 1-.78-.3747l-.804-1.0027a1.6533 1.6533 0 0 0-1.3-.6227H5.6667C4.748 4.6667 4 5.4147 4 6.3333v4a1 1 0 0 1-2 0v-4A3.6707 3.6707 0 0 1 5.6667 2.6667h2.6013c1.1173 0 2.16.5 2.86 1.372l.504.628h6.7013a3.6707 3.6707 0 0 1 3.6667 3.6667v2a1 1 0 0 1-1 1";
const NAPT = "M22.776 10.5053A2.9867 2.9867 0 0 0 20.396 9.3333H3.604a2.9867 2.9867 0 0 0-2.38 1.172 2.9733 2.9733 0 0 0-.52 2.6013l1.468 5.504A3.6747 3.6747 0 0 0 5.7147 21.3333h12.5693a3.6747 3.6747 0 0 0 3.5427-2.7227l1.468-5.504a2.9733 2.9733 0 0 0-.52-2.6013";
const NAPD2 = "M20.3973 9.3333a3 3 0 0 1 2.8987 3.772l-1.468 5.5053A3.6667 3.6667 0 0 1 18.2853 21.3333H5.716a3.6667 3.6667 0 0 1-3.5427-2.7227L.7053 13.1053A3 3 0 0 1 3.6013 9.3333z";
// m: miệng nắp đi xuống bao nhiêu; l: lưng đi lên bao nhiêu. Mọi mảnh tính từ hai số này, cùng mốc nên khớp nhau từng khung.
const MOC = [["140G", -0.9333, -0.9333], ["360F", 2.8667, -0.9333], ["460O", 2.6667, -1.7333], ["540G", 2.6, -1.6], ["720G", -0.4, -0.4], ["860G", 0, 0]];
const CHAN = net("ct", "M3 6.3333v12", 1, AN), CHANP = net("cp", "M21 8.3333v12", 1, AN);
const nghieng = (m) => (Math.atan((0.12 * m) / (5.5053 - m)) * 180) / Math.PI;
/** Mọi mảnh của bìa (lưng, miệng, sườn, nền) chạy theo một bảng mốc [thời điểm, m, l]; bản tự do dùng lại. */
export const biaMo = (MOC, dur) => {
  const chay = (f) => MOC.map(([t, m, l]) => `${t} ${+f(m, l).toFixed(4)}`).join(", ");
  // Chân lưng nối dài xuống theo miệng nắp (chỉ hiện lúc động): vẽ thêm nét chứ không kéo giãn.
  const chan = (y) => ({ o: "12 5.3333", up: "lung", d: `0L ${(1 - (10.3333 - y) / 12).toFixed(4)}, ` + chay((m, l) => 1 - (10.3333 + m - l - y) / 12), op: `0L 0, 1L 1, ${dur - 41}L 1, ${dur - 40}L 0` });
  return {
    lung: { o: "12 5.3333", ty: chay((m, l) => l) },
    ct: chan(6.3333), cp: chan(8.3333),
    // Miệng hẹp vào một chút khi hạ (0,12 mỗi đơn vị), hai sườn nghiêng theo để đầu sườn luôn nối thẳng vào góc miệng.
    mieng: { o: "12 10.3333", ty: chay((m) => m), sx: chay((m) => 1 - (0.12 * m) / 10.328) },
    st: { o: "3.14 18.3533", sy: chay((m) => 1 - m / 5.5053), k: chay((m) => -nghieng(m)) },
    sp: { o: "20.8613 18.3533", sy: chay((m) => 1 - m / 5.5053), k: chay(nghieng) },
    nen: { o: "12 20.3333", sy: chay((m) => 1 - m / 10) },
    nap: { o: "12 21.3333", sy: chay((m) => 1 - m / 12) },
  };
};
export default {
  y: "Nắp khép lên lấy đà rồi đổ ập xuống mở toang miệng thư mục, lưng bật lên, rồi nắp gập về dáng hé",
  spec: spec(900, {
    root: { o: "12 21.3333", sy: "150G 1, 350L 1, 440O .94, 640G 1" },
    ...biaMo(MOC, 900),
  }, { tron: true }),
  ve: {
    outline: net("lung", LUNG + "v2M3 6.3333v4", 2) + net("ct", "M3 6.3333v12", 2, AN) + net("cp", "M21 8.3333v12", 2, AN) + net("st", SUONT) + net("sp", SUONP) + net("day", DAY) + net("mieng", MIENG),
    "outline-duo": mang("nen", NAPD, 2, 'opacity=".3"') + net("lung", LUNG + "v2M3 6.3333v4") + CHAN + CHANP + net("st", SUONT) + net("sp", SUONP) + net("day", DAY) + net("mieng", MIENG),
    fill: mang("lung", LUNGT, 2) + net("ct", "M3 6.3333v12", 2, AN) + net("cp", "M21 8.3333v12", 2, AN) + mang("nap", NAPT),
    "fill-duo": mang("nap", NAPD2, 2, 'opacity=".4"') + khoet(den("nap", NAPD2), mang("lung", "M5.6667 2.6667A3.6667 3.6667 0 0 0 2 6.3333V16.6667h20V8.3333a3.6667 3.6667 0 0 0-3.6667-3.6667H11.632l-.504-.6293A3.6667 3.6667 0 0 0 8.268 2.6667z")),
  },
};
