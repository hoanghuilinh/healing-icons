import { spec, net, mang, AN, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { DU, daiDu, yenDong } from "./chats.mjs";
const VIEN = "M8.3333 16.3333H19.6667C20.7707 16.3333 21.6667 15.4373 21.6667 14.3333V5.6667C21.6667 4.5627 20.7707 3.6667 19.6667 3.6667H8.3333C7.2293 3.6667 6.3333 4.5627 6.3333 5.6667V14.3333C6.3333 15.4373 7.2293 16.3333 8.3333 16.3333Z", NAP = "M6.3333 6.2084L13.2933 10.5587C13.7253 10.8293 14.2747 10.8293 14.7067 10.5587L21.6667 6.2084";
// Phong bì sau: hai nét cùng đi từ giữa góc bo, một nét lên cạnh trái, một nét sang cạnh đáy; phong bì trước rời ra thì hai đầu dài thêm, như phần bị che lộ ra.
const SAU = "M16.3333 20.3333H7.6667C4.7213 20.3333 2.3333 17.9453 2.3333 15V10.3333";
const LEN = "M3.8955 18.7711C2.9303 17.806 2.3333 16.4727 2.3333 15", NGANG = "M3.8955 18.7711C4.8607 19.7363 6.194 20.3333 7.6667 20.3333";
/** Xấp hai phong bì. truoc, sau: chuyển động từng cái; nap: độ hé của nắp thư trước (âm là hé lên); lo: hai đầu phong bì sau dài thêm bao nhiêu. */
export const xapThu = (dur, { truoc, sau, nap, lo }) => {
  const N = track("ty", nap, dur), X = track("tx", lo, dur), op = yenDong(dur), h = (t) => tai(N, t);
  const nua = (d, them, nghi, mut) => { const L = dodai(d + them) + daiDu(mut), l0 = dodai(d) + nghi; return { ...khung(dur, sau.o, "sau", (t) => ({ d: (1 - (l0 + tai(X, t)) / L) / 1.01 })), op: op.dong }; };
  const gap = (o, k) => khung(dur, o, "truoc", (t) => ({ sy: 1 + h(t) * k }));
  return {
    truoc, sau, yen: { o: sau.o, up: "sau", op: op.yen }, len: nua(LEN, "V3", 4.6667, [2.3333, 3]), ngang: nua(NGANG, "H23", 8.6667, [23, 20.3333]),
    nap: khung(dur, "14 6.2084", "truoc", (t) => ({ ty: h(t), sx: 1 - (2 - Math.sqrt(4 - Math.max(0, -h(t) - 0.5417) ** 2)) / 7.6667 })), napt: gap("14 4.54", 0.16), napd: gap("14 6.2", 0.17),
  };
};
const veSau = (c) => net("yen", SAU, c) + net("len", chia(LEN) + "V3" + DU, c, AN) + net("ngang", chia(NGANG) + "H23" + DU, c, AN);
const DUR = 900;
export default {
  y: "Phong bì trước lùi sát vào xấp lấy đà rồi rút vọt chéo lên khỏi phong bì sau, phong bì sau bị đẩy lùi xuống góc lộ thêm cạnh, rồi cả hai chập lại, xấp thư gõ cộp xuống bàn cho bằng mép, nắp thư nảy một cái",
  spec: spec(DUR, xapThu(DUR, {
    truoc: { o: "6.3333 16.3333", tx: "125S -.55, 150L -.55, 330O 1.3, 390L 1.3, 530G 0", ty: "125S .55, 150L .55, 330O -.65, 390L -.65, 530S -1.1, 645F 1.7, 745O -.5, 860S 0", r: "125S 1.5, 150L 1.5, 330O -7, 390L -7, 530G .5, 645G 0" },
    sau: { o: "2.3333 20.3333", tx: "165L 0, 340O -.6, 400L -.6, 540G 0", ty: "165L 0, 340O 1.5, 400L 1.5, 540S -1, 620F 1.9, 665L 1.9, 750O -.45, 850S 0", r: "165L 0, 340O -2, 400L -2, 540G 0" },
    nap: "160L 0, 320O -1, 390L -1, 540G 0, 648L 0, 720O -1.1, 830G 0",
    lo: "150L 0, 335O 3, 400L 3, 545G 0",
  }), { tron: true }),
  ve: {
    outline: net("nap", NAP) + net("truoc", VIEN) + veSau(2),
    "outline-duo": mang("truoc", VIEN, 2, 'opacity=".3"') + net("nap", NAP) + net("truoc", VIEN) + veSau(1),
    fill: veSau(2) + mang("truoc", "M22.6667 6.7612L15.4977 11.2434C15.4187 11.2928 15.1531 11.4773 14.8844 11.5875C14.4221 11.777 13.9139 11.8117 13.4352 11.6922C13.0039 11.5846 12.6449 11.3326 12.5024 11.2435L5.3333 6.7625V14.3333C5.3333 15.9896 6.6771 17.3333 8.3333 17.3333H19.6667C21.3229 17.3333 22.6667 15.9896 22.6667 14.3333V6.7612Z")
      + mang("truoc", "M22.4476 4.5395C22.0017 3.4414 20.9244 2.6667 19.6667 2.6667H8.3333C7.0752 2.6667 5.9975 3.442 5.552 4.5406L7.5 5H20.5Z", 2) + mang("napt", "M5.552 4.5406L13.5624 9.5475C13.6491 9.602 13.7345 9.6591 13.8243 9.7084C13.8849 9.7418 13.9116 9.7498 13.9195 9.7517C13.9879 9.7688 14.0605 9.7637 14.1256 9.737C14.1865 9.712 14.2157 9.6862 14.4375 9.5476L22.4476 4.5395L20.5 3.5H7.5Z", 2),
    "fill-duo": mang("truoc", "M8.3333 2.6667C6.6771 2.6667 5.3333 4.0104 5.3333 5.6667V14.3333C5.3333 15.9896 6.6771 17.3333 8.3333 17.3333H19.6667C21.3229 17.3333 22.6667 15.9896 22.6667 14.3333V5.6667C22.6667 4.0104 21.3229 2.6667 19.6667 2.6667H8.3333Z", 2, 'opacity=".4"')
      + mang("truoc", "M5.3333 6.2255V5.6667C5.3333 4.0104 6.6771 2.6667 8.3333 2.6667H19.6667C21.3229 2.6667 22.6667 4.0104 22.6667 5.6667V6.2219Z") + mang("napd", "M15.2376 11.4061L22.1967 7.0564C22.4957 6.8694 22.6619 6.5502 22.6667 6.2219L21 4.5H7L5.3333 6.2255C5.3392 6.5525 5.5053 6.8701 5.8033 7.0564L12.7628 11.4064C13.5193 11.8801 14.4811 11.8798 15.2376 11.4061Z") + veSau(1),
  },
};
