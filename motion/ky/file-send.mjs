import { spec, net, khoet, den, track, AN } from "./_dung.mjs";
import { gap, tai, khung, netGoc, nenDuo, trangTo, trangDuo, netDen } from "./file.mjs";
import { viTri, vienNe, veVien, chuNe, YEN, DONG } from "./file-pointer.mjs";
const VIEN = "M20.3333 11.0639V8.8855C20.3333 8.532 20.1933 8.1921 19.9427 7.9428L14.724 2.724C14.4733 2.4733 14.1347 2.3333 13.7813 2.3333H6.3333C4.86 2.3333 3.6667 3.528 3.6667 5V19C3.6667 20.472 4.86 21.6667 6.3333 21.6667H14.1683", L1 = "M7.6667 9H10.3333", L2 = "M7.6667 13H13.6667";
// Thân mũi tên vẽ từ đầu về đuôi, dài dư 2,6 ở đuôi để kéo giãn được lúc phóng.
const DAU = "M19.6667 15L23 18.3333L19.6667 21.6667", CUONG = "M22.6667 18.3333H13.7333", CUON0 = "M22.6667 18.3333H16.3333", DU = 2.6, L = 8.9334;
const ten = (c) => net("ten", DAU, c) + net("cuon0", CUON0, c) + net("cuong", CUONG, c, AN);
// Khoảng hở quanh mũi tên; bên phải đầu tên mở hẳn ra ngoài trang nên tên lùi vào không để sót mẩu góc.
const HO = netDen("ten", DAU, 6) + netDen("cuon0", CUON0, 6) + netDen("cuong", CUONG, 6, AN) + den("ten", "M19.6667 15L21.4 12.5514H46V46H19.6667Z"), HON = HO + den("ten", "M14.7231 20.8H46V46H14.7231Z");
/** Mũi tên ngang: dau là quãng đầu tên dời, duoi là quãng đuôi dời (thân đổi dài ngắn thật); lech: cả mũi tên lùi khỏi mép; than: trang giấy. */
export const tenPhong = (dur, { dau, duoi, r, than }) => {
  const A = track("tx", dau, dur), B = track("tx", duoi, dur), co = r ? { r } : {}, o = "19.6667 18.3333";
  const T = { o, tx: dau, ...co }, m = viTri(dur, T), du = (t) => DU + tai(B, t) - tai(A, t);
  const vat = (t) => { const f = m(t); return [[f([46, 15]), f([19.6667, 15]), f([23, 18.3333]), f([19.6667, 21.6667])], [f([22.6667, 18.3333]), f([16.3333 + tai(B, t) - tai(A, t), 18.3333])]]; };
  return {
    ten: T, cuong: { ...khung(dur, o, undefined, (t) => ({ d: du(t) / L / 1.01 })), tx: dau, ...co, op: DONG(dur) }, cuon0: { o, op: YEN(dur) },
    ...vienNe(dur, { than, phai: [20.3333, 11.0639], duoi: [14.1683, 21.6667], vatP: vat, khe: 3.4, v: 3 }),
    chu: chuNe(dur, { than, y: 13, den: 13.6667, vat, cach: 3.4 }), chut: chuNe(dur, { than, y: 13, den: 13.6667, vat, cach: 4.9 }),
  };
};
const DUR = 900;
export default {
  y: "Mũi tên lùi sâu vào trang như kéo dây cung rồi phóng vụt ra, đuôi còn níu lại một nhịp mới bật theo, tờ giấy bị giật lùi: chân trang văng về phía sau quanh mép trên rồi đu trả về",
  spec: spec(DUR, {
    ...tenPhong(DUR, {
      dau: `2L -.13, 190S -3.3, 235L -3.3, 350F -.13, ${DUR - 3}L -.13, ${DUR - 1}L 0`, duoi: "190S -1.7, 250L -1.7, 330F -1.9, 415O 1.9, 450L 1.9, 600G -.4, 720G 0",
      than: { o: "12 2.3333", r: "190S -2, 235L -2, 330F 0, 455O 6, 485L 6, 660G -1.6, 810G 0", tx: "335L 0, 455O -.3, 485L -.3, 660G 0" },
    }),
    ...gap(DUR, "330L 1, 450O 1.18, 540G .62, 690G 1.1, 830G 1"),
  }, { tron: true }),
  ve: {
    outline: netGoc(1) + net("than", L1) + net("chu", L2) + veVien(VIEN) + ten(2),
    "outline-duo": nenDuo(HON) + netGoc(1) + net("than", L1) + net("chu", L2) + veVien(VIEN) + ten(1),
    fill: trangTo(HO + netDen("than", L1) + netDen("chut", L2)) + ten(2),
    "fill-duo": trangDuo(HO) + net("than", L1) + net("chu", L2) + ten(1),
  },
};
