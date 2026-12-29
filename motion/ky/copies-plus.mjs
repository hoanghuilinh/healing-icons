import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M7.2928 15.25H3.75C3.198 15.25 2.75 14.802 2.75 14.25V9.25C2.75 8.698 3.198 8.25 3.75 8.25H14.25C14.802 8.25 15.25 8.698 15.25 9.25V10.6091", GIUA = "M3.25 6.25C3.25 5.698 3.698 5.25 4.25 5.25H13.75C14.302 5.25 14.75 5.698 14.75 6.25", TREN = "M3.75 3.25C3.75 2.698 4.198 2.25 4.75 2.25H13.25C13.802 2.25 14.25 2.698 14.25 3.25";
const NEN = "M8 14.75C8 13.5093 9.0098 12.5 10.25 12.5H10.5V12.25C10.5 11.0093 11.5098 10 12.75 10C13.5545 10 14.2621 10.4247 14.6599 11.0618L15.25 10.9412V8.5H2.75V15.25H8.03729C8.01119 15.0871 8 14.9224 8 14.75Z";
const TRUOCT = "M8 14.75C8 13.5093 9.0098 12.5 10.25 12.5H10.5V12.25C10.5 11.0093 11.5098 10 12.75 10C13.9902 10 15 11.0093 15 12.25V12.5H15.25C15.5142 12.5 15.7642 12.5542 16 12.6382V9.25C16 8.2852 15.2148 7.5 14.25 7.5H3.75C2.7852 7.5 2 8.2852 2 9.25V14.25C2 15.2148 2.7852 16 3.75 16H8.38101C8.14081 15.6421 8 15.2124 8 14.75Z";
const GIUAD = "M13.75 4.5H4.25C3.285 4.5 2.5 5.285 2.5 6.25V9C2.5 9.414 2.836 9.75 3.25 9.75H14.75C15.164 9.75 15.5 9.414 15.5 9V6.25C15.5 5.285 14.715 4.5 13.75 4.5Z", TREND = "M13.25 1.5H4.75C3.785 1.5 3 2.285 3 3.25V8H15V3.25C15 2.285 14.215 1.5 13.25 1.5Z";
const CONG = "M12.75 12.25V17.25M15.25 14.75H10.25";
// Khe 1,5 quanh dấu đi theo dấu; mảng trước đã vạt sẵn khe lúc nghỉ, nên khe mặt nạ hẹp hơn một chút để mép không bị vẽ hai lần.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="4.3" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
// Ba tờ đi lệch nhịp nhau. Hai chân của mỗi tờ sau dài ra đúng bằng khoảng nó tách khỏi tờ dưới, tính từ chính ba đường đi.
const DUR = 900, DAI = 3;
const truoc = "120O .4, 310O 1.25, 370G 1.25, 480F 0, 500L 0, 585O .35, 760G 0", giua = "120O .45, 160L .45, 340O -.1, 375G -.1, 480F .1, 640G 0", tren = "120O .5, 310O -1.35, 400G -1.35, 520F .2, 660G 0";
const bez = { O: [0.23, 1, 0.32, 1], G: [0.45, 0, 0.2, 1], F: [0.55, 0, 1, 0.45], L: [0, 0, 1, 1] };
const cho = (s, t) => {
  let a = 0, v = 0;
  for (const x of s.split(",")) {
    const [, T, C, V] = /(\d+)([OGFL]) (-?[\d.]+)/.exec(x);
    if (t < +T) {
      const [x1, y1, x2, y2] = bez[C], w = (t - a) / (T - a), B = (p, q, u) => 3 * p * u * (1 - u) ** 2 + 3 * q * u * u * (1 - u) + u ** 3;
      let l = 0, h = 1;
      for (let i = 0; i < 30; i++) { const m = (l + h) / 2; if (B(x1, x2, m) < w) l = m; else h = m; }
      return v + (V - v) * B(y1, y2, l);
    }
    a = +T; v = +V;
  }
  return v;
};
const chan = (tr, d) => ({ o: "9 9", up: tr === tren ? "tren" : "giua", d: Array.from({ length: 73 }, (_, i) => `${i * 10}L ${Math.min(1, Math.max(0, 1 - (cho(d, i * 10) - cho(tr, i * 10)) / DAI)).toFixed(4)}`).join(", "), op: "129L 0, 130L 1, 700L 1, 701L 0" });
const to = (c) => net("tren", TREN, c) + net("chant", "M3.75 3.25v3", c, AN) + net("chant", "M14.25 3.25v3", c, AN) + net("giua", GIUA, c) + net("chang", "M3.25 6.25v3", c, AN) + net("chang", "M14.75 6.25v3", c, AN);
export default {
  y: "Chồng giấy bị ấn xuống, các tờ sau xoè lên lần lượt lộ thêm cạnh giấy, rơi xếp lại từng tờ và dấu cộng xoay bật ở góc",
  spec: spec(DUR, {
    truoc: { o: "9 16", ty: truoc }, giua: { o: "9 9", ty: giua }, tren: { o: "9 9", ty: tren },
    chang: chan(giua, truoc), chant: chan(tren, giua),
    // Dấu chạm y = 18: lúc động giữ lùi vào 0,1.
    cong: { o: "12.75 14.75", deu: 90, r: "300G 0, 430G -26, 600S 93, 710G 88.5, 810G 90", s: "300G 1, 430G .82, 520S .9, 600G 1.07, 710G .98, 810G 1", tx: "530L 0, 600G -.2, 730G 0", ty: "1L -.1, 300L -.1, 430G .05, 530S .05, 600G -.4, 730G -.1, 897L -.1, 899L 0" },
  }, { tron: true }),
  ve: {
    outline: to(1) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + to(1) + net("truoc", TRUOC) + net("cong", CONG),
    fill: to(2) + khoet(HO, mang("truoc", TRUOCT)) + net("cong", CONG, 2),
    "fill-duo": khoet(den("giua", GIUAD), mang("tren", TREND, 2, 'opacity=".2"'), "t") + khoet(den("truoc", "M14.25 7.5H3.75C2.785 7.5 2 8.285 2 9.25V12H16V9.25C16 8.285 15.215 7.5 14.25 7.5Z"), mang("giua", GIUAD, 2, 'opacity=".4"'), "g") + khoet(HO, mang("truoc", TRUOCT)) + net("cong", CONG),
  },
};
