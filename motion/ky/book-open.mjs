import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
const PHAI = "M12,20.068c.2267,0,.452-.06,.6587-.1787,.8573-.4947,2.3093-1.1293,4.188-1.1267,1.1987,.0013,2.2227,.2627,3.0267,.58,.864,.34,1.792-.32,1.792-1.2493V5.9827c0-.472-.2413-.9067-.648-1.1467-.8493-.5013-2.3013-1.1507-4.1867-1.1507-2.52,0-4.264,1.1627-4.832,1.576", TRAI = "M12,20.068c-.2267,0-.452-.06-.6587-.1787-.8573-.4947-2.3093-1.1293-4.188-1.1267-1.1987,.0013-2.2227,.2627-3.0267,.58-.864,.34-1.792-.316-1.792-1.244,0-3.4573,0-9.9627,0-12.12,0-.472,.2413-.9013,.648-1.1413,.8493-.5013,2.3013-1.1507,4.1867-1.1507,2.52,0,4.264,1.1627,4.832,1.576h0s0,14.8053,0,14.8053Z";
const KHOIP = "M16.8307 2.6853C18.9488 2.6853 20.5767 3.4147 21.5256 3.9748C22.2455 4.3997 22.6653 5.1669 22.6653 5.9827V18.0933C22.6653 19.6943 21.0581 20.8836 19.5072 20.2732C18.7983 19.9935 17.8977 19.7639 16.8456 19.7627C15.196 19.7604 13.9172 20.3177 13.1584 20.7555C12.8039 20.9591 12.4056 21.068 12 21.068V4.0677C12.9335 3.499 14.6288 2.6853 16.8307 2.6853Z", KHOIT = "M7.1693 2.6853C5.0512 2.6853 3.4234 3.4147 2.4744 3.9748C1.7545 4.3997 1.3347 5.1669 1.3347 5.9827V18.0933C1.3347 19.6943 2.9418 20.8836 4.4929 20.2732C5.2017 19.9935 6.1022 19.7639 7.1544 19.7627C8.8041 19.7604 10.0847 20.3188 10.8434 20.7565C11.1979 20.9601 11.5944 21.068 12 21.068V4.0677C11.0665 3.499 9.3712 2.6853 7.1693 2.6853Z";
// Fill: hai nửa sách, cầu nối ngắn phía trên gáy để hai nửa oằn mà không hở sọc.
const NUAT = "M12 4.0587C10.9693 3.428 9.304 2.6853 7.1693 2.6853h-.0027c-2.0733 0-3.696.7013-4.6933 1.2893C1.7587 4.3947 1.3333 5.144 1.3333 5.976V18.0973c0 .7747.3827 1.4973 1.0213 1.9333.6307.4293 1.428.52 2.1373.2413.8573-.3373 1.752-.5093 2.6627-.5107h.0107c1.616 0 2.8907.5387 3.676.992.0507.0293.1067.0413.1587.0667V7.928A1 1 0 0 1 12 6.928Z", NUAP = "M12 4.0587C13.0307 3.428 14.696 2.6853 16.832 2.6853h.0027c2.0733 0 3.696.7013 4.6933 1.2893.7013.4147 1.1387 1.184 1.1387 2.008v12.1147c0 .776-.3827 1.5-1.024 1.9373-.632.4293-1.4293.52-2.1347.2427-.8587-.3373-1.7533-.5107-2.664-.5107h-.0093c-1.6173 0-2.8907.54-3.676.992-.0507.0293-.1067.0413-.1587.0667V7.928A1 1 0 0 0 12 6.928Z", CAU = "M11.4667 4.1333H12.5333V6.8667H11.4667Z";
// Tờ giấy đang lật: hình đúng bằng nửa sách bên phải, gáy ở x = 9. Mép ngoài (MEP) là nét riêng, chỉ dịch nên không mỏng đi khi tờ giấy dựng đứng.
const TREN = "12 5.2613c.568-.4133 2.312-1.576 4.832-1.576 2 0 3.7333.7333 4.8333 1.5333", DUOI = "21.6653 19.2667c-1.2-.2667-2.8-.5067-4.8187-.5067-1.8787-.0027-3.3307.632-4.188 1.1267C12.452 20.008 12.2267 20.068 12 20.068";
const CANH = `M${TREN}M${DUOI}`, MEP = "M21.6653 5.2187V19.2667", VUNG = PHAI.replace(/^M12,20.068/, "M12 5.2613V20.068") + "Z", TO = `M${TREN}L${DUOI}Z`;
// Bản tô: mảng giấy rộng thêm nửa nét, chừa rãnh gáy ở Fill một màu.
const VF = "M13 3.5333C14 3.0667 15.3333 2.6853 16.832 2.6853c2.5333 0 4.5333.9333 5.8347 1.9333V20.4c-1.6-.3333-3.4667-.64-5.8213-.64-1.6173 0-2.8907.54-3.676.992-.0507.0293-.1067.0413-.1587.0667", VD = "M12 4.068C12.9333 3.4987 14.6293 2.6853 16.8307 2.6853c2.5333 0 4.5333.9333 5.836 1.9333V20.4c-1.6-.3333-3.4667-.64-5.8213-.64-1.6493-.0027-2.928.5573-3.6867.9947C12.804 20.96 12.4053 21.068 12 21.068";
const DUR = 940, RONG = 9.6653, NANG = 4.6667;
const bez = (e, x) => { if (!e) return x; const [a, b, c, d] = e.split(",").map(Number); let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (3 * (1 - m) ** 2 * m * a + 3 * (1 - m) * m * m * c + m ** 3 < x) lo = m; else hi = m; } return 3 * (1 - lo) ** 2 * lo * b + 3 * (1 - lo) * lo * lo * d + lo ** 3; };
const tai = (tr, t) => { const i = tr.findIndex((m) => t <= m[0]); if (i < 1) return tr[0][1]; const [a, u, e] = tr[i - 1], [b, v] = tr[i]; return u + (v - u) * bez(e, (t - a) / (b - a)); };
// Bìa oằn quanh gáy: quay và nghiêng xiên cùng một góc = mép ngoài lên xuống, gáy đứng yên. Bên phải dương là xuống, bên trái âm là xuống.
const OANP = "130O 4, 190L 4, 340G -4, 500G 1.5, 660G 0", OANT = "130O -3, 330G 0, 535L 0, 625O -7, 770G 2, 900G 0", op = track("r", OANP, DUR), ot = track("r", OANT, DUR);
// Bề ngang tờ giấy: 1 nằm bên phải, 0 dựng đứng, -1 nằm bên trái. Đoạn .91 đến .74 (nét trang và nét bìa dính nhau, mảng tô rơi vụn) đi qua trong 6 ms, tức giữa hai khung hình.
const NGANG = [[0, 1, null], [150, 1, null], [166, 0.91, null], [172, 0.74, "0.3,0.4,0.6,0.8"], [335, 0.1, "0.37,0.5,0.6,1"], [380, -0.1, "0.45,0,0.63,0.5"], [522, -0.74, null], [528, -0.91, null], [544, -1, null], [DUR, -1, null]];
// b: độ xiên để mép ngoài nhấc lên NANG lúc dựng đứng.
const to = (t) => { const S = tai(NGANG, t); return { S, b: (-NANG * (1 - Math.abs(S) ** 2.6)) / RONG + S * Math.tan((tai(S > 0 ? op : ot, t) * Math.PI) / 180) }; };
const MO = 0.15; // hẹp hơn chừng này thì cạnh trên và dưới nằm lọt trong nét mép, tắt đi
// Mỗi mặt giấy chỉ hiện trong khoảng của nó. Trang tách khỏi sách khi đã nhấc một chút (|S| < .998): lúc nằm phẳng nó trùng với nửa sách.
const hien = (dk) => { const T = Array.from({ length: DUR }, (_, t) => t).filter((t) => dk(to(t).S) && Math.abs(to(t).S) < 0.998); return [T[0], T.at(-1)]; };
// Trang hiện sau 135 ms, tức sau đoạn nối dáng khi rê chuột lại. Lúc ẩn, mặt trước nằm sẵn bên phải, mặt sau nằm sẵn bên trái: rê chuột lại không kéo bóng mờ qua cuốn sách.
const phan = (dau, dk, canh) => {
  const [a, b] = hien(dk), G = [...new Set([...Array.from({ length: 58 }, (_, i) => +((DUR * i) / 57).toFixed(1)), a - 21, a - 20, a - 1, a, ...NGANG.map((m) => m[0]).filter((t) => t > a && t < b), b, b + 1, b + 20, b + 21])].sort((x, y) => x - y);
  const f = (t) => {
    const an = t < a - 20 || t > b + 20, d = an ? { S: dau, b: dau * Math.tan((tai(dau > 0 ? op : ot, t) * Math.PI) / 180) } : to(Math.min(Math.max(t, a - 1), b + 1)), g = Math.atan(d.b / d.S);
    return canh ? { r: (g * 180) / Math.PI, k: (g * 180) / Math.PI, sx: d.S / Math.cos(g), sy: Math.cos(g) } : { tx: RONG * (d.S - 1), ty: RONG * d.b };
  };
  return { o: "12 12", ...Object.fromEntries(Object.keys(f(0)).map((k) => [k, G.map((t) => `${t}L ${f(t)[k].toFixed(4)}`).join(", ")])), op: `0L 0, ${a - 1}L 0, ${a}L 1, ${b}L 1, ${b + 1}L 0, ${DUR}L 0` };
};
const vien = (part, d, w) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" ${AN} d="${d}"/>`;
const khe = (d) => ["1", "2"].map((n) => vien("canh" + n, d, 2.6667) + `<path data-part="mep${n}" fill="none" stroke="#000" stroke-width="4.6667" stroke-linecap="round" ${AN} d="${MEP}"/>`).join("");
export default {
  y: "Một trang giấy nhấc lên khỏi bên phải, dựng đứng trên gáy rồi ngả sang trái, bìa phải bật lên khi nhẹ đi, bìa trái oằn xuống khi trang giấy đáp",
  spec: spec(DUR, {
    root: { o: "12 20", ty: "120O 1.6, 420G 1.6, 620G .4, 720O .7333, 900G 0" },
    phai: { o: "12 12", r: OANP, k: OANP },
    trai: { o: "12 12", r: OANT, k: OANT },
    canh1: phan(1, (S) => S > MO, true),
    canh2: phan(-1, (S) => S < -MO, true),
    mep1: phan(1, (S) => S > 0, false),
    mep2: phan(-1, (S) => S <= 0, false),
  }, { tron: true }),
  ve: {
    outline: net("phai", PHAI, 2) + net("trai", TRAI) + net("canh1", CANH, 2, AN) + net("mep1", MEP, 2, AN) + net("canh2", CANH, 1, AN) + net("mep2", MEP, 1, AN),
    "outline-duo": mo(0.3, mang("phai", VUNG, 2), mang("canh1", TO, 2, AN)) + net("phai", PHAI) + net("trai", TRAI) + ["canh1", "canh2"].map((n) => net(n, CANH, 1, AN)).join("") + ["mep1", "mep2"].map((n) => net(n, MEP, 1, AN)).join(""),
    fill: khoet(khe(VF), mang("trai", NUAT) + mang("phai", NUAP) + mang("trai", CAU)) + ["canh1", "canh2"].map((n) => mang(n, VF + "Z", 1, AN)).join("") + ["mep1", "mep2"].map((n) => net(n, MEP, 1, AN)).join(""),
    "fill-duo": mo(0.4, khoet(khe(VD), mang("phai", KHOIP, 2)), mang("canh1", VD + "Z", 2, AN), net("mep1", MEP, 2, AN)) + khoet(khe(VD), mang("trai", KHOIT), "b") + mang("canh2", VD + "Z", 1, AN) + net("mep2", MEP, 1, AN),
  },
};
