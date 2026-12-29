import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
const PHAI = "M9,15.051c.17,0,.339-.045,.494-.134,.643-.371,1.732-.847,3.141-.845,.899,.001,1.667,.197,2.27,.435,.648,.255,1.344-.24,1.344-.937V4.487c0-.354-.181-.68-.486-.86-.637-.376-1.726-.863-3.14-.863-1.89,0-3.198,.872-3.624,1.182", TRAI = "M9,15.051c-.17,0-.339-.045-.494-.134-.643-.371-1.732-.847-3.141-.845-.899,.001-1.667,.197-2.27,.435-.648,.255-1.344-.237-1.344-.933,0-2.593,0-7.472,0-9.09,0-.354,.181-.676,.486-.856,.637-.376,1.726-.863,3.14-.863,1.89,0,3.198,.872,3.624,1.182h0s0,11.104,0,11.104Z";
const KHOIP = "M12.623 2.01401C14.2116 2.01401 15.4325 2.561 16.1442 2.9811C16.6841 3.29978 16.999 3.87517 16.999 4.48701V13.57C16.999 14.7707 15.7936 15.6627 14.6304 15.2049C14.0987 14.9951 13.4233 14.8229 12.6342 14.822C11.397 14.8203 10.4379 15.2383 9.86882 15.5666C9.60296 15.7193 9.30422 15.801 9 15.801V3.05078C9.70009 2.62423 10.9716 2.01401 12.623 2.01401Z", KHOIT = "M5.377 2.01401C3.78842 2.01401 2.56754 2.561 1.85581 2.9811C1.31587 3.29978 1.001 3.87517 1.001 4.48701V13.57C1.001 14.7707 2.20638 15.6627 3.36964 15.2049C3.90129 14.9951 4.57666 14.8229 5.36583 14.822C6.60304 14.8203 7.56349 15.2391 8.13254 15.5674C8.3984 15.7201 8.69578 15.801 9 15.801V3.05078C8.29991 2.62423 7.02839 2.01401 5.377 2.01401Z";
// Fill: hai nửa sách, cầu nối ngắn phía trên gáy để hai nửa oằn mà không hở sọc.
const NUAT = "M9 3.044C8.227 2.571 6.978 2.014 5.377 2.014h-.002c-1.555 0-2.772.526-3.52.967C1.319 3.296 1 3.858 1 4.482V13.573c0 .581.287 1.123.766 1.45.473.322 1.071.39 1.603.181.643-.253 1.314-.382 1.997-.383h.008c1.212 0 2.168.404 2.757.744.038.022.08.031.119.05V5.946A.75.75 0 0 1 9 5.196Z", NUAP = "M9 3.044C9.773 2.571 11.022 2.014 12.624 2.014h.002c1.555 0 2.772.526 3.52.967.526.311.854.888.854 1.506v9.086c0 .582-.287 1.125-.768 1.453-.474.322-1.072.39-1.601.182-.644-.253-1.315-.383-1.998-.383h-.007c-1.213 0-2.168.405-2.757.744-.038.022-.08.031-.119.05V5.946A.75.75 0 0 0 9 5.196Z", CAU = "M8.6 3.1H9.4V5.15H8.6Z";
// Tờ giấy đang lật: hình đúng bằng nửa sách bên phải, gáy ở x = 9. Mép ngoài (MEP) là nét riêng, chỉ dịch nên không mỏng đi khi tờ giấy dựng đứng.
const TREN = "9 3.946c.426-.31 1.734-1.182 3.624-1.182 1.5 0 2.8.55 3.625 1.15", DUOI = "16.249 14.45c-.9-.2-2.1-.38-3.614-.38-1.409-.002-2.498.474-3.141.845C9.339 15.006 9.17 15.051 9 15.051";
const CANH = `M${TREN}M${DUOI}`, MEP = "M16.249 3.914V14.45", VUNG = PHAI.replace(/^M9,15.051/, "M9 3.946V15.051") + "Z", TO = `M${TREN}L${DUOI}Z`;
// Bản tô: mảng giấy rộng thêm nửa nét, chừa rãnh gáy ở Fill một màu.
const VF = "M9.75 2.65C10.5 2.3 11.5 2.014 12.624 2.014c1.9 0 3.4.7 4.376 1.45V15.3c-1.2-.25-2.6-.48-4.366-.48-1.213 0-2.168.405-2.757.744-.038.022-.08.031-.119.05", VD = "M9 3.051C9.7 2.624 10.972 2.014 12.623 2.014c1.9 0 3.4.7 4.377 1.45V15.3c-1.2-.25-2.6-.48-4.366-.48-1.237-.002-2.196.418-2.765.746C9.603 15.72 9.304 15.801 9 15.801";
const DUR = 940, RONG = 7.249, NANG = 3.5;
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
  return { o: "9 9", ...Object.fromEntries(Object.keys(f(0)).map((k) => [k, G.map((t) => `${t}L ${f(t)[k].toFixed(4)}`).join(", ")])), op: `0L 0, ${a - 1}L 0, ${a}L 1, ${b}L 1, ${b + 1}L 0, ${DUR}L 0` };
};
const vien = (part, d, w) => `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${w}" ${AN} d="${d}"/>`;
const khe = (d) => ["1", "2"].map((n) => vien("canh" + n, d, 2) + `<path data-part="mep${n}" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round" ${AN} d="${MEP}"/>`).join("");
export default {
  y: "Một trang giấy nhấc lên khỏi bên phải, dựng đứng trên gáy rồi ngả sang trái, bìa phải bật lên khi nhẹ đi, bìa trái oằn xuống khi trang giấy đáp",
  spec: spec(DUR, {
    root: { o: "9 15", ty: "120O 1.2, 420G 1.2, 620G .3, 720O .55, 900G 0" },
    phai: { o: "9 9", r: OANP, k: OANP },
    trai: { o: "9 9", r: OANT, k: OANT },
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
