import { spec, net, mang, mo } from "./_dung.mjs";
import { doi } from "./chat-bubble-forward.mjs";
const tron = (x, y, r) => `M${x} ${+(y - r).toFixed(4)}a${r} ${r} 0 1 0 0 ${2 * r}a${r} ${r} 0 1 0 0 ${-2 * r}Z`;
// Cạnh cắt đầu phẳng (bản màu 2 đã có thuộc tính style riêng nên không thêm style lần nữa được).
const canh = (part, d, c) => net(part, d, c).replace('linecap="round"', 'linecap="butt"');
const VAI = "M1 21.3333C1.7 19.204 3.704 17.6667 6.068 17.6667C8.432 17.6667 10.436 19.204 11.136 21.3333";
const VAIT = "M6.068 16.6667C3.3253 16.6667.9067 18.416.0493 21.0213c-.1.3053-.048.6387.14.8987.188.26.4893.4133.8093.4133h10.136c.32 0 .6227-.1533.8093-.4133s.2413-.5933.14-.8987c-.856-2.6053-3.2733-4.3547-6.0187-4.3547Z";
const VAID = "M.05 21.0281C.8809 18.5007 3.2593 16.6737 6.068 16.6737C8.8767 16.6737 11.2551 18.5007 12.086 21.0281C12.1861 21.3328 12.1341 21.6671 11.946 21.9268C11.758 22.1865 11.4567 22.3404 11.136 22.3404H1C.6793 22.3404.378 22.1865.19 21.9268C.0019 21.6671-.0501 21.3328.05 21.0281Z";
const DUOI = "12.3333 11.6667";
/** Bong bóng nhỏ ở góc trên phải, chóp đuôi và đáy đứng yên: mép phải dời X, mép trên dời Y (âm là ra ngoài). Góc bo chỉ dời, cạnh chỉ dài ngắn, nên to nhỏ gì nét cũng dày 2. Mọi mảnh theo `bong` xoay quanh chóp đuôi. */
export const dai = (X, Y, bong) => {
  const p = (o, k) => ({ o, up: "bong", ...k }), sx = (l) => doi(X, (v) => 1 + v / l), sy = (l) => doi(Y, (v) => 1 - v / l);
  return {
    bong: { o: DUOI, ...bong },
    gtt: p(DUOI, { ty: Y }), gtp: p(DUOI, { tx: X, ty: Y }), gdp: p(DUOI, { tx: X }),
    ct: p("14.3333 1", { ty: Y, sx: sx(6.6667) }), cp: p("23 6.3333", { tx: X, sy: sy(3.3333) }), cl: p(DUOI, { sy: sy(8.6667) }), cd: p("16 8.3333", { sx: sx(5) }),
    nen: p("12.3333 8.3333", { sx: sx(10.6667), sy: sy(7.3333) }),
    kd: p("14.3333 9.3333", { sx: sx(6.6667), sy: sy(9.3333) }), kt: p("11.3333 9.3333", { sy: sy(6.3333) }), kp: p("15 6.3333", { sx: sx(9), sy: sy(3.3333) }),
  };
};
const bongNet = (c) => net("gtt", "M12.3333 3C12.3333 1.896 13.2293 1 14.3333 1", c) + canh("ct", "M14.3333 1H21", c) + net("gtp", "M21 1C22.104 1 23 1.896 23 3", c) + canh("cp", "M23 3V6.3333", c) + net("gdp", "M23 6.3333C23 7.4373 22.104 8.3333 21 8.3333", c) + canh("cd", "M16 8.3333H21", c) + canh("cl", "M12.3333 3V11.6667", c) + net("bong", "M12.3333 10.6667V11.6667L16 8.3333H16.3333", c);
// Mảng tô ghép từ ba góc tròn, ba khối chữ nhật và đuôi, chồng sâu vào nhau; góc bo luôn đúng bán kính 3.
const bongKhoi = mang("gtt", tron(14.3333, 3, 3), 2) + mang("gtp", tron(21, 3, 3), 2) + mang("gdp", tron(21, 6.3333, 3), 2) + mang("kd", "M14.3333 0H21V9.3333H14.3333Z", 2) + mang("kt", "M11.3333 3H17V9.3333H11.3333Z", 2) + mang("kp", "M15 3H24V6.3333H15Z", 2)
  + mang("bong", "M11.3333 5.6667V11.6667c0 .396.2333.7547.5947.9147.1307.0573.268.0853.4053.0853.244 0 .484-.0893.6733-.26l3.38-3.0733V5.6667Z", 2);
const D = tron(6.068, 11.6667, 2.6667);
export const veNoi = {
  outline: net("dau", D) + net("vai", VAI) + bongNet(2),
  "outline-duo": mo(0.3, mang("nen", "M21 1H14.3333C13.2293 1 12.3333 1.896 12.3333 3V8.3333H21C22.104 8.3333 23 7.4373 23 6.3333V3C23 1.896 22.104 1 21 1Z", 2), mang("bong", "M12.3333 5.6667V11.6667L16 8.3333V5.6667Z", 2)) + net("dau", D) + net("vai", VAI) + bongNet(1),
  fill: mang("dau", tron(6.068, 11.6667, 3.6667)) + mang("vaiT", VAIT) + bongKhoi,
  "fill-duo": mo(0.4, bongKhoi) + mang("dau", tron(6.068, 12.3404, 3)) + mang("vaiT", VAID),
};
// Nói hai tiếng: mỗi tiếng đầu chồm tới một cái, bong bóng dài thêm một nấc; tiếng sau dài quá cỡ nghỉ và hất nghiêng lên.
// Hình gốc chạm mép 24 và mép 0: lúc động bong bóng giữ hụt 0,16, vai giữ lùi 0,15 tới ms cuối.
export default {
  y: "Người rụt đầu ra sau lấy hơi, bong bóng co ngắn về phía đuôi, rồi chồm tới nói hai tiếng, mỗi tiếng bong bóng bật dài thêm một nấc, tiếng sau dài quá cỡ một chút, hất nghiêng quanh đuôi rồi hạ về",
  spec: spec(920, {
    ...dai("2L -.16, 175S -3.2, 215L -3.2, 325O -1.3, 375L -1.3, 520O .6, 560L .6, 700G -.5, 830G -.16, 918L -.16, 919L 0", "2L .16, 175S 2, 215L 2, 325O 1.2, 375L 1.2, 520O .2, 560L .2, 700G .16, 918L .16, 919L 0",
      { r: "175S 5, 215L 5, 325O -2, 380G 2, 520O -5, 560L -5, 700G 1.2, 840G 0", tx: "375L 0, 520O -.3, 560L -.3, 700G 0", ty: "375L 0, 520O .8, 560L .8, 700G 0" }),
    dau: { o: "6.068 11.6667", tx: "170S -2.1, 200L -2.1, 310O .3, 360G -.6, 495O .2, 550L .2, 700G -.2, 840G 0", ty: "170S .3, 200L .3, 310O .6, 360G -.1, 495O .7, 550L .7, 700G -.1, 840G 0" },
    vai: { o: "6.068 22.3333", tx: "2L .15, 900L .15, 918L .1, 919L 0", r: "170S -5, 200L -5, 310O 3, 360G -1, 495O 6, 550L 6, 700G -1, 840G 0", s: "170S .96, 550L .96, 700G 1" },
    vaiT: { o: "6.068 22.3333", tx: "2L .15, 900L .15, 918L .1, 919L 0", k: "170S 12, 200L 12, 310O -6, 360G 1, 495O -13, 550L -13, 700G 3, 840G 0", sx: "170S .95, 550L .95, 700G 1", sy: "170S 1.02, 200L 1.02, 310O .96, 360G .98, 495O .93, 550L .93, 700G 1.01, 840G 1" },
  }, { tron: true }),
  ve: veNoi,
};
