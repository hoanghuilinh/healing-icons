import { spec, net, mang, khoet, den } from "./_dung.mjs";
const TOC = "M13.888 7.5493C13.4053 8.0333 12.7373 8.3333 12 8.3333 10.5267 8.3333 9.3333 7.14 9.3333 5.6667 9.3333 4.1933 10.5267 3 12 3", MAT = "M23 12C23 10.7173 21.964 9.6787 20.684 9.668 19.656 5.8293 16.1627 3 12 3 7.8373 3 4.344 5.8307 3.316 9.668 2.036 9.6773 1 10.7173 1 12 1 13.2827 2.036 14.3213 3.316 14.332 4.344 18.1707 7.8373 21 12 21 16.1627 21 19.656 18.1693 20.684 14.332 21.964 14.3227 23 13.2827 23 12Z";
const tron = (x) => `M${x} 13.3333a1.3333 1.3333 0 1 0 0-2.6667a1.3333 1.3333 0 1 0 0 2.6667Z`, MIENG = "M10.2227 14.6667H13.7787C14.2693 14.6667 14.668 15.0653 14.668 15.556 14.668 17.028 13.4733 18.2227 12.0013 18.2227 10.5293 18.2227 9.3347 17.028 9.3347 15.556 9.3347 15.0653 9.7333 14.6667 10.2227 14.6667Z";
// Bản tô: đầu là khối liền; lọn tóc là khe khoét (Fill) hoặc mảng đậm (Fill Duo), vẽ dài quá đỉnh đầu rồi cắt theo đầu nên lọn tóc nảy mà chân tóc không hở.
const KHOI = "M2.5467 8.7627C3.9187 4.748 7.7133 2 12 2S20.0813 4.748 21.4533 8.7627C22.912 9.1187 24 10.4387 24 12S22.912 14.8827 21.4533 15.2373C20.0813 19.2507 16.2867 22 12 22S3.9187 19.2507 2.5467 15.2373C1.088 14.8827 0 13.5613 0 12S1.088 9.1187 2.5467 8.7627Z";
const LON = "M12 2C11.0813 2 10.3333 2.748 10.3333 3.6667S11.0813 5.3333 12 5.3333C12.4453 5.3333 12.8653 5.16 13.18 4.844 13.5693 4.4547 14.2027 4.452 14.5947 4.8427 14.9853 5.232 14.9867 5.8667 14.596 6.2573 13.9027 6.952 12.9813 7.3347 12 7.3347 9.9787 7.3347 8.3333 5.6907 8.3333 3.668 8.3333 3.3187 8.3987 2.9867 8.4893 2.6667L9.3 -.2H11.5Z";
const NGOAI = den("dau", `M-53-53h130v130h-130z${KHOI}`, 'fill-rule="evenodd"');
// Bản nét: tóc cắt theo đường giữa viền đầu, mép cắt nằm lọt trong bề dày nét nên tóc nảy mà đỉnh đầu không gồ.
const GIUA = den("dau", `M-53-53h130v130h-130z${MAT}`, 'fill-rule="evenodd"');
const khuon = (c) => [mang("mat", tron(8) + tron(16), c), mang("mieng", MIENG, c)].join("");
const cuoi = { up: "dau", ty: "140G .3, 310O -1.05, 540L -1.05, 740G 0" };
// Bản tô: lọn tóc xoay quanh đúng đỉnh đầu nên góc chân tóc không rời viền.
const TOCR = "175L 0, 280O -20, 420G 8, 610G 12, 770G -8, 900G 0";
export default {
  y: "Em bé ngậm miệng ngả đầu lấy đà, rồi há to miệng cười, mắt híp lại, đầu lắc sang phải rồi sang trái, lọn tóc nảy theo sau, miệng khép lại như cũ",
  spec: spec(950, {
    dau: { o: "12 12", r: "140O -6, 175L -6, 340O 15, 385L 15, 560S -10, 735G 2.5, 880G 0", s: "1L .9948, 25O .985, 850L .985, 935G .9948, 945L .9948, 947L 1" },
    toc: { o: "12 3", up: "dau", r: TOCR },
    tocf: { o: "12 2", up: "dau", r: TOCR },
    mat: { o: "12 12", ...cuoi, sy: "170L 1, 310O .45, 545L .45, 700G 1" },
    mieng: { o: "12 14.6667", ...cuoi, sy: "140O .36, 175L .36, 335O 1.5, 545L 1.5, 720G .94, 860G 1", sx: "140O .9, 175L .9, 335O 1.3, 545L 1.3, 720G .98, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: khoet(GIUA, net("toc", TOC, 2)) + net("dau", MAT) + khuon(2),
    "outline-duo": mang("dau", MAT, 2, 'opacity=".3"') + net("dau", MAT) + khoet(GIUA, net("toc", TOC)) + khuon(1),
    fill: khoet(den("tocf", LON) + den("mat", tron(8) + tron(16)) + den("mieng", MIENG), mang("dau", KHOI)),
    "fill-duo": mang("dau", KHOI, 2, 'opacity=".4"') + khoet(NGOAI, mang("tocf", LON)) + khuon(1),
  },
};
