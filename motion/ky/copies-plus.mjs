import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
const TRUOC = "M9.7237 20.3333H5C4.264 20.3333 3.6667 19.736 3.6667 19V12.3333C3.6667 11.5973 4.264 11 5 11H19C19.736 11 20.3333 11.5973 20.3333 12.3333V14.1455", GIUA = "M4.3333 8.3333C4.3333 7.5973 4.9307 7 5.6667 7H18.3333C19.0693 7 19.6667 7.5973 19.6667 8.3333", TREN = "M5 4.3333C5 3.5973 5.5973 3 6.3333 3H17.6667C18.4027 3 19 3.5973 19 4.3333";
const NEN = "M10.6667 19.6667C10.6667 18.0124 12.0131 16.6667 13.6667 16.6667H14V16.3333C14 14.6791 15.3464 13.3333 17 13.3333C18.0727 13.3333 19.0161 13.8996 19.5465 14.7491L20.3333 14.5883V11.3333H3.6667V20.3333H10.7164C10.6816 20.1161 10.6667 19.8965 10.6667 19.6667Z";
const TRUOCT = "M10.6667 19.6667C10.6667 18.0124 12.0131 16.6667 13.6667 16.6667H14V16.3333C14 14.6791 15.3464 13.3333 17 13.3333C18.6536 13.3333 20 14.6791 20 16.3333V16.6667H20.3333C20.6856 16.6667 21.0189 16.7389 21.3333 16.8509V12.3333C21.3333 11.0469 20.2864 10 19 10H5C3.7136 10 2.6667 11.0469 2.6667 12.3333V19C2.6667 20.2864 3.7136 21.3333 5 21.3333H11.1747C10.8544 20.8561 10.6667 20.2832 10.6667 19.6667Z";
const GIUAD = "M18.3333 6H5.6667C4.38 6 3.3333 7.0467 3.3333 8.3333V12C3.3333 12.552 3.7813 13 4.3333 13H19.6667C20.2187 13 20.6667 12.552 20.6667 12V8.3333C20.6667 7.0467 19.62 6 18.3333 6Z", TREND = "M17.6667 2H6.3333C5.0467 2 4 3.0467 4 4.3333V10.6667H20V4.3333C20 3.0467 18.9533 2 17.6667 2Z";
const CONG = "M17 16.3333V23M20.3333 19.6667H13.6667";
// Khe 1,5 quanh dấu đi theo dấu; mảng trước đã vạt sẵn khe lúc nghỉ, nên khe mặt nạ hẹp hơn một chút để mép không bị vẽ hai lần.
const HO = `<path data-part="cong" fill="none" stroke="#000" stroke-width="5.7333" stroke-linecap="round" stroke-linejoin="round" d="${CONG}"/>`;
// Ba tờ đi lệch nhịp nhau. Hai chân của mỗi tờ sau dài ra đúng bằng khoảng nó tách khỏi tờ dưới, tính từ chính ba đường đi.
const DUR = 900, DAI = 4;
const truoc = "120O .5333, 310O 1.6667, 370G 1.6667, 480F 0, 500L 0, 585O .4667, 760G 0", giua = "120O .6, 160L .6, 340O -.1333, 375G -.1333, 480F .1333, 640G 0", tren = "120O .6667, 310O -1.8, 400G -1.8, 520F .2667, 660G 0";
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
const chan = (tr, d) => ({ o: "12 12", up: tr === tren ? "tren" : "giua", d: Array.from({ length: 73 }, (_, i) => `${i * 10}L ${Math.min(1, Math.max(0, 1 - (cho(d, i * 10) - cho(tr, i * 10)) / DAI)).toFixed(4)}`).join(", "), op: "129L 0, 130L 1, 700L 1, 701L 0" });
const to = (c) => net("tren", TREN, c) + net("chant", "M5 4.3333v4", c, AN) + net("chant", "M19 4.3333v4", c, AN) + net("giua", GIUA, c) + net("chang", "M4.3333 8.3333v4", c, AN) + net("chang", "M19.6667 8.3333v4", c, AN);
export default {
  y: "Chồng giấy bị ấn xuống, các tờ sau xoè lên lần lượt lộ thêm cạnh giấy, rơi xếp lại từng tờ và dấu cộng xoay bật ở góc",
  spec: spec(DUR, {
    truoc: { o: "12 21.3333", ty: truoc }, giua: { o: "12 12", ty: giua }, tren: { o: "12 12", ty: tren },
    chang: chan(giua, truoc), chant: chan(tren, giua),
    // Dấu chạm y = 18: lúc động giữ lùi vào 0,1.
    cong: { o: "17 19.6667", deu: 90, r: "300G 0, 430G -26, 600S 93, 710G 88.5, 810G 90", s: "300G 1, 430G .82, 520S .9, 600G 1.07, 710G .98, 810G 1", tx: "530L 0, 600G -.2667, 730G 0", ty: "1L -.1333, 300L -.1333, 430G .0667, 530S .0667, 600G -.5333, 730G -.1333, 897L -.1333, 899L 0" },
  }, { tron: true }),
  ve: {
    outline: to(1) + net("truoc", TRUOC) + net("cong", CONG, 2),
    "outline-duo": khoet(HO, mang("truoc", NEN, 2, 'opacity=".3"')) + to(1) + net("truoc", TRUOC) + net("cong", CONG),
    fill: to(2) + khoet(HO, mang("truoc", TRUOCT)) + net("cong", CONG, 2),
    "fill-duo": khoet(den("giua", GIUAD), mang("tren", TREND, 2, 'opacity=".2"'), "t") + khoet(den("truoc", "M19 10H5C3.7133 10 2.6667 11.0467 2.6667 12.3333V16H21.3333V12.3333C21.3333 11.0467 20.2867 10 19 10Z"), mang("giua", GIUAD, 2, 'opacity=".4"'), "g") + khoet(HO, mang("truoc", TRUOCT)) + net("cong", CONG),
  },
};
