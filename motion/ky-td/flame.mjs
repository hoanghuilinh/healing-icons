import { spec, doc } from "./_td.mjs";
import { net, mang, mo, khoet, den } from "../ky/_dung.mjs";
import { lopDang } from "../ky/import.mjs";
import { dangNe } from "../ky/merge.mjs";
const TRONG = "M12 21.6667C14.0253 21.6667 15.6667 20.02 15.6667 17.988C15.6667 15.1933 12 12 12 12C12 12 8.3333 15.1947 8.3333 17.988C8.3333 20.02 9.9747 21.6667 12 21.6667Z";
const LOI = "M12 20.6667a3.6933 3.6933 0 0 1-3.6827-3.692c0-2.4293 2.716-4.8667 3.0267-5.136a1 1 0 0 1 1.3133 0c.3093.2693 3.0267 2.7067 3.0267 5.136A3.6933 3.6933 0 0 1 12.0013 20.6667Z";
const DUR = 940, n2 = (v) => `${+v.toFixed(2)}`.replace(/^(-?)0\./, "$1.");
// Ngọn ngoài (nét và khối), mỗi hình một dãy số: điểm đầu rồi từng ba điểm của lệnh C.
const NGOAI = [12, 2.3333, 12, 2.3333, 19.3333, 8.7227, 19.3333, 14.3107, 19.3333, 18.3733, 16.0507, 21.6667, 12, 21.6667, 7.9493, 21.6667, 4.6667, 18.3733, 4.6667, 14.3107, 4.6667, 8.7227, 12, 2.3333, 12, 2.3333];
const KHOI = [12.6573, 1.58, 12.2813, 1.252, 11.72, 1.252, 11.344, 1.58, 11.0307, 1.8533, 3.668, 8.336, 3.668, 14.3107, 3.668, 18.9187, 7.4067, 22.6667, 12.0013, 22.6667, 16.596, 22.6667, 20.3347, 18.9173, 20.3347, 14.3107, 20.3333, 8.336, 12.9707, 1.852, 12.6573, 1.58];
/** Uốn cong thật: càng lên cao càng lệch nhiều (lập phương), chân đứng yên; b là quãng lệch của ngọn. Tay nắm xoay theo độ dốc tại điểm của nó nên vách không gãy. */
const uon = (H) => ([b]) => {
  const Q = Array.from({ length: H.length / 2 }, (_, i) => [H[2 * i], H[2 * i + 1]]), P = (y) => Math.max(0, (21.6667 - y) / 19.3333);
  const moi = Q.map(([x, y], i) => { const [nx, ny] = Q[i % 3 === 0 ? i : i % 3 === 1 ? i - 1 : i + 1], p = P(ny); return [nx + b * p ** 3 + (x - nx) - (b * 3 * p * p * (y - ny)) / 19.3333, y]; }), w = (p) => `${n2(p[0])} ${n2(p[1])}`;
  return `M${w(moi[0])}${Array.from({ length: (Q.length - 1) / 3 }, (_, i) => `C${w(moi[3 * i + 1])} ${w(moi[3 * i + 2])} ${w(moi[3 * i + 3])}`).join("")}Z`;
};
const SY = "140S .9, 160L .9, 345O 1.2, 440S 1.15, 650S .94, 800S 1.03, 910S 1", SX = "140S 1.05, 160L 1.05, 345O .88, 440S .92, 650S 1.04, 800S .99, 910S 1";
// Chỉ cú liếm sang phải là uốn thật (vài dáng). Lấy đà, quật về, lắng là nghiêng cả ngọn nên mượt ở mọi khung.
const liem = doc("tx", "235L 0, 440S 9, 470S 9, 625S 0", DUR), lech = doc("tx", "140S -1.5, 160L -1.5, 290S 0, 500L 0, 680S -3, 800S .9, 910S 0", DUR), sy = doc("sy", SY, DUR), sx = doc("sx", SX, DUR);
const N = dangNe(DUR, "n", (t) => [liem(t)], [0.9], { o: "12 22.6667", up: "lua" }), ngoai = (k, c) => lopDang(N, uon(k === "net" ? NGOAI : KHOI), k, c);
// Phần lẻ giữa quãng uốn và dáng đang hiện được bù bằng độ nghiêng, đổi đúng lúc đổi dáng, nên chóp đi liền một mạch.
const DOI = N.hinh.flatMap(([p, [b]]) => [...`${N.bp[p].op}`.matchAll(/([\d.]+)L 1(?=,|$)/g)].map((m) => +m[1]).reduce((a, t, i, h) => (i % 2 ? a : [...a, [t, h[i + 1] ?? DUR, b]]), [])).sort((a, b) => a[0] - b[0]);
const k = (t, b) => (-Math.atan((lech(t) + sx(t) * (liem(t) - b)) / (20.3333 * sy(t))) * 180) / Math.PI, n3 = (v) => +v.toFixed(3);
const NGHIENG = DOI.flatMap(([a, z, b]) => { const n = Math.max(1, Math.round((z - a) / 16.5)); return Array.from({ length: n + 1 }, (_, i) => a + ((z - a) * i) / n).map((t) => `${n3(t)}L ${n3(k(t, b))}`); }).join(", ");
export default {
  y: "Lửa thụp xuống nép sang trái, rồi phụt vọt lên cao khỏi khung, ngọn uốn cong liếm dài sang phải như đầu sóng, lõi lửa uốn theo sau, rồi cả ngọn quật về bên kia và lắng thẳng lại",
  spec: spec(DUR, { lua: { o: "12 22.6667", k: NGHIENG, sy: SY, sx: SX }, ...N.bp, trong: { o: "12 21.6667", up: "lua", ty: "330S 0, 470S -.2, 640S -.2, 760S 0", k: "165S 2, 185L 2, 330S 0, 480S -9, 515L -9, 720S 4, 840S -1, 925S 0", sy: "165S .97, 330S 1, 480O 1.1, 700S .97, 840S 1" } }, { tron: true }),
  ve: {
    outline: net("trong", TRONG, 2) + ngoai("net"),
    "outline-duo": mo(0.3, khoet(den("trong", TRONG), lopDang(N, uon(NGOAI), "mang", 2))) + net("trong", TRONG) + ngoai("net"),
    fill: khoet(den("trong", LOI), ngoai("mang")),
    "fill-duo": mo(0.4, ngoai("mang", 2)) + mang("trong", LOI),
  },
};
