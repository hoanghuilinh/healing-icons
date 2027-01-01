import { spec, AN } from "./_dung.mjs";
import { nhipVong, veVong } from "./circle-arrow-down.mjs";
import { nhipGoc, veGoc, netGoc } from "./chevron-down.mjs";
import { CHAY } from "./arrows-opposite-direction-x.mjs";
import { doc } from "../ky-td/_td.mjs";
// Gốc của DẤU GÓC TRONG VÒNG (circle-chevron-*): ghép nhipGoc, veGoc (chevron-down.mjs) với nhipVong, veVong (circle-arrow-down.mjs).
//   const G = [gocTron(90, { n, them })]     dấu góc nhỏ trong vòng, h: 0 phải, 90 xuống, 180 trái, 270 lên. Nhiều dấu (circle-chevron-expand) thì đưa nhiều hình, `d` là đỉnh riêng từng dấu
//     Hai dấu: `h` 225 và 45 (circle-chevron-expand), 315 và 135 (circle-chevron-expand-2), `L: 4`, `d` là toạ độ góc vuông trong SVG, `tien` tối đa 2. Hàm không đo khe giữa hai dấu
//   spec: nhipGocTron(G, dur, [NHỊP của từng dấu], { h, dat, doc, ngang }, { cach })
//     NHỊP như nhipGoc: tien, x, y, m, c, l và từng cánh ma mb, ca cb, la lb; đi theo KHUNG, không theo vòng. Vòng như nhipVong
//   ve: veGocTron(G, { to, toDuo })          hai path gốc Fill và Fill Duo (toDuo là path của riêng dấu góc)
//   Hàm đo khe từ đỉnh và hai ngọn cánh tới mép trong của vòng mỗi 4 ms, hẹp hơn `cach` (mặc định .8) là báo lỗi.
const RAD = Math.PI / 180;
export const gocTron = (h, { d = [12 + 2.6667 * Math.round(Math.cos(h * RAD)), 12 + 2.6667 * Math.round(Math.sin(h * RAD))], L = 5.6569, n = 3, them = 0 } = {}) => ({ d, h, L, n, them });
const diemGoc = ({ d, h, L, n = 1 }, nhip, dur) => {
  const f = (v) => (v == null ? () => 0 : typeof v === "string" ? doc("x", v, dur) : v), [P, X, Y] = [nhip.tien, nhip.x, nhip.y].map(f), c = Math.cos(h * RAD), s = Math.sin(h * RAD), dinh = (t) => [d[0] + P(t) * c + X(t), d[1] + P(t) * s + Y(t)];
  return [dinh, ...[["a", 1], ["b", -1]].map(([k, dau]) => {
    const [M, U, D] = ["m", "c", "l"].map((w) => f(nhip[w + k] ?? nhip[w]));
    return (t) => { const p = dinh(t); for (let j = 0; j < n; j++) { const g = (h + 180 + dau * (45 + M(t) + (n > 1 ? (U(t) * j) / (n - 1) : 0))) * RAD, l = L / n + (j === n - 1 ? D(t) : 0); p[0] += l * Math.cos(g); p[1] += l * Math.sin(g); } return p; };
  })];
};
export const nhipGocTron = (ds, dur, nhip, vong, { cach } = {}) => spec(dur, {
  ...nhipVong(dur, { ...vong, cach, diem: ds.flatMap((g, i) => diemGoc(g, nhip[i], dur)) }),
  ...Object.fromEntries(ds.flatMap((g, i) => Object.entries(nhipGoc(`g${"abcd"[i]}`, g, nhip[i], dur)).slice(1).map(([k, v]) => [k, { ...v, ...CHAY(dur) }]))), // mở sẵn trước khi đĩa động hiện, như mũi tên trong vòng
}, { tron: true });
export const veGocTron = (ds, { to, toDuo }) => veVong({
  net: ds.map(netGoc).join(""), to, toDuo,
  dong: (c) => veGoc(ds.map((hinh, i) => ({ ten: `g${"abcd"[i]}`, hinh, c }))).outline.split("<path ").filter((x) => x.includes(AN)).map((x) => `<path ${x}`).join(""),
});
export const G = [gocTron(90, { them: 1.6 })];
export default {
  y: "Như cái gật đầu: hai cánh choãi bẹt ra nong vòng bè ngang, rồi gập phắt lại chúi mũi xuống, vòng bung về thon dài theo mũi, giữ một nhịp rồi cánh thong thả mở lại",
  spec: nhipGocTron(G, 880, [{
    tien: "185S -2, 220L -2, 385S 3.5, 435L 3.5, 730S -.4, 860G 0",
    m: "185S 29, 220L 29, 380S -11, 435L -11, 730S 4, 860G 0",
    c: "150S -5, 220S 0, 305S 8, 410S -3, 560S -3, 760S 1.5, 860G 0",
    l: "185S 1.4, 220L 1.4, 360S 0",
  }], {
    h: 90,
    dat: "220L 0, 285L 0, 415S .85, 455L .85, 740S -.15, 860G 0",
    doc: "90L 0, 215S -.07, 240L -.07, 415S .045, 455L .045, 740S -.01, 860G 0",
    ngang: "90L 0, 215S .09, 240L .09, 415S -.06, 455L -.06, 740S .015, 860G 0",
  }),
  ve: veGocTron(G, { to: "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12s4.7853 10.6667 10.6667 10.6667 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Zm4.7067 10.04-4 4c-.1947.1947-.4507.2933-.7067.2933s-.512-.0973-.7067-.2933l-4-4c-.3907-.3907-.3907-1.024 0-1.4147s1.024-.3907 1.4147 0l3.2933 3.2933 3.2933-3.2933c.3907-.3907 1.024-.3907 1.4147 0s.3907 1.024 0 1.4147Z", toDuo: "M15.2933 9.96C15.684 9.5693 16.3173 9.5693 16.708 9.96 16.9027 10.1547 17.0013 10.4107 17.0013 10.6667 17.0013 10.9227 16.904 11.1787 16.708 11.3734L12.708 15.3735C12.3173 15.7641 11.684 15.7641 11.2933 15.3735L7.2933 11.3734C6.9027 10.9827 6.9027 10.3494 7.2933 9.9587 7.684 9.568 8.3173 9.568 8.708 9.9587L12.0013 13.2521 15.2947 9.9587 15.2933 9.96Z" }),
};
