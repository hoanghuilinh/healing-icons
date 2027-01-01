import { spec } from "./_dung.mjs";
import { dongHo, veDongHo, muot, em } from "./clock-rotate-clockwise.mjs";
import { quay } from "./circle-dashed-clock.mjs";
export const C = { a: { goc: 202.27, dai: 335.9, h: -1 } };
/** Kim phút cách ngạnh trong của mũi CHAM độ là vừa chạm (khe 0,15 khi cup 6, gai .14, kim dài đủ). */
export const CHAM = 38;
const vang = (m) => (u) => 1 - (1 - u) ** m;
/** Kim: tăng tốc rồi chạy đều tới cú đá cuối; chạm xong thì hãm ngay. */
export const toi = (u, m = 0.2) => (u < m ? (u * u) / (2 * m) : u - m / 2) / (1 - m / 2), ham = (u) => 1 - (1 - u) ** 1.9;
/** Kim đá mũi tên: kim chạy liền một mạch (mốc kim), vòng đứng chờ rồi bị đá hai lần, lần nào cũng vọt lên trước rồi chậm dần cho kim đuổi kịp. g2: góc kim ở cú đá thứ hai; het: [lúc vòng tới, quá đích, lúc yên]. Trả vòng, và lúc hai cú đá. */
export const da = (dur, kim, g2, [t3, qua, t4]) => {
  const P = quay(kim), luc = (g) => { let t = kim.reduce((a, m) => (m[1] >= 0 ? m[0] : a), 0); while (P(t) > g && t < dur) t += 0.5; return t; }, t1 = luc(-CHAM), t2 = luc(g2);
  return { t1, t2, phut: P, vong: quay([[0, 0], [t1, 0, muot], [t2, g2 + CHAM, vang(1.3)], [t3, qua, vang(1.5)], [t4, -360, muot], [dur, -360, muot]]) };
};
const DUR = 1000, K = da(DUR, [[0, 0], [130, 32, em], [150, 32, em], [470, -232, toi], [735, -365, ham], [850, -360, muot], [DUR, -360, muot]], -231.9, [685, -366, 840]);
export default {
  y: "Kim phút là cái chân đá: giơ lên lấy đà rồi quay ngược vù, đá vào mũi tên làm vòng thời gian vọt chạy lùi, lướt qua làm kim giờ giật nẩy, kim đuổi kịp mũi tên đá thêm một cú, vòng lại vọt đi về chỗ còn kim hãm lại, thong thả dừng đúng 12 giờ",
  spec: spec(DUR, dongHo(DUR, C, {
    a: { quay: K.vong, cup: "130S 6, 690L 6, 860G 0", gai: "130S .14, 690L .14, 860G 0" },
    phut: K.phut, gio: `130S -5, ${K.t2 - 25}L -5, ${K.t2 + 45}O 20, 700S -3, 840G 0`, ngio: "130S .38, 680L .38, 840G 0", s: "130S .946, 690L .946, 860G 1",
  }), { tron: true }),
  ve: veDongHo(C, { nghi: {
    net: "M2.3371 12.2695c.1428 5.2141 4.4144 9.3972 9.6629 9.3972 5.3387 0 9.6667-4.328 9.6667-9.6667S17.3387 2.3333 12 2.3333c-4.0007 0-7.4329 2.4303-8.9024 5.8939M2.5067 4.4067L3.0507 8.3333 6.976 7.7907", kim: "M12 6.3333V12l4.3333 3",
    to: "M12 1.3333c-3.3147 0-6.3571 1.5352-8.3485 4.0499l-.154-1.1136c-.0768-.5469-.5924-.9297-1.1276-.8528-.5481.0755-.9297.5807-.8541 1.1276l.5443 3.9264a1.0013 1.0013 0 0 0 1.1276.8536l3.9257-.5423c.5469-.0761.9297-.5807.8541-1.1276s-.5716-.9193-1.1276-.8541l-1.9429.2683c1.5987-2.3037 4.2224-3.7351 7.1031-3.7351 4.7787 0 8.6667 3.888 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667c-4.7292 0-8.5352-3.7005-8.6628-8.4245-.0156-.5521-.4623-.9948-1.0273-.972-.5521.0149-.9869.4747-.9727 1.0267.1588 5.8144 4.8424 10.3697 10.6628 10.3697 5.8815 0 10.6667-4.7852 10.6667-10.6667S17.8815 1.3333 12 1.3333",
    kimTo: "M16.332 16a.993.993 0 0 1-.5677-.1777l-4.3333-3A1.001 1.001 0 0 1 11.0001 12V6.3333c0-.5521.4479-1 1-1s1 .4479 1 1v5.1425l3.9024 2.7019c.4544.3144.5677.9375.2527 1.3913a.997.997 0 0 1-.8229.4309Z",
  } }),
};
